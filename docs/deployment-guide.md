# Deployment Guide - Bình Vương Blog

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│  HOME SERVER (cms.binhvuong.ai.vn)                          │
│  ├── Keystatic CMS (PM2, port 3004)                         │
│  └── Cloudflare Tunnel → https://cms.binhvuong.ai.vn        │
└─────────────────┬───────────────────────────────────────────┘
                  │ Edit content → Commit → Push
                  ▼
┌─────────────────────────────────────────────────────────────┐
│  GitHub (vuongnguyenbinh/binhvuongvn)                       │
│  └── Webhook → https://go.binhvuong.vn/deploy/blog          │
└─────────────────┬───────────────────────────────────────────┘
                  │ Auto pull & build
                  ▼
┌─────────────────────────────────────────────────────────────┐
│  VPS (binhvuong.vn)                                         │
│  ├── Webhook handler (PM2, port 9000)                       │
│  ├── Static site (/var/www/binhvuong.vn)                    │
│  └── NGINX + SSL → https://binhvuong.vn                     │
└─────────────────────────────────────────────────────────────┘
```

## URLs

| Service | URL                                   |
| ------- | ------------------------------------- |
| Website | https://binhvuong.vn                  |
| CMS     | https://cms.binhvuong.ai.vn/keystatic |
| Webhook | https://go.binhvuong.vn/deploy/blog   |

## Home Server Setup (CMS)

### Requirements

- Node.js 20+
- PM2
- Cloudflare Tunnel (cloudflared)

### Environment Variables

```bash
KEYSTATIC_GITHUB_CLIENT_ID=Ov23liSTNVxmhl9xbx3g
KEYSTATIC_GITHUB_CLIENT_SECRET=<secret>
KEYSTATIC_SECRET=<random-32-char>
NODE_ENV=production
```

### Start CMS

```bash
cd /home/binhvuong/projects/binhvuongaiblog

# With environment variables
KEYSTATIC_GITHUB_CLIENT_ID="..." \
KEYSTATIC_GITHUB_CLIENT_SECRET="..." \
KEYSTATIC_SECRET="..." \
NODE_ENV=production \
pm2 start "npm run dev -- --port 3004" --name keystatic-cms \
  --cwd /home/binhvuong/projects/binhvuongaiblog

pm2 save
```

### Cloudflare Tunnel Config

Location: `~/.cloudflared/config.yml` or `/etc/cloudflared/config.yml`

```yaml
tunnel: <tunnel-id>
credentials-file: /path/to/credentials.json

ingress:
  - hostname: cms.binhvuong.ai.vn
    service: http://localhost:3004
  - service: http_status:404
```

### Restart CMS

```bash
pm2 restart keystatic-cms
```

## VPS Setup (Production Site)

### Server Info

- IP: 103.97.125.186
- User: root
- SSH Key: `~/.ssh/vps_binhvuong`

### SSH Access

```bash
ssh -i ~/.ssh/vps_binhvuong root@103.97.125.186
```

### Directory Structure

```
/var/www/binhvuong.vn/
├── dist/client/          # Built static files (served by NGINX)
├── deploy/
│   ├── deploy.sh         # Deploy script
│   └── ecosystem.config.js
├── src/
└── ...
```

### NGINX Configs

Location: `/etc/nginx/sites-available/`

**binhvuong.vn** - Static site

```nginx
server {
    listen 443 ssl http2;
    server_name binhvuong.vn www.binhvuong.vn;

    ssl_certificate /etc/letsencrypt/live/binhvuong.vn/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/binhvuong.vn/privkey.pem;

    root /var/www/binhvuong.vn/dist/client;
    index index.html;

    location / {
        try_files $uri $uri/ $uri.html /index.html;
    }
}
```

**go.binhvuong.vn** - Webhook proxy

```nginx
server {
    listen 443 ssl http2;
    server_name go.binhvuong.vn;

    ssl_certificate /etc/letsencrypt/live/binhvuong.vn/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/binhvuong.vn/privkey.pem;

    location / {
        proxy_pass http://127.0.0.1:9000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

### Webhook Handler

Location: `/root/apps/webhook/server.js`

```javascript
const express = require("express");
const { exec } = require("child_process");
const crypto = require("crypto");

const app = express();
const PORT = 9000;
const WEBHOOK_SECRET = "binh-webhook-2026";

app.use(express.json());

app.post("/deploy/blog", (req, res) => {
  // Verify signature
  // Execute deploy script
  exec("/root/apps/webhook/deploy-blog.sh");
});

app.listen(PORT);
```

### Deploy Script

Location: `/root/apps/webhook/deploy-blog.sh`

```bash
#!/bin/bash
REPO_DIR="/var/www/binhvuong.vn"
LOG_FILE="/var/log/deploy-blog.log"

cd $REPO_DIR
git fetch origin
git reset --hard origin/master
npm install
npm run build
```

### Manual Deploy

```bash
ssh -i ~/.ssh/vps_binhvuong root@103.97.125.186 \
  'bash /root/apps/webhook/deploy-blog.sh'
```

## GitHub Configuration

### Repository

- URL: https://github.com/vuongnguyenbinh/binhvuongvn
- Branch: master

### OAuth App (for CMS)

- Client ID: `Ov23liSTNVxmhl9xbx3g`
- Callback URL: `https://cms.binhvuong.ai.vn/api/keystatic/github/oauth/callback`

### Deploy Key

- Name: VPS binhvuong.vn
- Key: `~/.ssh/vps_binhvuong.pub` (copied to VPS)

### Webhook

- Payload URL: `https://go.binhvuong.vn/deploy/blog`
- Content type: `application/json`
- Secret: `binh-webhook-2026`
- Events: Push only

## Workflow

### Content Editing Flow

1. Access CMS at https://cms.binhvuong.ai.vn/keystatic
2. Login with GitHub OAuth
3. Create/edit content
4. Save changes (commits to GitHub)
5. Push triggers webhook
6. VPS auto-deploys
7. Site updated at https://binhvuong.vn

### Manual Deployment

```bash
# From home server
git push binhvuongvn master

# Or trigger manually on VPS
ssh -i ~/.ssh/vps_binhvuong root@103.97.125.186 \
  'bash /root/apps/webhook/deploy-blog.sh'
```

## Troubleshooting

### CMS not accessible

```bash
# Check PM2 status
pm2 status keystatic-cms
pm2 logs keystatic-cms --lines 20

# Restart CMS
pm2 restart keystatic-cms
```

### Webhook not triggering

```bash
# Check GitHub webhook deliveries
gh api repos/vuongnguyenbinh/binhvuongvn/hooks/<id>/deliveries

# Check VPS webhook logs
ssh -i ~/.ssh/vps_binhvuong root@103.97.125.186 \
  'pm2 logs webhook --lines 20'

# Check deploy log
ssh -i ~/.ssh/vps_binhvuong root@103.97.125.186 \
  'tail -50 /var/log/deploy-blog.log'
```

### SSL Certificate Issues

```bash
# Check certificates
ssh -i ~/.ssh/vps_binhvuong root@103.97.125.186 \
  'certbot certificates'

# Renew certificates
ssh -i ~/.ssh/vps_binhvuong root@103.97.125.186 \
  'certbot renew'
```

### NGINX Issues

```bash
# Test config
ssh -i ~/.ssh/vps_binhvuong root@103.97.125.186 'nginx -t'

# Reload NGINX
ssh -i ~/.ssh/vps_binhvuong root@103.97.125.186 'systemctl reload nginx'
```

## Key Files

| File              | Location                                     | Purpose            |
| ----------------- | -------------------------------------------- | ------------------ |
| SSH Key (VPS)     | `~/.ssh/vps_binhvuong`                       | Access to VPS      |
| Cloudflare Tunnel | `/etc/cloudflared/config.yml`                | CMS tunnel config  |
| NGINX (site)      | `/etc/nginx/sites-available/binhvuong.vn`    | Static site config |
| NGINX (webhook)   | `/etc/nginx/sites-available/go.binhvuong.vn` | Webhook proxy      |
| Webhook server    | `/root/apps/webhook/server.js`               | Webhook handler    |
| Deploy script     | `/root/apps/webhook/deploy-blog.sh`          | Auto-deploy script |
| Deploy log        | `/var/log/deploy-blog.log`                   | Deployment logs    |
