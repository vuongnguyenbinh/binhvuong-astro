#!/bin/bash
# Deploy script for binhvuong.vn
# Run on VPS when triggered by GitHub webhook

set -e

# Configuration
APP_DIR="/var/www/binhvuong.vn"
REPO_URL="git@github.com:vuongnguyenbinh/binhvuongvn.git"
BRANCH="master"

echo "=== Starting deployment at $(date) ==="

# Navigate to app directory
cd "$APP_DIR"

# Pull latest changes
echo "Pulling latest changes..."
git fetch origin
git reset --hard origin/$BRANCH

# Install dependencies
echo "Installing dependencies..."
npm ci --production=false

# Build static site
echo "Building static site..."
npm run build

# Restart if using PM2 (optional - for SSR routes)
# pm2 restart binhvuong-site || true

echo "=== Deployment completed at $(date) ==="
