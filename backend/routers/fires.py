from fastapi import APIRouter, Depends, HTTPException
from auth import get_api_key
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from typing import List
from pydantic import BaseModel
import datetime

from database import get_db
from models import Fire

router = APIRouter(
    prefix="/fires",
    tags=["fires"],
)

class FireResponse(BaseModel):
    id: int
    latitude: float
    longitude: float
    intensity: float
    confidence: float
    detected_at: datetime.datetime
    source: str
    
    # Environment fields (optional as they might be 0 initially)
    wind_speed: float | None = 0.0
    wind_deg: float | None = 0.0
    humidity: float | None = 0.0

    class Config:
        from_attributes = True

@router.get("/", response_model=List[FireResponse])
async def get_fires(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Fire))
    fires = result.scalars().all()
    return fires

@router.post("/refresh")
async def trigger_ingestion(db: AsyncSession = Depends(get_db), api_key: str = Depends(get_api_key)):
    from services.ingestion import ingest_fire_data
    await ingest_fire_data(db)
    return {"message": "Ingestion triggered successfully"}

@router.post("/simulate")
async def simulate_step(db: AsyncSession = Depends(get_db), api_key: str = Depends(get_api_key)):
    from engine.core import run_simulation_step
    count = await run_simulation_step(db)
    return {"message": f"Simulation step advanced for {count} fires"}
