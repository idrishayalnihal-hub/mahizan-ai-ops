import uuid
from sqlalchemy import Column, String, Boolean, Float, Integer, ForeignKey
from sqlalchemy.dialects.postgresql import UUID
from apps.api_server.db.session import Base

class ModelPolicy(Base):
    __tablename__ = "model_policies"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    provider_id = Column(UUID(as_uuid=True), ForeignKey("ai_providers.id"), nullable=False)
    model_name = Column(String, nullable=False)
    max_tokens = Column(Integer, default=4096)
    temperature = Column(Float, default=0.7)
    timeout_seconds = Column(Integer, default=60)
    retry_count = Column(Integer, default=3)
    daily_budget_limit = Column(Float, nullable=True) # USD
    is_default = Column(Boolean, default=False)
