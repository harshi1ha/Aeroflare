import math

def calculate_spread_vector(wind_speed: float, wind_deg: float, slope: float = 0.0):
    """
    Calculates the spread displacement vector (dx, dy) based on physics.
    
    Args:
        wind_speed: Speed of wind in km/h.
        wind_deg: Direction of wind in degrees (0 = North, 90 = East).
        slope: Terrain slope (not used effectively in this skeleton yet).
        
    Returns:
        tuple: (d_lat, d_lon) representing shift in coordinates.
    """
    # Convert wind direction to radians (mathematical angle 0 at East, counter-clockwise)
    # Meteorological wind: 0 deg is blowing FROM North. 
    # To simplify: Let's assume wind blows TOWARDS the given degree.
    
    rad = math.radians(wind_deg)
    
    # Base spread factor (simulation constant)
    spread_factor = 0.0001 * (1 + wind_speed / 10.0)
    
    d_lat = spread_factor * math.cos(rad)
    d_lon = spread_factor * math.sin(rad)
    
    return d_lat, d_lon
