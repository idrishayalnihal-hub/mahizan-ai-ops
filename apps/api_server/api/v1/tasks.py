from fastapi import APIRouter, Depends, HTTPException, BackgroundTasks
from sqlalchemy.orm import Session
from typing import List
from apps.api_server.db.session import get_db
from apps.api_server.schemas.task import TaskCreate, TaskInDB
from apps.api_server.crud import task as crud_task
from apps.api_server.services.orchestrator import orchestrator
import uuid

router = APIRouter()

@router.get("/", response_model=List[TaskInDB])
def read_tasks(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    return crud_task.get_tasks(db, skip=skip, limit=limit)

@router.post("/", response_model=TaskInDB)
async def create_new_task(task: TaskCreate, background_tasks: BackgroundTasks, db: Session = Depends(get_db)):
    db_task = crud_task.create_task(db=db, task_in=task)
    # Görevi arka planda simüle et/çalıştır
    background_tasks.add_task(orchestrator.route_and_execute, db, db_task.id)
    return db_task

@router.get("/{task_id}", response_model=TaskInDB)
def read_task(task_id: uuid.UUID, db: Session = Depends(get_db)):
    db_task = crud_task.get_task(db, task_id)
    if not db_task:
        raise HTTPException(status_code=404, detail="Task not found")
    return db_task
