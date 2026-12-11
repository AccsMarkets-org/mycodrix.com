#!/usr/bin/env bash
# Run ON the VPS as root, from the project directory (after copying/cloning the repo there).
# Installs Node 22, builds the site, runs it as a systemd service on 127.0.0.1:3000 (NOT exposed publicly),
# and installs cloudflared so a Cloudflare Tunnel can publish it. No ports need opening on the firewall.
set -euo pipefail
APP_DIR=/opt/mycodrix
SITE_URL="${SITE_URL:-https://mycodrix.com}"
ALLOW_INDEXING="${ALLOW_INDEXING:-false}"   # keep false until launch is approved

command -v node >/dev/null || { curl -fsSL https://deb.nodesource.com/setup_22.x | bash - && apt-get install -y nodejs; }
id codrix >/dev/null 2>&1 || useradd --system --home $APP_DIR --shell /usr/sbin/nologin codrix
mkdir -p $APP_DIR && rsync -a --delete --exclude node_modules --exclude .next --exclude .git ./ $APP_DIR/
cd $APP_DIR
NEXT_PUBLIC_SITE_URL="$SITE_URL" NEXT_PUBLIC_ALLOW_INDEXING="$ALLOW_INDEXING" npm ci && \
NEXT_PUBLIC_SITE_URL="$SITE_URL" NEXT_PUBLIC_ALLOW_INDEXING="$ALLOW_INDEXING" npm run build
# standalone output needs static assets alongside it
mkdir -p .next/standalone/.next && cp -r .next/static .next/standalone/.next/static && cp -r public .next/standalone/public
chown -R codrix:codrix $APP_DIR

cat >/etc/systemd/system/mycodrix.service <<UNIT
[Unit]
Description=CODRIX website
After=network.target
[Service]
User=codrix
WorkingDirectory=$APP_DIR/.next/standalone
Environment=NODE_ENV=production PORT=3000 HOSTNAME=127.0.0.1
ExecStart=/usr/bin/node server.js
Restart=on-failure
NoNewPrivileges=true
[Install]
WantedBy=multi-user.target
UNIT
systemctl daemon-reload && systemctl enable --now mycodrix && sleep 2
curl -fsS -o /dev/null -w "local site HTTP %{http_code}\n" http://127.0.0.1:3000/

if ! command -v cloudflared >/dev/null; then
  curl -fsSL https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-linux-amd64.deb -o /tmp/cf.deb && dpkg -i /tmp/cf.deb
fi
echo "Site is running locally. Next: connect the tunnel (see docs/DEPLOYMENT.md step 3)."
