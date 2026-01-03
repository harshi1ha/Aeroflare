import asyncio
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from models import Fire
from engine.physics import calculate_spread_vector
from engine.ml import predict_intensity
from services.weather_service import get_real_weather
import random

async def run_simulation_step(db: AsyncSession):
    """
    Advances the simulation by one time step for all active fires.
    """
    result = await db.execute(select(Fire))
    fires = result.scalars().all()
    
    for fire in fires:
        # 1. Fetch REAL environmental variables (using NOAA GFS Logic)
        weather = await get_real_weather(fire.latitude, fire.longitude)
        wind_speed = weather["wind_speed"]
        wind_deg = weather["wind_deg"]
        humidity = weather["humidity"]
        
        # 2. Physics Layer: Calculate spread
        d_lat, d_lon = calculate_spread_vector(wind_speed, wind_deg, slope=0.0)
        
        # 3. ML Layer: Adjust intensity
        intensity_mod = predict_intensity(vegetation_index=0.5, humidity=humidity)
        
        # 4. Update State
        fire.latitude += d_lat
        fire.longitude += d_lon
        fire.intensity *= intensity_mod
        
        # Persist environment for frontend
        fire.wind_speed = wind_speed
        fire.wind_deg = wind_deg
        fire.humidity = humidity
        
        # Keep intensity within reasonable bounds
        fire.intensity = max(200.0, min(fire.intensity, 1000.0))
        
    await db.commit()
    return len(fires)
