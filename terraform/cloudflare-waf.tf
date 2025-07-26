# Terraform configuration for Cloudflare WAF rules
# This file configures Web Application Firewall rules for TaskFlow PWA

terraform {
  required_providers {
    cloudflare = {
      source  = "cloudflare/cloudflare"
      version = "~> 4.0"
    }
  }
}

# Configure Cloudflare provider
provider "cloudflare" {
  api_token = var.cloudflare_api_token
}

# Variables
variable "cloudflare_api_token" {
  description = "Cloudflare API Token"
  type        = string
  sensitive   = true
}

variable "zone_id" {
  description = "Cloudflare Zone ID for TaskFlow domain"
  type        = string
}

variable "domain_name" {
  description = "Domain name (e.g., taskflow.app)"
  type        = string
  default     = "taskflow.app"
}

# WAF Rule for /api/place_bet endpoint protection
resource "cloudflare_ruleset" "taskflow_waf_custom" {
  zone_id     = var.zone_id
  name        = "TaskFlow WAF Custom Rules"
  description = "Custom WAF rules for TaskFlow betting API protection"
  kind        = "zone"
  phase       = "http_request_firewall_custom"

  rules {
    action = "block"
    action_parameters {
      response {
        status_code   = 403
        content       = jsonencode({
          error   = "WAF_BLOCKED"
          message = "Request blocked by Web Application Firewall"
          rule    = "betting_api_protection"
        })
        content_type = "application/json"
      }
    }
    expression = "(http.request.uri.path matches \"/api/place_bet.*\") and (cf.threat_score gt 10 or cf.bot_management.score lt 30)"
    description = "Block suspicious requests to betting API"
    enabled = true
  }

  rules {
    action = "challenge"
    expression = "(http.request.uri.path matches \"/api/place_bet.*\") and (cf.threat_score gt 5)"
    description = "Challenge medium-risk requests to betting API"
    enabled = true
  }

  rules {
    action = "block"
    action_parameters {
      response {
        status_code   = 403
        content       = jsonencode({
          error   = "GEO_RESTRICTED"
          message = "Betting services not available in your jurisdiction"
          rule    = "geo_restriction"
        })
        content_type = "application/json"
      }
    }
    expression = "(http.request.uri.path matches \"/api/place_bet.*\") and (ip.geoip.country in {\"US\" \"CN\" \"RU\" \"IN\" \"TR\" \"BR\" \"MX\" \"ID\" \"PH\" \"TH\" \"VN\" \"MY\" \"SG\" \"HK\" \"TW\" \"KR\" \"JP\" \"AU\" \"NZ\" \"CA\" \"ZA\"})"
    description = "Block betting API access from restricted countries"
    enabled = true
  }

  rules {
    action = "skip"
    action_parameters {
      phases = ["http_request_firewall_managed"]
    }
    expression = "(http.request.uri.path matches \"/api/auth/.*\") or (http.request.uri.path matches \"/api/health.*\")"
    description = "Allow auth and health endpoints"
    enabled = true
  }
}

# Rate limiting rule for betting API
resource "cloudflare_ruleset" "taskflow_rate_limiting" {
  zone_id     = var.zone_id
  name        = "TaskFlow Rate Limiting"
  description = "Rate limiting rules for TaskFlow API endpoints"
  kind        = "zone"
  phase       = "http_request_rate_limiting"

  rules {
    action = "block"
    action_parameters {
      response {
        status_code   = 429
        content       = jsonencode({
          error   = "RATE_LIMITED"
          message = "Too many betting requests. Please wait before trying again."
          rule    = "betting_rate_limit"
        })
        content_type = "application/json"
      }
    }
    expression = "http.request.uri.path matches \"/api/place_bet.*\""
    description = "Rate limit betting API to 10 requests per minute per IP"
    enabled = true
    
    ratelimit {
      characteristics = ["ip.src"]
      period = 60
      requests_per_period = 10
      mitigation_timeout = 300
    }
  }

  rules {
    action = "block"
    action_parameters {
      response {
        status_code   = 429
        content       = jsonencode({
          error   = "API_RATE_LIMITED"
          message = "API rate limit exceeded. Please slow down your requests."
        })
        content_type = "application/json"
      }
    }
    expression = "http.request.uri.path matches \"/api/.*\""
    description = "General API rate limiting - 100 requests per minute per IP"
    enabled = true
    
    ratelimit {
      characteristics = ["ip.src"]
      period = 60
      requests_per_period = 100
      mitigation_timeout = 60
    }
  }
}

# Bot Management rule
resource "cloudflare_ruleset" "taskflow_bot_management" {
  zone_id     = var.zone_id
  name        = "TaskFlow Bot Management"
  description = "Bot management rules for TaskFlow"
  kind        = "zone"
  phase       = "http_request_firewall_custom"

  rules {
    action = "block"
    action_parameters {
      response {
        status_code   = 403
        content       = jsonencode({
          error   = "BOT_BLOCKED"
          message = "Automated requests are not allowed on betting endpoints"
          rule    = "bot_protection"
        })
        content_type = "application/json"
      }
    }
    expression = "(http.request.uri.path matches \"/api/place_bet.*\") and (cf.bot_management.verified_bot or cf.bot_management.score lt 10)"
    description = "Block obvious bots from betting API"
    enabled = true
  }

  rules {
    action = "js_challenge"
    expression = "(http.request.uri.path matches \"/api/.*\") and (cf.bot_management.score lt 30)"
    description = "Challenge suspicious bots on API endpoints"
    enabled = true
  }
}

# DDoS protection rule
resource "cloudflare_ruleset" "taskflow_ddos_protection" {
  zone_id     = var.zone_id
  name        = "TaskFlow DDoS Protection"
  description = "DDoS protection rules for TaskFlow"
  kind        = "zone"
  phase       = "ddos_l7"

  rules {
    action = "block"
    expression = "http.request.uri.path matches \"/api/place_bet.*\""
    description = "Enhanced DDoS protection for betting API"
    enabled = true
  }
}

# Outputs for reference
output "waf_ruleset_id" {
  description = "WAF Custom Ruleset ID"
  value       = cloudflare_ruleset.taskflow_waf_custom.id
}

output "rate_limiting_ruleset_id" {
  description = "Rate Limiting Ruleset ID"
  value       = cloudflare_ruleset.taskflow_rate_limiting.id
}

output "bot_management_ruleset_id" {
  description = "Bot Management Ruleset ID"
  value       = cloudflare_ruleset.taskflow_bot_management.id
}

output "ddos_protection_ruleset_id" {
  description = "DDoS Protection Ruleset ID"
  value       = cloudflare_ruleset.taskflow_ddos_protection.id
}