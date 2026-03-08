import uuid
import asyncio
from sqlalchemy.orm import Session
from apps.api_server.models.ai_provider import AgentAssignment
from apps.api_server.models.task import Task
from apps.api_server.crud import task as crud_task
from apps.api_server.crud.audit import log_action

class OrchestratorService:
    @staticmethod
    async def route_and_execute(db: Session, task_id: uuid.UUID):
        task = crud_task.get_task(db, task_id)
        if not task:
            return

        # 1. Routing: Ajan rolüne göre sağlayıcıyı bul
        assignment = db.query(AgentAssignment).filter(AgentAssignment.agent_role == task.task_type).first()
        if assignment and assignment.is_active:
            task.provider_id = assignment.provider_id
            task.model_name = assignment.model_name
        else:
            # Fallback veya hata
            task.status = "failed"
            crud_task.add_task_step(db, task_id, "Routing", "failed", "No active agent assigned for this role.")
            db.commit()
            return

        task.status = "executing"
        db.commit()
        log_action(db, "execute_start", "task", task_id)

        # 2. Simulation: Görev adımlarını simüle et
        steps = [
            ("Analiz", "Scope inceleniyor..."),
            ("Planlama", "Gerekli değişiklikler belirleniyor..."),
            ("Kodlama", "Dosyalar güncelleniyor..."),
            ("Doğrulama", "Testler simüle ediliyor...")
        ]

        for step_name, log in steps:
            crud_task.add_task_step(db, task_id, step_name, "executing", log)
            await asyncio.sleep(1) # Simülasyon gecikmesi
            # Gerçekte burada bir AI Provider çağrısı olurdu.
            
        task.status = "completed"
        db.commit()
        log_action(db, "execute_complete", "task", task_id)
        crud_task.add_task_step(db, task_id, "Finalization", "completed", "Task successfully finished (Simulated).")

orchestrator = OrchestratorService()
