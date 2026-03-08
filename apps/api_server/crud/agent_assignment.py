from sqlalchemy.orm import Session
from apps.api_server.models.ai_provider import AgentAssignment
from apps.api_server.schemas.agent_assignment import AgentAssignmentCreate, AgentAssignmentUpdate
from apps.api_server.crud.audit import log_action
from typing import List
import uuid

def get_assignments(db: Session) -> List[AgentAssignment]:
    return db.query(AgentAssignment).all()

def update_assignment(db: Session, role: str, assignment: AgentAssignmentUpdate) -> AgentAssignment:
    db_obj = db.query(AgentAssignment).filter(AgentAssignment.agent_role == role).first()
    if not db_obj:
        db_obj = AgentAssignment(agent_role=role)
        db.add(db_obj)
    
    update_data = assignment.dict(exclude_unset=True)
    for key, value in update_data.items():
        setattr(db_obj, key, value)
    
    db.commit()
    db.refresh(db_obj)
    
    log_action(db, "update", "agent_assignment", db_obj.id, details={"role": role, "provider_id": str(db_obj.provider_id)})
    return db_obj
