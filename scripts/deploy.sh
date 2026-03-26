#!/bin/bash

# Cloudways Next.js Deployment Script
# Run this via SSH in your app directory (e.g. ~/applications/<app_id>/public_html/)

echo "🚀 Starting Deployment Process..."

# 1. Pull latest changes (optional if already pulled via Cloudways Git)
# git pull origin main

# 2. Install dependencies
echo "📦 Installing dependencies..."
npm install --production=false

# 3. Build the project
echo "🏗️ Building production bundle..."
npm run build

# 4. Restart the app (Assuming PM2 is used)
# If using PM2, uncomment the next line:
# pm2 restart trailing-bot-web || pm2 start "npm run start" --name "trailing-bot-web"

echo "✅ Deployment finished successfully!"
