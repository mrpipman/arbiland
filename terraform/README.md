# TaskFlow Cloudflare WAF Configuration

This directory contains Terraform configuration for setting up Cloudflare Web Application Firewall (WAF) rules to protect the TaskFlow betting platform.

## Overview

The WAF configuration provides:
- **Geographic Restrictions**: Block access from prohibited jurisdictions
- **Rate Limiting**: Prevent abuse of betting APIs
- **Bot Protection**: Block automated requests
- **DDoS Protection**: Enhanced protection for critical endpoints
- **Threat Detection**: Block suspicious traffic based on threat scores

## Prerequisites

1. **Cloudflare Account**: Domain must be managed by Cloudflare
2. **API Token**: Create a Cloudflare API token with `Zone:Edit` permissions
3. **Terraform**: Install Terraform >= 1.0
4. **Zone ID**: Get your Cloudflare Zone ID from the dashboard

## Setup

1. **Copy Variables File**:
   ```bash
   cp terraform.tfvars.example terraform.tfvars
   ```

2. **Configure Variables**:
   Edit `terraform.tfvars` with your values:
   ```hcl
   cloudflare_api_token = "your_api_token_here"
   zone_id             = "your_zone_id_here"
   domain_name         = "yourdomain.com"
   ```

3. **Initialize Terraform**:
   ```bash
   terraform init
   ```

4. **Plan Deployment**:
   ```bash
   terraform plan
   ```

5. **Apply Configuration**:
   ```bash
   terraform apply
   ```

## WAF Rules

### 1. Custom WAF Rules (`taskflow_waf_custom`)
- **Betting API Protection**: Blocks suspicious requests to `/api/place_bet`
- **Geographic Restrictions**: Blocks access from prohibited countries
- **Threat Score Filtering**: Blocks high-threat traffic

### 2. Rate Limiting (`taskflow_rate_limiting`)
- **Betting API**: 10 requests/minute per IP
- **General API**: 100 requests/minute per IP
- **Mitigation**: Temporary blocks after limit exceeded

### 3. Bot Management (`taskflow_bot_management`)
- **Bot Detection**: Blocks obvious bots from betting endpoints
- **JavaScript Challenge**: Challenges suspicious automated requests

### 4. DDoS Protection (`taskflow_ddos_protection`)
- **Enhanced Protection**: Extra DDoS protection for betting APIs

## Geographic Restrictions

### Allowed Countries (EU/EEA Focus)
- **European Union**: IT, GB, IE, MT, ES, FR, DE, NL, BE, AT
- **European Economic Area**: CH, SE, DK, NO, FI

### Blocked Countries (Major Restrictions)
- **Americas**: US, CA, BR, MX
- **Asia-Pacific**: CN, IN, JP, KR, AU, NZ, SG, HK, TW
- **Others**: RU, TR, ZA

## Rate Limiting

| Endpoint Pattern | Limit | Period | Timeout |
|-----------------|-------|---------|---------|
| `/api/place_bet*` | 10 req | 60s | 300s |
| `/api/*` | 100 req | 60s | 60s |

## Security Thresholds

| Metric | Threshold | Action |
|--------|-----------|--------|
| Bot Score | < 30 | Block/Challenge |
| Threat Score | > 10 | Block |

## Monitoring

After deployment, monitor:
- **Cloudflare Analytics**: View blocked requests
- **Security Events**: Track WAF rule triggers
- **Rate Limit Events**: Monitor API usage patterns

## Testing

Test the WAF configuration:

1. **Geographic Test**:
   ```bash
   curl -H "CF-IPCountry: US" https://yourdomain.com/api/place_bet
   # Should return 403 Forbidden
   ```

2. **Rate Limit Test**:
   ```bash
   for i in {1..15}; do curl https://yourdomain.com/api/place_bet; done
   # Should rate limit after 10 requests
   ```

3. **GeoIP Test Endpoint**:
   ```bash
   curl https://yourdomain.com/api/geo-test
   # Returns your detected country and access status
   ```

## Terraform Commands

| Command | Purpose |
|---------|---------|
| `terraform init` | Initialize configuration |
| `terraform plan` | Preview changes |
| `terraform apply` | Apply changes |
| `terraform destroy` | Remove all resources |
| `terraform show` | Show current state |
| `terraform output` | Show output values |

## Outputs

After applying, Terraform provides:
- `waf_ruleset_id`: Custom WAF rules ID
- `rate_limiting_ruleset_id`: Rate limiting rules ID  
- `bot_management_ruleset_id`: Bot management rules ID
- `ddos_protection_ruleset_id`: DDoS protection rules ID

## Troubleshooting

### Common Issues

1. **Invalid API Token**:
   - Ensure token has `Zone:Edit` permissions
   - Check token hasn't expired

2. **Wrong Zone ID**:
   - Copy from Cloudflare dashboard sidebar
   - Must be 32 characters exactly

3. **Rate Limits Too Strict**:
   - Adjust in `terraform.tfvars`
   - Re-run `terraform apply`

### Support

For issues with:
- **Cloudflare**: Check Cloudflare documentation
- **Terraform**: Refer to Terraform docs
- **TaskFlow**: Contact development team

## Security Notes

- Keep `terraform.tfvars` secure (contains API token)
- Add `terraform.tfvars` to `.gitignore`
- Use environment variables for CI/CD
- Regularly review and update country restrictions
- Monitor for false positives in legitimate traffic