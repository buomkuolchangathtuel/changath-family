#!/bin/bash
# Quick Render Deployment Script
# Run this after creating Render web service

RENDER_API_KEY="your_render_api_key"  # Get from render.com/api
SERVICE_ID="your_service_id"  # From Render dashboard

# Set environment variables
curl -X PATCH "https://api.render.com/v1/services/$SERVICE_ID" \
  -H "Authorization: Bearer $RENDER_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "envVars": [
      {"key": "MONGODB_URI", "value": "mongodb+srv://buomkuolchangathtuel_db_user:ZQ3rg2wOy5Nek1s@cluster0.trv9x7w.mongodb.net/?appName=Cluster0"},
      {"key": "JWT_SECRET", "value": "f7d9e3c8a2b5f1d4c6e9a7b3f2d8c5e1a4b9f2d7e3c8a1b5f9d2e6c3a7b4"},
      {"key": "JWT_EXPIRE", "value": "7d"},
      {"key": "NODE_ENV", "value": "production"},
      {"key": "FRONTEND_URL", "value": "https://changath-family.vercel.app"},
      {"key": "PORT", "value": "5000"}
    ]
  }'

echo "✅ Backend deployed to Render!"
