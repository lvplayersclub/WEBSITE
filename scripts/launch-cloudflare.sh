#!/usr/bin/env bash
# One-time Cloudflare setup + first deploy for lvplayersclub.lv. Run from the repo root on your own computer:
#   bash scripts/launch-cloudflare.sh
# Safe to run again: it reuses the D1 database and R2 bucket if they already exist.
# It never prints or stores passwords. Wrangler asks for ADMIN_USERNAME and ADMIN_PASSWORD itself;
# SESSION_SECRET is generated and piped straight to Cloudflare.
set -euo pipefail
cd "$(dirname "$0")/.."

say(){ printf '\n\033[1;33m== %s\033[0m\n' "$1"; }
ask(){ local a; read -r -p "$1 [y/N] " a; [[ "$a" =~ ^[YyJj] ]]; }
W="${WRANGLER:-pnpm exec wrangler}"   # override only for testing
RUN="${DRY_RUN:+echo [dry-run]}"

say "1/8 Tools"
for t in node pnpm git openssl; do command -v "$t" >/dev/null || { echo "Missing: $t"; exit 1; }; done
node -v; pnpm -v
$RUN pnpm install --frozen-lockfile

say "2/8 Cloudflare login"
if ! $W whoami 2>/dev/null | grep -qi "associated with the email"; then $W login; fi
$W whoami | sed -n '1,12p'
if [[ -z "${CLOUDFLARE_ACCOUNT_ID:-}" ]]; then
  IDS=$($W whoami 2>/dev/null | grep -Eo '[0-9a-f]{32}' | sort -u || true)
  if [[ $(grep -c . <<<"$IDS") -gt 1 ]]; then
    echo "Your login sees more than one Cloudflare account (table above)."
    read -r -p "Paste the Account ID of the Players Club (client) account: " CLOUDFLARE_ACCOUNT_ID
  else
    CLOUDFLARE_ACCOUNT_ID="$IDS"
  fi
  export CLOUDFLARE_ACCOUNT_ID
fi
echo "Using Cloudflare account: $CLOUDFLARE_ACCOUNT_ID"
ask "Is this the right Cloudflare account (the Players Club client account)?" || { echo "Start again and paste the right Account ID."; exit 1; }

say "3/8 D1 database playersclub-content"
DB_ID=$(node -e 'const c=JSON.parse(require("fs").readFileSync("wrangler.jsonc","utf8"));process.stdout.write(c.d1_databases[0].database_id)' 2>/dev/null || true)
if [[ "$DB_ID" == "00000000-0000-4000-8000-000000000000" || -z "$DB_ID" ]]; then
  DB_ID=$($W d1 list --json 2>/dev/null | node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{try{const x=JSON.parse(s).find(d=>d.name==="playersclub-content");process.stdout.write(x?x.uuid:"")}catch{}})')
  if [[ -z "$DB_ID" ]]; then
    $W d1 create playersclub-content
    DB_ID=$($W d1 list --json | node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{const x=JSON.parse(s).find(d=>d.name==="playersclub-content");process.stdout.write(x?x.uuid:"")})')
  fi
  [[ -n "$DB_ID" ]] || { echo "Could not read the D1 database id. Copy it from Cloudflare > Storage & Databases > D1 into wrangler.jsonc and run again."; exit 1; }
  node -e 'const fs=require("fs");const p="wrangler.jsonc";fs.writeFileSync(p,fs.readFileSync(p,"utf8").replace("00000000-0000-4000-8000-000000000000",process.argv[1]))' "$DB_ID"
fi
echo "database_id = $DB_ID"

say "4/8 R2 bucket playersclub-uploads"
if [[ -n "${SKIP_R2:-}" ]]; then
  echo "R2 skipped for now: the account owner must enable R2 in the Cloudflare dashboard first."
  echo "The site works without it; only admin photo/file uploads are off. Run this script again without SKIP_R2 once R2 is on."
  node -e 'const fs=require("fs");const p="wrangler.jsonc";const c=JSON.parse(fs.readFileSync(p,"utf8"));delete c.r2_buckets;fs.writeFileSync(p,JSON.stringify(c,null,2)+"\n")'
  export ALLOW_NO_R2=1
elif $W r2 bucket list 2>/dev/null | grep -q "playersclub-uploads"; then echo "exists"; else $W r2 bucket create playersclub-uploads; fi

say "5/8 GA4 Measurement ID"
GA=$(node -e 'process.stdout.write(JSON.parse(require("fs").readFileSync("wrangler.jsonc","utf8")).vars.GA_MEASUREMENT_ID||"")')
if [[ -z "$GA" ]]; then
  read -r -p "GA4 Measurement ID (G-XXXXXXX), Enter to skip for now: " GA
  if [[ "$GA" =~ ^G-[A-Z0-9]+$ ]]; then
    node -e 'const fs=require("fs");const p="wrangler.jsonc";const c=JSON.parse(fs.readFileSync(p,"utf8"));c.vars.GA_MEASUREMENT_ID=process.argv[1];fs.writeFileSync(p,JSON.stringify(c,null,2)+"\n")' "$GA"
  else echo "Skipped - the site runs without analytics until you add it."; fi
fi

say "6/8 Database tables (remote)"
$RUN pnpm db:remote

say "7/8 Build + deploy"
$RUN pnpm run deploy 2>&1 | tee /tmp/pc-deploy.log
URL=$(grep -Eo 'https://[a-z0-9.-]+\.workers\.dev' /tmp/pc-deploy.log | head -1 || true)

say "8/8 Admin login secrets"
LIST=$($W secret list 2>/dev/null || echo "")
for s in ADMIN_USERNAME ADMIN_PASSWORD; do
  if grep -q "\"$s\"" <<<"$LIST" && ! ask "$s already set. Replace it?"; then continue; fi
  echo "Type the value for $s (it is not shown or saved anywhere else):"
  $W secret put "$s"
done
if ! grep -q '"SESSION_SECRET"' <<<"$LIST"; then openssl rand -hex 32 | $W secret put SESSION_SECRET; fi

say "Done"
echo "Site: ${URL:-see the deploy output above}"
echo "Admin: ${URL:-<workers.dev url>}/entry/admin"
echo
echo "Next:"
echo "  python3 scripts/live-check.py ${URL:-https://playersclub-website.<account>.workers.dev}"
echo "  git add wrangler.jsonc && git commit -m 'Cloudflare D1 id + GA4 id' && git push"
echo "  Then the launch kit: phone check, domain (Nic.lv), SEO day."
