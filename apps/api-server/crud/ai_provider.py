from sqlalchemy.orm import Session
from apps.api_server.models.ai_provider import AIProvider
from apps.api_server.schemas.ai_provider import AIProviderCreate, AIProviderUpdate
from apps.api_server.core.security import encrypt_data, decrypt_data
from apps.api_server.crud.audit import log_action
from typing import List
import uuid

def get_ai_providers(db: Session, skip: int = 0, limit: int = 100) -> List[AIProvider]:
    providers = db.query(AIProvider).offset(skip).limit(limit).all()
    # API anahtarı deşifre edilerek döner (yalnızca gerekli durumlarda)
    for p in providers:
        p.api_key_encrypted = "********" # Liste ekranında gizle
    return providers

def create_ai_provider(db: Session, provider: AIProviderCreate) -> AIProvider:
    # API anahtarını şifrele
    provider_data = provider.dict()
    provider_data["api_key_encrypted"] = encrypt_data(provider_data["api_key_encrypted"])
    
    db_provider = AIProvider(**provider_data)
    db.add(db_provider)
    db.commit()
    db.refresh(db_provider)
    
    # Audit Log
    log_action(db, action="create", target_type="ai_provider", target_id=db_provider.id, details={"name": db_provider.provider_name})
    
    return db_provider

def update_ai_provider(db: Session, provider_id: uuid.UUID, provider: AIProviderUpdate) -> AIProvider:
    db_provider = db.query(AIProvider).filter(AIProvider.id == provider_id).first()
    if db_provider:
        update_data = provider.dict(exclude_unset=True)
        if "api_key_encrypted" in update_data:
            update_data["api_key_encrypted"] = encrypt_data(update_data["api_key_encrypted"])
            
        for key, value in update_data.items():
            setattr(db_provider, key, value)
        
        db.commit()
        db.refresh(db_provider)
        
        # Audit Log
        log_action(db, action="update", target_type="ai_provider", target_id=db_provider.id, details=update_data)
        
    return db_provider

def delete_ai_provider(db: Session, provider_id: uuid.UUID) -> bool:
    db_provider = db.query(AIProvider).filter(AIProvider.id == provider_id).first()
    if db_provider:
        provider_name = db_provider.provider_name
        db.delete(db_provider)
        db.commit()
        
        # Audit Log
        log_action(db, action="delete", target_type="ai_provider", target_id=provider_id, details={"name": provider_name})
        return True
    return False
