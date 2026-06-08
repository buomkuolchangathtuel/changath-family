#!/bin/bash
# Quick Vercel Deployment Script
# Run from project root

cd changath-family/frontend

# Deploy to Vercel with environment variable
vercel deploy --prod \
  --env VITE_API_URL="https://your-render-backend.onrender.com/api"

echo "✅ Frontend deployed to Vercel!"
