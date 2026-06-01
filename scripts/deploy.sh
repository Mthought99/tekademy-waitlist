#!/bin/bash
set -e

echo "🚀 Quick deploy..."

cd ~/tekademy-waitlist
npm run build
cd ~/terraform-tekademy
S3_BUCKET=$(terraform output -raw s3_bucket_name)
cd ~/tekademy-waitlist
aws s3 sync out/ s3://$S3_BUCKET --delete

echo "✅ Deployed!"
