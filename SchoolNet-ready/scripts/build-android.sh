#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."

config_backup="$(mktemp)"
cp capacitor.config.json "$config_backup"
restore_config() {
  cp "$config_backup" capacitor.config.json
  rm -f "$config_backup"
}
trap restore_config EXIT

# Capacitor rejects webDir=".". Keep the committed config at the requested root
# value, but stage only the actual web entry assets into a temporary www folder.
mkdir -p www
cp index.html styles.css app.js www/
rm -rf www/assets
cp -R assets www/assets
node -e "const fs=require('fs');const p='capacitor.config.json';const c=JSON.parse(fs.readFileSync(p,'utf8'));c.webDir='www';fs.writeFileSync(p,JSON.stringify(c,null,2)+'\\n')"

if [[ ! -d android ]]; then
  npx cap add android
else
  npx cap sync android
fi

# Apply source-controlled artwork after every sync so native branding never
# falls back to Capacitor's generated launcher icon or splash screen.
python3 scripts/prepare-android-assets.py

if [[ "${1:-}" != "--sync-only" ]]; then
  chmod +x android/gradlew
  (cd android && ./gradlew assembleDebug)
fi
