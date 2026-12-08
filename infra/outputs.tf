output "site_url" {
  description = "Public URL of the site. Use it as the SITE_URL GitHub variable."
  value       = local.use_custom_domain ? "https://${local.canonical_host}" : "https://${aws_cloudfront_distribution.site.domain_name}"
}

output "acm_validation_records" {
  description = "External DNS only: record(s) to add at the registrar so ACM can issue the HTTPS certificate."
  value       = local.use_custom_domain && !local.use_route53 ? values(local.acm_validation_records) : []
}

output "dns_records" {
  description = "External DNS only: records to add at the registrar so the domain reaches the site."
  value       = local.use_custom_domain && !local.use_route53 ? [
    { name = local.www, type = "CNAME", record = "${aws_cloudfront_distribution.site.domain_name}." },
    { name = var.domain_name, type = "permanent web redirect (301)", record = "https://${local.www}" },
  ] : []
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
