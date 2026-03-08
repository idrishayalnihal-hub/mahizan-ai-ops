# Veritabanı Taslağı

## Temel Tablolar
- users
- sessions
- projects
- repositories
- environments
- tasks
- task_steps
- approvals
- code_changes
- deployments
- server_checks
- agent_runs
- audit_logs
- ai_providers
- agent_assignments
- model_policies

## Notlar
- UUID primary key kullan
- audit tablolarında append-only mantık uygula
- secret değerlerini düz metin tutma
- status alanlarında enum kullan
