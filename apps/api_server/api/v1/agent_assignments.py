from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List
from apps.api_server.db.session import get_db
from apps.api_server.schemas.agent_assignment import AgentAssignmentCreate, AgentAssignmentUpdate, AgentAssignmentInDB
from apps.api_server.crud import agent_assignment as crud_assignment

router = APIRouter()

@router.get("/", response_model=List[AgentAssignmentInDB])
def read_assignments(db: Session = Depends(get_db)):
    return crud_assignment.get_assignments(db)

@router.put("/{agent_role}", response_model=AgentAssignmentInDB)
def update_agent_assignment(agent_role: str, assignment: AgentAssignmentUpdate, db: Session = Depends(get_db)):
    return crud_assignment.update_assignment(db, agent_role, assignment)
