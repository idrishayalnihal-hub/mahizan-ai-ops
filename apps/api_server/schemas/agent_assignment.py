from pydantic import BaseModel
from uuid import UUID
from typing import Optional

class AgentAssignmentBase(BaseModel):
    agent_role: str
    provider_id: Optional[UUID] = None
    model_name: Optional[str] = None
    is_active: bool = True

class AgentAssignmentCreate(AgentAssignmentBase):
    pass

class AgentAssignmentUpdate(AgentAssignmentBase):
    agent_role: Optional[str] = None

class AgentAssignmentInDB(AgentAssignmentBase):
    id: UUID

    class Config:
        from_attributes = True
