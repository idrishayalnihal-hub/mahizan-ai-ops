# AI Provider ve Agent Yapısı

## Panelde Olacak Bölümler

### Settings > AI Providers
- Provider Name
- Provider Type
- API Key
- Base URL
- Default Model
- Timeout
- Retry Count
- Active / Inactive
- Test Connection

### Settings > Agent Roles
- Analyst
- Architect
- Repository Discovery
- Coding
- Reviewer
- QA
- Security
- DevOps
- Infra Audit
- Documentation

## Tablolar

### ai_providers
- id
- provider_name
- provider_type
- api_key_encrypted
- base_url
- default_model
- is_active
- created_at
- updated_at

### agent_assignments
- id
- agent_role
- provider_id
- model_name
- is_active

### model_policies
- id
- provider_id
- model_name
- max_tokens
- temperature
- timeout_seconds
- retry_count
- daily_budget_limit
- is_default
