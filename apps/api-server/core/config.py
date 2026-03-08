from pydantic_settings import BaseSettings
from typing import List

class Settings(BaseSettings):
    PROJECT_NAME: str = "Mahizan AI OS"
    API_V1_STR: str = "/api/v1"
    DATABASE_URL: str = "postgresql://postgres:postgres@localhost:5432/mahizan_ai"
    ENCRYPTION_KEY: str = "your-secret-fernet-key-here-must-be-32-bytes" # Demo için varsayılan
    AUDIT_LOG_ENABLED: bool = True
    
    ALLOWED_HOSTS: List[str] = ["*"]

    class Config:
        case_sensitive = True
        env_file = ".env"

settings = Settings()
