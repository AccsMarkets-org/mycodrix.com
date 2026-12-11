# Deployment (VPS + Cloudflare Tunnel)

**Status: NOT deployed.** The build container cannot reach the VPS (SSH port refused/blocked from here, no SSH client), so deployment must be run on the VPS or from the owner's machine. Nothing has been changed on the server, DNS, or Cloudflare.

## Security notes
- The VPS root password was pasted in chat. **Rotate it now**, switch to SSH key login, disable root password login, and use a non-root sudo user. Never commit credentials to the repo.
- The app listens on `127.0.0.1:3000` only; Cloudflare Tunnel is outbound-only, so no inbound web ports are required. Keep the firewall to SSH (ideally key-only) and nothing else.

## Steps
1. **Copy the project to the VPS** (repo is private; use a deploy key or copy):
   `git clone <repo> && cd mycodrix.com && git checkout claude/elegant-cannon-9c923z` — or from your computer: `rsync -a --exclude node_modules --exclude .next ./ root@VPS:/root/mycodrix/`
2. **Build and run:** `cd /root/mycodrix && sudo SITE_URL=https://mycodrix.com ALLOW_INDEXING=false ./deploy/deploy.sh`
   (Installs Node 22, builds, runs a systemd service on 127.0.0.1:3000, installs `cloudflared`.)
3. **Cloudflare Tunnel** (requires the domain's DNS to be on Cloudflare and a Cloudflare account — I have no access to either):
   - Cloudflare dashboard → Zero Trust → Networks → Tunnels → *Create a tunnel* (Cloudflared) → copy the install command containing the token.
   - On the VPS run: `cloudflared service install <TOKEN>`
   - Add **Public hostnames**: `mycodrix.com` → HTTP `localhost:3000`, and `www.mycodrix.com` → same. Cloudflare creates the proxied DNS CNAME records itself.
4. **Verify:** `curl -I https://mycodrix.com`; the site stays `noindex` until you set `ALLOW_INDEXING=true` and redeploy (do this only at launch approval).
5. **Rollback:** keep the previous `/opt/mycodrix` as `/opt/mycodrix.prev`; `systemctl restart mycodrix` after restoring.

## Not yet in place (needed before real launch)
Backups, uptime monitoring, legal policy approval, email/contact form backend, live payments (sandbox only), analytics consent.
