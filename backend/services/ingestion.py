import random
import datetime
from sqlalchemy.ext.asyncio import AsyncSession
from models import Fire

async def ingest_fire_data(db: AsyncSession):
    """
    Simulates fetching fire data from external sources (NASA/ISRO).
    Generates random fire hotspots within a rough bounding box of India.
    """
    # India bounding box (approx)
    lat_min, lat_max = 8.0, 37.0
    lon_min, lon_max = 68.0, 97.0

    # 1. Clear existing data to prevent clutter
    try:
        from sqlalchemy import text
        await db.execute(text("DELETE FROM fires"))
        print("🗑️ Cleared old fire data.")
    except Exception as e:
        print(f"⚠️ Could not clear table: {e}")

    num_fires = random.randint(30, 40)
    
    new_fires = []
    for _ in range(num_fires):
        lat = random.uniform(lat_min, lat_max)
        lon = random.uniform(lon_min, lon_max)
        intensity = random.uniform(300.0, 500.0) # Kelvin approx
        confidence = random.uniform(50.0, 100.0)
        
        fire = Fire(
            latitude=lat,
            longitude=lon,
            intensity=intensity,
            confidence=confidence,
            detected_at=datetime.datetime.utcnow(),
            source="SIMULATION",
            # Explicitly init environment fields
            wind_speed=0.0,
            wind_deg=0.0,
            humidity=0.0
        )
        new_fires.append(fire)

    db.add_all(new_fires)
    await db.commit()
    print(f"✅ Aggregated {num_fires} simulated fires.")
