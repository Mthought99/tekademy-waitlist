#!/bin/bash

GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m'

echo "========================================="
echo "🏥 Tekademy Waitlist Health Check"
echo "========================================="

cd ~/terraform-tekademy
WEBSITE_URL=$(terraform output -raw website_url)
S3_BUCKET=$(terraform output -raw s3_bucket_name)
CLOUDFRONT_ID=$(terraform output -raw cloudfront_distribution_id)

echo -n "CloudFront Status: "
CF_STATUS=$(aws cloudfront get-distribution --id $CLOUDFRONT_ID --query 'Distribution.Status' --output text)
if [ "$CF_STATUS" = "Deployed" ]; then
    echo -e "${GREEN}✓ $CF_STATUS${NC}"
else
    echo -e "${YELLOW}⚠ $CF_STATUS${NC}"
fi

echo -n "S3 Bucket (index.html): "
if aws s3 ls s3://$S3_BUCKET/index.html &>/dev/null; then
    echo -e "${GREEN}✓ Exists${NC}"
else
    echo -e "${RED}✗ Missing${NC}"
fi

echo -n "Website Response: "
HTTP_CODE=$(curl -o /dev/null -s -w "%{http_code}" $WEBSITE_URL)
if [ "$HTTP_CODE" = "200" ]; then
    echo -e "${GREEN}✓ $HTTP_CODE OK${NC}"
else
    echo -e "${RED}✗ $HTTP_CODE${NC}"
fi

echo "========================================="
echo "🌐 URL: $WEBSITE_URL"
echo "========================================="
