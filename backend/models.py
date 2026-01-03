from sqlalchemy import Column, Integer, Float, DateTime, String
from database import Base
import datetime

class Fire(Base):
    __tablename__ = "fires"

    id = Column(Integer, primary_key=True, index=True)
    latitude = Column(Float, nullable=False)
    longitude = Column(Float, nullable=False)
    intensity = Column(Float, default=0.0) # Brightness / FRP
    confidence = Column(Float, default=0.0)
    detected_at = Column(DateTime, default=datetime.datetime.utcnow)
    source = Column(String, default="SIMULATION") # NASA, ISRO, SIMULATION
    
    # Environmental Factors (persisted for visualization)
    wind_speed = Column(Float, default=0.0) # km/h
    wind_deg = Column(Float, default=0.0)   # degrees (0-360)
    humidity = Column(Float, default=0.0)   # %
