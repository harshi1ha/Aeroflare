def predict_intensity(vegetation_index: float, humidity: float):
    """
    Placeholder ML model to predict fire intensity modifier.
    
    Args:
        vegetation_index: NDVI value (0.0 to 1.0).
        humidity: Relative humidity %.
        
    Returns:
        float: Intensity multiplier.
    """
    # Simple logic for now: Drier (low humidity) = higher intensity
    # Higher vegetation = more fuel (but if too green, less burn? Simplified: more fuel = intense)
    
    base_modifier = 1.0
    
    if humidity < 30:
        base_modifier += 0.5
    elif humidity > 70:
        base_modifier -= 0.3
        
    return base_modifier
