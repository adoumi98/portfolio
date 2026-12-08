variable "project" {
  description = "Name used for tags and resource names."
  type        = string
  default     = "portfolio"
}

variable "region" {
  description = "Region of the S3 bucket holding the site."
  type        = string
  default     = "eu-west-3"
}

variable "github_repository" {
  description = "GitHub repository allowed to deploy, as owner/name."
  type        = string
  default     = "adoumi98/portfolio"
}

variable "github_branch" {
  description = "Only workflows running on this branch may assume the deploy role."
  type        = string
  default     = "main"
}

variable "create_github_oidc_provider" {
  description = "Set to false if the account already has the token.actions.githubusercontent.com OIDC provider."
  type        = bool
  default     = true
}

variable "domain_name" {
  description = "Optional custom domain (e.g. example.com). Leave empty to use the CloudFront domain."
  type        = string
  default     = ""
}

variable "dns_provider" {
  description = <<-EOT
    Where the DNS of domain_name is managed.
    "external" (e.g. OVH): Terraform creates no DNS record. The site is served on www.<domain>, and the
    records to add by hand are given by the acm_validation_records and dns_records outputs.
    "route53": Terraform creates every record in hosted_zone_id, and the site is served on the apex domain.
  EOT
  type        = string
  default     = "external"

  validation {
    condition     = contains(["external", "route53"], var.dns_provider)
    error_message = "dns_provider must be \"external\" or \"route53\"."
  }
}

variable "hosted_zone_id" {
  description = "Route 53 hosted zone ID for domain_name. Required only when dns_provider is \"route53\"."
  type        = string
  default     = ""

  validation {
    condition     = var.domain_name == "" || var.dns_provider != "route53" || var.hosted_zone_id != ""
    error_message = "hosted_zone_id is required when domain_name is set and dns_provider is \"route53\"."
  }
}

variable "price_class" {
  description = "CloudFront price class. PriceClass_100 covers Europe and North America."
  type        = string
  default     = "PriceClass_100"
}
