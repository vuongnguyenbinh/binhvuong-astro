/**
 * PM2 Ecosystem Configuration for Keystatic CMS
 * Location: /var/www/binhvuong.vn/deploy/ecosystem.config.js
 * Run: pm2 start deploy/ecosystem.config.js
 */

module.exports = {
  apps: [
    {
      name: "keystatic-cms",
      script: "npm",
      args: "run dev -- --port 3004",
      cwd: "/var/www/binhvuong.vn",
      env: {
        NODE_ENV: "production",
        KEYSTATIC_GITHUB_CLIENT_ID: process.env.KEYSTATIC_GITHUB_CLIENT_ID,
        KEYSTATIC_GITHUB_CLIENT_SECRET:
          process.env.KEYSTATIC_GITHUB_CLIENT_SECRET,
        KEYSTATIC_SECRET: process.env.KEYSTATIC_SECRET,
      },
      watch: false,
      instances: 1,
      autorestart: true,
      max_memory_restart: "500M",
    },
    {
      name: "webhook-handler",
      script: "deploy/webhook-handler.js",
      cwd: "/var/www/binhvuong.vn",
      env: {
        WEBHOOK_PORT: 9000,
        WEBHOOK_SECRET: process.env.WEBHOOK_SECRET,
      },
      watch: false,
      instances: 1,
      autorestart: true,
    },
  ],
};
