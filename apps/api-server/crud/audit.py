from sqlalchemy.orm import Session
from apps.api_server.models.audit import AuditLog
import uuid
from typing import Any, Dict

def log_action(
    db: Session,
    action: str,
    target_type: str,
    target_id: uuid.UUID = None,
    user_id: uuid.UUID = None,
    details: Dict[str, Any] = None
):
    db_log = AuditLog(
        user_id=user_id,
        action=action,
        target_type=target_type,
        target_id=target_id,
        details=details
    )
    db.add(db_log)
    db.commit()
    db.refresh(db_log)
    return db_log
