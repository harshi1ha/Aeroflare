from fastapi import Header, HTTPException, status
import os

API_KEY = os.getenv("AEROFLARE_API_KEY", "secret-key-12345")

async def get_api_key(x_api_key: str = Header(..., description="API Key for authentication")):
    if x_api_key != API_KEY:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid API Key",
        )
    return x_api_key
