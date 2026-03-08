from pydantic import BaseModel
from uuid import UUID
from datetime import datetime
from typing import Optional

class AIProviderBase(BaseModel):
    provider_name: str
    provider_type: str
    api_key_encrypted: str
    base_url: Optional[str] = None
    default_model: Optional[str] = None
    is_active: bool = True

class AIProviderCreate(AIProviderBase):
    pass

class AIProviderUpdate(AIProviderBase):
    provider_name: Optional[str] = None
    provider_type: Optional[str] = None
    api_key_encrypted: Optional[str] = None

class AIProviderInDB(AIProviderBase):
    id: UUID
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True
