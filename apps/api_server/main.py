from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from apps.api_server.core.config import settings

from apps.api_server.api.v1 import ai_providers, agent_assignments, tasks

app = FastAPI(
    title="Mahizan AI OS API",
    description="Enterprise-grade AI Software Engineering OS Backend",
    version="1.0.0"
)

app.include_router(ai_providers.router, prefix="/api/v1/ai-providers", tags=["AI Providers"])
app.include_router(agent_assignments.router, prefix="/api/v1/agent-assignments", tags=["Agent Assignments"])
app.include_router(tasks.router, prefix="/api/v1/tasks", tags=["Tasks"])

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {"message": "Mahizan AI OS API is running"}

@app.get("/health")
async def health_check():
    return {"status": "healthy"}
