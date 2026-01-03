import React from 'react';

const Sidebar = ({ fires, onSimulate, onFireClick, onRefresh }) => {
    return (
        <div style={{
            width: '300px',
            height: '100%',
            backgroundColor: '#1a1a1a',
            color: '#ecf0f1',
            display: 'flex',
            flexDirection: 'column',
            borderRight: '1px solid #34495e',
            fontFamily: 'sans-serif'
        }}>
            <div style={{ padding: '20px', borderBottom: '1px solid #34495e' }}>
                <h2 style={{ margin: '0 0 10px 0', color: '#e74c3c' }}>AeroFlare</h2>
                <p style={{ margin: 0, fontSize: '0.9em', color: '#bdc3c7' }}>
                    Active Fires: {fires.length}
                </p>
            </div>

            <div style={{ padding: '0 20px 20px 20px' }}>
                <button
                    onClick={onRefresh}
                    style={{
                        width: '100%',
                        padding: '12px',
                        backgroundColor: '#3498db',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontSize: '1em',
                        fontWeight: 'bold',
                        marginBottom: '10px',
                        transition: 'background 0.2s'
                    }}
                >
                    Load Test Fires
                </button>
                <button
                    onClick={onSimulate}
                    style={{
                        width: '100%',
                        padding: '12px',
                        backgroundColor: '#e74c3c',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontSize: '1em',
                        fontWeight: 'bold',
                        transition: 'background 0.2s'
                    }}
                    onMouseOver={(e) => e.target.style.backgroundColor = '#c0392b'}
                    onMouseOut={(e) => e.target.style.backgroundColor = '#e74c3c'}
                >
                    Run Simulation Step
                </button>
            </div>

            <div style={{ flex: 1, overflowY: 'auto', padding: '0 20px 20px 20px' }}>
                <h3 style={{ fontSize: '1em', color: '#95a5a6' }}>Detected Hotspots</h3>
                {fires.length === 0 ? (
                    <p style={{ color: '#7f8c8d', fontStyle: 'italic' }}>No active fires detected.</p>
                ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        {fires.map((fire) => (
                            <div
                                key={fire.id}
                                onClick={() => onFireClick(fire)}
                                style={{
                                    backgroundColor: '#2c3e50',
                                    padding: '10px',
                                    borderRadius: '4px',
                                    cursor: 'pointer',
                                    borderLeft: `4px solid ${fire.intensity > 400 ? '#e74c3c' : '#f39c12'}`
                                }}
                            >
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                                    <span style={{ fontWeight: 'bold' }}>ID: {fire.id}</span>
                                    <span style={{ fontSize: '0.9em', color: '#bdc3c7' }}>{fire.source}</span>
                                </div>
                                <div style={{ fontSize: '0.9em' }}>
                                    Intensity: <span style={{ color: '#ecf0f1' }}>{fire.intensity.toFixed(0)}K</span>
                                </div>
                                <div style={{ fontSize: '0.9em' }}>
                                    Confidence: <span style={{ color: '#ecf0f1' }}>{fire.confidence.toFixed(0)}%</span>
                                </div>
                                <div style={{ fontSize: '0.8em', color: '#3498db', marginTop: '5px' }}>
                                    Wind: {fire.wind_speed ? fire.wind_speed.toFixed(1) : 0} km/h
                                </div>
                                <div style={{ fontSize: '0.8em', color: '#1abc9c' }}>
                                    Humidity: {fire.humidity ? fire.humidity.toFixed(0) : 0}%
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Sidebar;
