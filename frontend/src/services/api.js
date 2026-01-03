const API_URL = "http://localhost:8000";

export const fetchFires = async () => {
    try {
        const response = await fetch(`${API_URL}/fires`);
        if (!response.ok) {
            throw new Error(`API error: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error("Failed to fetch fires:", error);
        return [];
    }
};

export const simulateStep = async () => {
    try {
        const response = await fetch(`${API_URL}/fires/simulate`, {
            method: "POST",
            headers: {
                "X-API-Key": "secret-key-12345"
            }
        });
        if (response.status === 401) {
            console.error("Unauthorized: Invalid API Key");
            return null;
        }
        return await response.json();
    } catch (error) {
        console.error("Simulation failed:", error);
    }
};

export const refreshData = async () => {
    try {
        const response = await fetch(`${API_URL}/fires/refresh`, {
            method: "POST",
            headers: {
                "X-API-Key": "secret-key-12345"
            }
        });
        return await response.json();
    } catch (error) {
        console.error("Refresh failed:", error);
    }
};
