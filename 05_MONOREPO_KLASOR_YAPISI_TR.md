# Monorepo Klasör Yapısı

```text
mahizan-ai-ops/
├─ apps/
│  ├─ web-admin/
│  ├─ api-server/
│  ├─ agent-orchestrator/
│  ├─ worker-runner/
│  └─ deploy-runner/
├─ packages/
│  ├─ shared-types/
│  ├─ shared-config/
│  ├─ ui-components/
│  ├─ audit-lib/
│  ├─ security-lib/
│  ├─ workflow-lib/
│  └─ integrations-lib/
├─ agents/
│  ├─ orchestrator_agent/
│  ├─ analyst_agent/
│  ├─ architect_agent/
│  ├─ repository_discovery_agent/
│  ├─ coding_agent/
│  ├─ reviewer_agent/
│  ├─ qa_agent/
│  ├─ security_agent/
│  ├─ devops_agent/
│  ├─ infra_audit_agent/
│  └─ documentation_agent/
├─ integrations/
│  ├─ github/
│  ├─ providers/
│  │  ├─ openai_provider.py
│  │  ├─ claude_provider.py
│  │  ├─ gemini_provider.py
│  │  ├─ devin_provider.py
│  │  └─ ollama_provider.py
│  ├─ ssh/
│  ├─ docker/
│  ├─ nginx/
│  ├─ storage/
│  └─ notifications/
├─ workflows/
├─ infra/
├─ docs/
├─ tests/
└─ storage/
```
