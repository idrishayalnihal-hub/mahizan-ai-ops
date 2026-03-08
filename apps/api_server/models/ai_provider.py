import uuid
from sqlalchemy import Column, String, Boolean, DateTime, JSON, Integer
from sqlalchemy.dialects.postgresql import UUID
from datetime import datetime
from apps.api_server.db.session import Base

class AIProvider(Base):
    __tablename__ = "ai_providers"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    provider_name = Column(String, nullable=False)
    provider_type = Column(String, nullable=False) # openai, anthropic, gemini, etc.
    api_key_encrypted = Column(String, nullable=False)
    base_url = Column(String, nullable=True)
    default_model = Column(String, nullable=True)
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

class AgentAssignment(Base):
    __tablename__ = "agent_assignments"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    agent_role = Column(String, nullable=False) # analyst, architect, devops, etc.
    provider_id = Column(UUID(as_uuid=True), index=True)
    model_name = Column(String, nullable=True)
    is_active = Column(Boolean, default=True)
