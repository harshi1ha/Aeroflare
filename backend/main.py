from fastapi import FastAPI
from contextlib import asynccontextmanager

from database import init_db, get_db, AsyncSessionLocal
from routers import fires
from services.ingestion import ingest_fire_data

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    await init_db()
    
    # Seed initial data if empty (simplified check)
    async with AsyncSessionLocal() as db:
        await ingest_fire_data(db)
        
    yield
    # Shutdown

from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="AeroFlare API", version="1.0", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(fires.router)

@app.get("/")
def read_root():
    return {"message": "Welcome to AeroFlare API"}

@app.get("/health")
def health_check():
    return {"status": "healthy"}
