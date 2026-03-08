from pydantic import BaseModel
from uuid import UUID
from typing import Optional

class ModelPolicyBase(BaseModel):
    provider_id: UUID
    model_name: str
    max_tokens: int = 4096
    temperature: float = 0.7
    timeout_seconds: int = 60
    retry_count: int = 3
    daily_budget_limit: Optional[float] = None
    is_default: bool = False

class ModelPolicyCreate(ModelPolicyBase):
    pass

class ModelPolicyUpdate(ModelPolicyBase):
    model_name: Optional[str] = None
    provider_id: Optional[UUID] = None

class ModelPolicyInDB(ModelPolicyBase):
    id: UUID

    class Config:
        from_attributes = True
