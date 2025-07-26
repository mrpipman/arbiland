# Terraform Variables for TaskFlow WAF Configuration

variable "cloudflare_api_token" {
  description = "Cloudflare API Token with Zone:Edit permissions"
  type        = string
  sensitive   = true
}

variable "zone_id" {
  description = "Cloudflare Zone ID for the TaskFlow domain"
  type        = string
  validation {
    condition     = length(var.zone_id) == 32
    error_message = "Zone ID must be a 32-character string."
  }
}

variable "domain_name" {
  description = "Primary domain name (e.g., taskflow.app)"
  type        = string
  default     = "taskflow.app"
  validation {
    condition     = can(regex("^[a-z0-9-]+\\.[a-z]{2,}$", var.domain_name))
    error_message = "Domain name must be a valid format."
  }
}

variable "environment" {
  description = "Environment name (development, staging, production)"
  type        = string
  default     = "production"
  validation {
    condition     = contains(["development", "staging", "production"], var.environment)
    error_message = "Environment must be one of: development, staging, production."
  }
}

variable "allowed_countries" {
  description = "List of ISO country codes allowed for betting operations"
  type        = list(string)
  default = [
    "IT", "GB", "IE", "MT", "ES", "FR", "DE", "NL", 
    "BE", "AT", "CH", "SE", "DK", "NO", "FI"
  ]
}

variable "blocked_countries" {
  description = "List of ISO country codes blocked from betting operations"
  type        = list(string)
  default = [
    "US", "CN", "RU", "IN", "TR", "BR", "MX", "ID", 
    "PH", "TH", "VN", "MY", "SG", "HK", "TW", "KR", 
    "JP", "AU", "NZ", "CA", "ZA"
  ]
}

variable "rate_limits" {
  description = "Rate limiting configuration for different endpoints"
  type = object({
    betting_api = object({
      requests_per_period = number
      period_seconds     = number
      mitigation_timeout = number
    })
    general_api = object({
      requests_per_period = number
      period_seconds     = number
      mitigation_timeout = number
    })
  })
  default = {
    betting_api = {
      requests_per_period = 10
      period_seconds     = 60
      mitigation_timeout = 300
    }
    general_api = {
      requests_per_period = 100
      period_seconds     = 60
      mitigation_timeout = 60
    }
  }
}

variable "bot_score_threshold" {
  description = "Minimum bot score threshold (0-100, lower = more likely bot)"
  type        = number
  default     = 30
  validation {
    condition     = var.bot_score_threshold >= 0 && var.bot_score_threshold <= 100
    error_message = "Bot score threshold must be between 0 and 100."
  }
}

variable "threat_score_threshold" {
  description = "Maximum threat score threshold (0-100, higher = more threatening)"
  type        = number
  default     = 10
  validation {
    condition     = var.threat_score_threshold >= 0 && var.threat_score_threshold <= 100
    error_message = "Threat score threshold must be between 0 and 100."
  }
}

variable "enable_waf_logging" {
  description = "Enable detailed WAF logging"
  type        = bool
  default     = true
}