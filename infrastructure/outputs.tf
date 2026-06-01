output "s3_bucket_name" {
  value = aws_s3_bucket.website_bucket.id
}

output "cloudfront_domain_name" {
  value = aws_cloudfront_distribution.cdn.domain_name
}

output "cloudfront_distribution_id" {
  value = aws_cloudfront_distribution.cdn.id
}

output "website_url" {
  value = "https://${aws_cloudfront_distribution.cdn.domain_name}"
}

output "s3_website_endpoint" {
  value = aws_s3_bucket_website_configuration.website_config.website_endpoint
}
