terraform {
  required_version = ">= 1.9" # cross-variable validation in variables.tf

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }

  # Local state by default. For shared or CI use, switch to a remote backend, e.g.:
  # backend "s3" {
  #   bucket       = "<your-tf-state-bucket>"
  #   key          = "portfolio/terraform.tfstate"
  #   region       = "eu-west-3"
  #   use_lockfile = true
  #   encrypt      = true
  # }
}

provider "aws" {
  region = var.region
  default_tags {
    tags = {
      Project   = var.project
      ManagedBy = "terraform"
    }
  }
}

# CloudFront only accepts ACM certificates issued in us-east-1.
provider "aws" {
  alias  = "us_east_1"
  region = "us-east-1"
  default_tags {
    tags = {
      Project   = var.project
      ManagedBy = "terraform"
    }
  }
}
