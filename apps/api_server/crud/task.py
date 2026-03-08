from sqlalchemy.orm import Session
from apps.api_server.models.task import Task, TaskStep, Project
from apps.api_server.schemas.task import TaskCreate
from apps.api_server.crud.audit import log_action
import uuid
from typing import List

def create_task(db: Session, task_in: TaskCreate) -> Task:
    db_task = Task(**task_in.dict())
    db.add(db_task)
    db.commit()
    db.refresh(db_task)
    log_action(db, "create", "task", db_task.id, details={"title": db_task.title})
    return db_task

def get_task(db: Session, task_id: uuid.UUID) -> Task:
    return db.query(Task).filter(Task.id == task_id).first()

def get_tasks(db: Session, skip: int = 0, limit: int = 100) -> List[Task]:
    return db.query(Task).order_by(Task.created_at.desc()).offset(skip).limit(limit).all()

def add_task_step(db: Session, task_id: uuid.UUID, name: str, status: str = "pending", log: str = None) -> TaskStep:
    step = TaskStep(task_id=task_id, step_name=name, status=status, log_output=log)
    db.add(step)
    db.commit()
    db.refresh(step)
    return step
