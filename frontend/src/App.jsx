import React, { useEffect, useRef, useState } from 'react';
import { Viewer, Cartesian3, Color, GeoJsonDataSource, Ion } from 'cesium';
import "cesium/Build/Cesium/Widgets/widgets.css";
import { fetchFires, simulateStep, refreshData } from './services/api';
import Sidebar from './components/Sidebar';

// Ensure Cesium Assets are found (Vite usually handles this but sometimes explicit config helps)
// Ion.defaultAccessToken = 'YOUR_TOKEN'; // We rely on default token for now which is fine for dev

function App() {
    const cesiumContainer = useRef(null);
    const viewerRef = useRef(null);
    const [fires, setFires] = useState([]);

    // Independent function to load/reload fire entities
    const renderFires = (fireList) => {
        if (!viewerRef.current) return;
        const viewer = viewerRef.current;

        // Remove old entities (keep DataSources like Borders intact)
        viewer.entities.removeAll();

        fireList.forEach(fire => {
            // 1. Render Fire Point
            viewer.entities.add({
                position: Cartesian3.fromDegrees(fire.longitude, fire.latitude),
                point: {
                    pixelSize: 12,
                    color: Color.RED,
                    outlineColor: Color.WHITE,
                    outlineWidth: 2
                },
                description: `
                    <h3>Fire Detected</h3>
                    <p>Intensity: ${fire.intensity.toFixed(1)}K</p>
                    <p>Wind: ${fire.wind_speed?.toFixed(1) || 0} km/h</p>
                `
            });

            // 2. Render Wind Vector
            // Only draw if we have valid wind data
            if (fire.wind_speed && fire.wind_speed > 0) {
                const vectorScale = 0.05; // Increased scale for visibility
                const vectorLen = fire.wind_speed * vectorScale;

                // Wind blows TOWARDS this direction
                const rad = (fire.wind_deg * Math.PI) / 180;
                // Calc endpoint
                const endLat = fire.latitude + (vectorLen * Math.cos(rad));
                const endLon = fire.longitude + (vectorLen * Math.sin(rad));

                viewer.entities.add({
                    polyline: {
                        positions: Cartesian3.fromDegreesArrayHeights([
                            fire.longitude, fire.latitude, 0,
                            endLon, endLat, 5000
                        ]),
                        width: 2,
                        material: Color.WHITE.withAlpha(0.9),
                        clampToGround: false
                    }
                });
            }
        });
    };

    const loadFires = async () => {
        const fetchedFires = await fetchFires();
        setFires(fetchedFires);
        renderFires(fetchedFires);
    };

    useEffect(() => {
        if (cesiumContainer.current && !viewerRef.current) {

            // Initialize Viewer with minimal UI
            const viewer = new Viewer(cesiumContainer.current, {
                terrainProvider: undefined,
                animation: false,
                timeline: false,
                baseLayerPicker: false,
                geocoder: false,
                homeButton: false,
                sceneModePicker: false,
                navigationHelpButton: false,
                // Use default Imagery (Bing Maps) - It is reliable.
            });
            viewerRef.current = viewer;

            // Load Borders Overlay
            // Load Borders Overlay from local file (avoids CORS)
            const bordersUrl = "/borders.geojson";

            GeoJsonDataSource.load(bordersUrl, {
                stroke: Color.fromCssColorString('#a3e635'), // Neon Green
                fill: Color.TRANSPARENT,
                strokeWidth: 2,
                clampToGround: false // CRITICAL: Prevents RangeError
            }).then((dataSource) => {
                viewer.dataSources.add(dataSource);
                console.log("Borders loaded successfully");
            }).catch((error) => {
                console.error("Failed to load borders:", error);
            });

            // Initial Data Load
            loadFires();

            // Cleanup on unmount
            return () => {
                if (viewer && !viewer.isDestroyed()) {
                    viewer.destroy();
                    viewerRef.current = null;
                }
            };
        }
    }, []);

    const handleSimulate = async () => {
        await simulateStep();
        await loadFires();
    };

    const handleRefresh = async () => {
        await refreshData();
        await loadFires();
    };

    const handleFireClick = (fire) => {
        if (viewerRef.current) {
            viewerRef.current.camera.flyTo({
                destination: Cartesian3.fromDegrees(fire.longitude, fire.latitude, 50000)
            });
        }
    };

    return (
        <div style={{ width: "100vw", height: "100vh", display: 'flex', overflow: 'hidden' }}>
            <Sidebar fires={fires} onSimulate={handleSimulate} onFireClick={handleFireClick} onRefresh={handleRefresh} />
            <div ref={cesiumContainer} style={{ flex: 1, position: 'relative' }} />
        </div>
    );
}

export default App;
