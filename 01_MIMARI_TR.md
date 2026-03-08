# Dünyanın En Güçlü AI Yazılım Geliştirme Sistemi Mimarisi

## Sistem Adı
Mahizan AI Software Engineering OS

## Ana Katmanlar
1. Control Plane
2. Agent Orchestration Plane
3. Execution Plane
4. Knowledge Plane
5. Safety Plane
6. Delivery Plane
7. Observability Plane

## Ajan Rolleri
- Orchestrator Agent
- Analyst Agent
- Architect Agent
- Repository Discovery Agent
- Coding Agent
- Reviewer Agent
- QA Agent
- Security Agent
- DevOps Agent
- Infra Audit Agent
- Documentation Agent
- Cost Governance Agent

## Çoklu AI Sağlayıcı Mantığı
- OpenAI
- Anthropic Claude
- Google Gemini
- Devin
- GitHub Copilot
- Ollama / yerel model

## Güvenlik Kuralları
- production'a direkt yazma yok
- main/prod branch korumalı
- secrets ham şekilde görünmez
- ajan sınırsız shell çalıştırmaz
- her deploy rollback destekler
- audit log append-only tutulur

## Temel İş Akışı
1. Task oluştur
2. Scope çıkar
3. Doğru provider ve ajan ata
4. Repo ve dosyaları bul
5. Kod değişikliği yap
6. Testleri çalıştır
7. Diff göster
8. Onay al
9. Staging deploy
10. Smoke test
11. Production onayı
12. Production deploy
13. Audit log
14. Gerekirse rollback
