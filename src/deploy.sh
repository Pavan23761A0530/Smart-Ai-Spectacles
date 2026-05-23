#!/bin/bash

# Evo-Lens Deployment Script
# This script builds and deploys the site to Vercel

echo "🚀 Starting Evo-Lens deployment..."

# 1. Install dependencies
echo "📦 Installing dependencies..."
npm install

# 2. Build the project
echo "🔨 Building project..."
npm run build

# 3. Check if build was successful
if [ $? -eq 0 ]; then
    echo "✅ Build successful!"
    
    # 4. Deploy to Vercel (requires Vercel CLI installed)
    echo "🌐 Deploying to Vercel..."
    
    if command -v vercel &> /dev/null; then
        vercel --prod
        echo "✅ Deployment complete!"
    else
        echo "⚠️  Vercel CLI not found. Install it with: npm i -g vercel"
        echo "📁 Build output is in /dist directory"
        echo "You can:"
        echo "  1. Deploy manually by dragging /dist to Vercel dashboard"
        echo "  2. Install Vercel CLI: npm i -g vercel"
        echo "  3. Deploy to other platforms (Netlify, GitHub Pages, etc.)"
    fi
else
    echo "❌ Build failed. Please check errors above."
    exit 1
fi

echo "🎉 Done!"
