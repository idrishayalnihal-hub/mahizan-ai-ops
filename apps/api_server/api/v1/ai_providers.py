from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from apps.api_server.db.session import get_db
from apps.api_server.schemas.ai_provider import AIProviderCreate, AIProviderUpdate, AIProviderInDB
from apps.api_server.crud import ai_provider as crud_ai_provider
import uuid

router = APIRouter()

@router.get("/", response_model=List[AIProviderInDB])
def read_providers(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    providers = crud_ai_provider.get_ai_providers(db, skip=skip, limit=limit)
    return providers

@router.post("/", response_model=AIProviderInDB)
def create_provider(provider: AIProviderCreate, db: Session = Depends(get_db)):
    return crud_ai_provider.create_ai_provider(db=db, provider=provider)

@router.put("/{provider_id}", response_model=AIProviderInDB)
def update_provider(provider_id: uuid.UUID, provider: AIProviderUpdate, db: Session = Depends(get_db)):
    db_provider = crud_ai_provider.update_ai_provider(db=db, provider_id=provider_id, provider=provider)
    if db_provider is None:
        raise HTTPException(status_code=404, detail="Provider not found")
    return db_provider

@router.delete("/{provider_id}")
def delete_provider(provider_id: uuid.UUID, db: Session = Depends(get_db)):
    success = crud_ai_provider.delete_ai_provider(db=db, provider_id=provider_id)
    if not success:
        raise HTTPException(status_code=404, detail="Provider not found")
    return {"message": "Provider deleted successfully"}
