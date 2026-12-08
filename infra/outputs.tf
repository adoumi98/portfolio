output "site_url" {
  description = "Public URL of the site. Use it as the SITE_URL GitHub variable."
  value       = local.use_custom_domain ? "https://${var.domain_name}" : "https://${aws_cloudfront_distribution.site.domain_name}"
}

output "bucket_name" {
  description = "S3 bucket holding the build. Use it as the S3_BUCKET GitHub variable."
  value       = aws_s3_bucket.site.bucket
}

output "cloudfront_distribution_id" {
  description = "Use it as the CLOUDFRONT_DISTRIBUTION_ID GitHub variable."
  value       = aws_cloudfront_distribution.site.id
}

output "deploy_role_arn" {
  description = "IAM role assumed by GitHub Actions. Use it as the AWS_ROLE_ARN GitHub variable."
  value       = aws_iam_role.deploy.arn
}

output "aws_region" {
  description = "Use it as the AWS_REGION GitHub variable."
  value       = var.region
}
