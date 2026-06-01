#!/bin/bash
set -e

echo "========================================="
echo "🚀 Deploying Tekademy Waitlist to AWS"
echo "========================================="

# Get AWS resources from Terraform
cd ~/terraform-tekademy
S3_BUCKET=$(terraform output -raw s3_bucket_name)
CLOUDFRONT_ID=$(terraform output -raw cloudfront_distribution_id)
WEBSITE_URL=$(terraform output -raw website_url)

echo "📦 S3 Bucket: $S3_BUCKET"
echo "🌐 CloudFront ID: $CLOUDFRONT_ID"

# Build the app
cd ~/tekademy-waitlist
echo "📦 Building Next.js app..."
npm run build

if [ ! -d "out" ]; then
    echo "❌ Build failed: 'out' directory not found"
    exit 1
fi

# Upload to S3
echo "☁️  Uploading to S3..."
aws s3 sync out/ s3://$S3_BUCKET --delete

# Invalidate CloudFront
echo "🔄 Invalidating CloudFront cache..."
aws cloudfront create-invalidation --distribution-id $CLOUDFRONT_ID --paths "/*"

echo ""
echo "✅ Deployment complete!"
echo "🌐 Website URL: $WEBSITE_URL"
echo "========================================="
