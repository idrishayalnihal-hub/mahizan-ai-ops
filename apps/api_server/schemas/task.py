from pydantic import BaseModel
from uuid import UUID
from datetime import datetime
from typing import Optional, List, Any

class ProjectBase(BaseModel):
    name: str
    description: Optional[str] = None
    repository_url: Optional[str] = None

class ProjectCreate(ProjectBase):
    pass

class ProjectInDB(ProjectBase):
    id: UUID
    created_at: datetime

    class Config:
        from_attributes = True

class TaskStepBase(BaseModel):
    step_name: str
    status: str = "pending"
    log_output: Optional[str] = None

class TaskStepInDB(TaskStepBase):
    id: UUID
    created_at: datetime

    class Config:
        from_attributes = True

class TaskBase(BaseModel):
    title: str
    description: Optional[str] = None
    task_type: str # coding, analyst, etc.
    project_id: Optional[UUID] = None
    scope: Optional[Any] = None

class TaskCreate(TaskBase):
    pass

class TaskInDB(TaskBase):
    id: UUID
    status: str
    provider_id: Optional[UUID] = None
    model_name: Optional[str] = None
    created_at: datetime
    updated_at: datetime
    steps: List[TaskStepInDB] = []

    class Config:
        from_attributes = True
