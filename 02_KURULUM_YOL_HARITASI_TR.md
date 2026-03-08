# Kurulum Yol Haritası

## Aşama 1 — Planlama
- yönetilecek repoları belirle
- hedef sunucuları belirle
- ilk bağlanacak AI sağlayıcılarını belirle
- ilk sürümde sadece sen kullan

## Aşama 2 — GitHub
Yeni repo aç:
`mahizan-ai-ops`

Kur:
- protected branch
- main'e direct push kapalı
- secrets düzeni

## Aşama 3 — Sunucu
Hazırla:
- Docker
- Docker Compose
- PostgreSQL
- Redis
- MinIO veya S3
- Nginx
- SSL

## Aşama 4 — Monorepo
Kurdur:
- Next.js admin panel
- FastAPI backend
- Celery worker
- PostgreSQL modelleri
- Redis queue

## Aşama 5 — AI Provider Yönetimi
Settings ekranları:
- AI Providers
- Agent Roles
- Model Policies
- API Usage

## Aşama 6 — İlk Test
İlk görev:
“Settings > AI Providers ekranını ekle.”
