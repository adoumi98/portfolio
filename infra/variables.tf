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

variable "hosted_zone_id" {
  description = "Route 53 hosted zone ID for domain_name. Required when domain_name is set."
  type        = string
  default     = ""

  validation {
    condition     = var.domain_name == "" || var.hosted_zone_id != ""
    error_message = "hosted_zone_id is required when domain_name is set."
  }
}

variable "price_class" {
  description = "CloudFront price class. PriceClass_100 covers Europe and North America."
  type        = string
  default     = "PriceClass_100"
}
