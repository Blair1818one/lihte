import React, { useState, useEffect } from 'react';
import './CreativeEnhancements.css';

const ARDashboard = () => {
  const [arMode, setArMode] = useState(false);
  const [selectedLayer, setSelectedLayer] = useState('sales');
  const [arObjects, setArObjects] = useState([]);
  const [cameraStream, setCameraStream] = useState(null);
  const [backendHealth, setBackendHealth] = useState({ status: 'unknown' });

  useEffect(() => {
    const fetchHealth = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/health');
        if (!res.ok) throw new Error('Health check failed');
        const data = await res.json();
        setBackendHealth(data);
      } catch (err) {
        setBackendHealth({ status: 'error', error: err.message });
      }
    };
    fetchHealth();
    const interval = setInterval(fetchHealth, 10000);
    return () => clearInterval(interval);
  }, []);

  const layers = {
    sales: { name: 'Sales Layer', icon: '💰', color: '#4CAF50' },
    stock: { name: 'Stock Layer', icon: '📦', color: '#2196F3' },
    analytics: { name: 'Analytics Layer', icon: '📊', color: '#FF9800' },
    customers: { name: 'Customer Layer', icon: '👥', color: '#9C27B0' }
  };

  useEffect(() => {
    // Simulate AR objects
    const generateARObjects = () => {
      const objects = [];
      for (let i = 0; i < 8; i++) {
        objects.push({
          id: i,
          type: ['chart', 'metric', 'alert', 'recommendation'][Math.floor(Math.random() * 4)],
          x: Math.random() * 80 + 10,
          y: Math.random() * 60 + 20,
          z: Math.random() * 5,
          data: generateRandomData(),
          animation: ['float', 'rotate', 'pulse', 'bounce'][Math.floor(Math.random() * 4)]
        });
      }
      setArObjects(objects);
    };

    generateARObjects();
  }, [selectedLayer]);

  const generateRandomData = () => {
    return {
      title: ['Revenue', 'Growth', 'Stock Level', 'Alert', 'Trend', 'Forecast'][Math.floor(Math.random() * 6)],
      value: Math.floor(Math.random() * 1000) + 100,
      change: (Math.random() * 20 - 10).toFixed(1),
      status: ['up', 'down', 'stable'][Math.floor(Math.random() * 3)]
    };
  };

  const startARMode = () => {
    setArMode(true);
    // Simulate camera access
    setTimeout(() => {
      setCameraStream('simulated-camera-feed');
    }, 1000);
  };

  const stopARMode = () => {
    setArMode(false);
    setCameraStream(null);
  };

  const getARObjectStyle = (obj) => {
    const baseStyle = {
      position: 'absolute',
      left: `${obj.x}%`,
      top: `${obj.y}%`,
      transform: `translateZ(${obj.z * 20}px)`,
      zIndex: Math.floor(obj.z * 10) + 10
    };

    const animationStyle = {
      float: { animation: 'float 3s ease-in-out infinite' },
      rotate: { animation: 'rotate 4s linear infinite' },
      pulse: { animation: 'pulse 2s ease-in-out infinite' },
      bounce: { animation: 'bounce 2s infinite' }
    };

    return { ...baseStyle, ...animationStyle[obj.animation] };
  };

  const ARMetricCard = ({ obj }) => (
    <div 
      className="ar-metric-card holographic-card"
      style={getARObjectStyle(obj)}
    >
      <div style={{ 
        background: layers[selectedLayer].color, 
        color: 'white', 
        padding: '8px 12px', 
        borderRadius: '8px',
        fontSize: '0.9rem',
        fontWeight: '600',
        boxShadow: `0 4px 20px ${layers[selectedLayer].color}40`
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span>{layers[selectedLayer].icon}</span>
          <span>{obj.data.title}</span>
        </div>
        <div style={{ fontSize: '1.2rem', marginTop: '4px' }}>
          ${obj.data.value}K
        </div>
        <div style={{ 
          fontSize: '0.8rem', 
          color: obj.data.change > 0 ? '#4CAF50' : '#f44336' 
        }}>
          {obj.data.change > 0 ? '↗' : '↘'} {Math.abs(obj.data.change)}%
        </div>
      </div>
    </div>
  );

  const ARChart = ({ obj }) => (
    <div 
      className="ar-chart holographic-card"
      style={getARObjectStyle(obj)}
    >
      <div style={{ 
        background: 'rgba(255, 255, 255, 0.1)', 
        padding: '12px',
        borderRadius: '12px',
        backdropFilter: 'blur(10px)'
      }}>
        <div style={{ color: 'white', fontSize: '0.8rem', marginBottom: '8px' }}>
          📊 {obj.data.title} Trend
        </div>
        <div style={{ display: 'flex', alignItems: 'end', gap: '4px', height: '40px' }}>
          {[40, 60, 45, 80, 65, 90, 70].map((height, i) => (
            <div
              key={i}
              style={{
                width: '6px',
                height: `${height}%`,
                background: layers[selectedLayer].color,
                borderRadius: '2px',
                animation: `barGrow 1s ease-out ${i * 0.1}s both`
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );

  const ARAlert = ({ obj }) => (
    <div 
      className="ar-alert holographic-card"
      style={getARObjectStyle(obj)}
    >
      <div style={{ 
        background: 'rgba(255, 152, 0, 0.9)', 
        color: 'white', 
        padding: '10px 14px', 
        borderRadius: '10px',
        fontSize: '0.8rem',
        fontWeight: '600',
        animation: 'pulse 2s infinite',
        boxShadow: '0 4px 20px rgba(255, 152, 0, 0.4)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span>⚠️</span>
          <span>Alert</span>
        </div>
        <div style={{ fontSize: '0.7rem', marginTop: '2px' }}>
          {obj.data.title} attention needed
        </div>
      </div>
    </div>
  );

  const ARRecommendation = ({ obj }) => (
    <div 
      className="ar-recommendation holographic-card"
      style={getARObjectStyle(obj)}
    >
      <div style={{ 
        background: 'rgba(76, 175, 80, 0.9)', 
        color: 'white', 
        padding: '10px 14px', 
        borderRadius: '10px',
        fontSize: '0.8rem',
        fontWeight: '600',
        boxShadow: '0 4px 20px rgba(76, 175, 80, 0.4)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span>💡</span>
          <span>AI Suggestion</span>
        </div>
        <div style={{ fontSize: '0.7rem', marginTop: '2px' }}>
          Consider {obj.data.title.toLowerCase()}
        </div>
      </div>
    </div>
  );

  const renderARObject = (obj) => {
    switch (obj.type) {
      case 'chart':
        return <ARChart key={obj.id} obj={obj} />;
      case 'metric':
        return <ARMetricCard key={obj.id} obj={obj} />;
      case 'alert':
        return <ARAlert key={obj.id} obj={obj} />;
      case 'recommendation':
        return <ARRecommendation key={obj.id} obj={obj} />;
      default:
        return null;
    }
  };

  return (
    <div className="ar-dashboard">
      <div className="dynamic-background"></div>
      
      <div className="ar-container" style={{ position: 'relative', zIndex: 10 }}>
        <div className="holographic-card" style={{ margin: '2rem', padding: '2rem', textAlign: 'center' }}>
          <h1 style={{ color: '#fff', marginBottom: '1rem' }}>🥽 AR Business Dashboard</h1>
          <p style={{ color: '#b0b0b0', fontSize: '1.1rem' }}>
            Experience your business data in augmented reality
          </p>
          <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'center' }}>
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '0.75rem',
              padding: '0.6rem 1rem',
              background: 'rgba(255, 255, 255, 0.08)',
              borderRadius: '12px'
            }}>
              <div style={{
                width: '12px', height: '12px', borderRadius: '50%',
                background: backendHealth.status === 'ok' ? '#4CAF50' : backendHealth.status === 'error' ? '#f44336' : '#FFC107'
              }} />
              <span style={{ color: '#fff', fontSize: '0.9rem' }}>
                Backend: {backendHealth.status === 'ok' ? 'Online' : backendHealth.status === 'error' ? 'Error' : 'Checking'}
                {backendHealth.status === 'ok' && (
                  <> | DB: {backendHealth.dbConnected ? 'Connected' : 'Mock Mode'} | Port: {backendHealth.port}</>
                )}
              </span>
            </div>
          </div>
        </div>

        {/* AR Controls */}
        <div className="ar-controls holographic-card" style={{ margin: '2rem', padding: '2rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
            <h3 style={{ color: '#fff' }}>AR Controls</h3>
            <button
              className="morphing-button"
              onClick={arMode ? stopARMode : startARMode}
              style={{
                background: arMode ? 
                  'linear-gradient(45deg, #f44336, #d32f2f)' : 
                  'linear-gradient(45deg, #4CAF50, #388E3C)'
              }}
            >
              {arMode ? '⏹️ Stop AR' : '🥽 Start AR'}
            </button>
          </div>

          {/* Layer Selection */}
          <div style={{ marginBottom: '2rem' }}>
            <h4 style={{ color: '#fff', marginBottom: '1rem' }}>Select Data Layer</h4>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem' }}>
              {Object.entries(layers).map(([key, layer]) => (
                <button
                  key={key}
                  className="morphing-button"
                  onClick={() => setSelectedLayer(key)}
                  style={{
                    background: selectedLayer === key ? 
                      layer.color : 'rgba(255, 255, 255, 0.1)',
                    border: selectedLayer === key ? 
                      `2px solid ${layer.color}` : '1px solid rgba(255, 255, 255, 0.2)'
                  }}
                >
                  <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>
                    {layer.icon}
                  </div>
                  <div style={{ fontSize: '0.9rem' }}>
                    {layer.name}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* AR Status */}
          <div className="ar-status">
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '1rem',
              padding: '1rem',
              background: 'rgba(255, 255, 255, 0.05)',
              borderRadius: '10px'
            }}>
              <div style={{
                width: '12px',
                height: '12px',
                borderRadius: '50%',
                background: arMode ? '#4CAF50' : '#f44336',
                animation: arMode ? 'pulse 2s infinite' : 'none'
              }} />
              <span style={{ color: '#fff' }}>
                {arMode ? 'AR Mode Active - Camera Feed Simulated' : 'AR Mode Offline'}
              </span>
            </div>
          </div>
        </div>

        {/* AR Viewport */}
        {arMode && (
          <div className="ar-viewport" style={{ 
            margin: '2rem', 
            height: '500px', 
            position: 'relative',
            background: 'rgba(0, 0, 0, 0.3)',
            borderRadius: '20px',
            overflow: 'hidden',
            border: '2px solid rgba(255, 255, 255, 0.2)'
          }}>
            {/* Simulated Camera Feed */}
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: `linear-gradient(45deg, 
                rgba(${selectedLayer === 'sales' ? '76, 175, 80' : 
                      selectedLayer === 'stock' ? '33, 150, 243' : 
                      selectedLayer === 'analytics' ? '255, 152, 0' : 
                      '156, 39, 176'}, 0.1), 
                rgba(0, 0, 0, 0.5))`,
              backdropFilter: 'blur(1px)'
            }}>
              <div style={{
                position: 'absolute',
                top: '1rem',
                left: '1rem',
                color: 'white',
                fontSize: '0.9rem',
                background: 'rgba(0, 0, 0, 0.5)',
                padding: '0.5rem 1rem',
                borderRadius: '20px'
              }}>
                📹 {layers[selectedLayer].name} - Live Feed
              </div>
            </div>

            {/* AR Objects */}
            {arObjects.map(renderARObject)}

            {/* AR Grid Overlay */}
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
              backgroundSize: '50px 50px',
              opacity: 0.3
            }} />
          </div>
        )}

        {/* AR Instructions */}
        <div className="ar-instructions holographic-card" style={{ margin: '2rem', padding: '2rem' }}>
          <h3 style={{ color: '#fff', marginBottom: '1rem' }}>🎮 How to Use AR Mode</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
            <div style={{ color: '#b0b0b0' }}>
              <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🥽</div>
              <strong>Step 1:</strong><br/>
              Click "Start AR" to activate augmented reality mode
            </div>
            <div style={{ color: '#b0b0b0' }}>
              <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>📱</div>
              <strong>Step 2:</strong><br/>
              Select a data layer to visualize (Sales, Stock, Analytics, etc.)
            </div>
            <div style={{ color: '#b0b0b0' }}>
              <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🎯</div>
              <strong>Step 3:</strong><br/>
              Move your device around to see data overlaid in your environment
            </div>
            <div style={{ color: '#b0b0b0' }}>
              <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>💡</div>
              <strong>Pro Tip:</strong><br/>
              Different object types represent different data: metrics, charts, alerts, AI suggestions
            </div>
          </div>
        </div>
      </div>

      {/* Additional CSS for AR animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) translateZ(0px); }
          50% { transform: translateY(-10px) translateZ(10px); }
        }
        
        @keyframes rotate {
          0% { transform: rotateY(0deg) translateZ(0px); }
          100% { transform: rotateY(360deg) translateZ(20px); }
        }
        
        @keyframes pulse {
          0%, 100% { transform: scale(1) translateZ(0px); }
          50% { transform: scale(1.05) translateZ(5px); }
        }
        
        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% { transform: translateY(0) translateZ(0px); }
          40% { transform: translateY(-10px) translateZ(10px); }
          60% { transform: translateY(-5px) translateZ(5px); }
        }
        
        @keyframes barGrow {
          from { height: 0; }
          to { height: 100%; }
        }
      `}</style>
    </div>
  );
};

export default ARDashboard;