from sqlalchemy.orm import Session
from apps.api_server.models.model_policy import ModelPolicy
from apps.api_server.schemas.model_policy import ModelPolicyCreate, ModelPolicyUpdate
from apps.api_server.crud.audit import log_action
import uuid
from typing import List

def get_policies(db: Session, provider_id: uuid.UUID = None) -> List[ModelPolicy]:
    query = db.query(ModelPolicy)
    if provider_id:
        query = query.filter(ModelPolicy.provider_id == provider_id)
    return query.all()

def create_policy(db: Session, policy: ModelPolicyCreate) -> ModelPolicy:
    db_obj = ModelPolicy(**policy.dict())
    db.add(db_obj)
    db.commit()
    db.refresh(db_obj)
    log_action(db, "create", "model_policy", db_obj.id, details={"model": db_obj.model_name})
    return db_obj
