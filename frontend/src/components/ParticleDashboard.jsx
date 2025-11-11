import React, { useState, useEffect, useRef } from 'react';
import './CreativeEnhancements.css';

const ParticleDashboard = () => {
  const [particles, setParticles] = useState([]);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const canvasRef = useRef(null);

  useEffect(() => {
    // Generate floating particles
    const generateParticles = () => {
      const newParticles = [];
      for (let i = 0; i < 50; i++) {
        newParticles.push({
          id: i,
          x: Math.random() * window.innerWidth,
          y: Math.random() * window.innerHeight,
          size: Math.random() * 3 + 1,
          speedX: (Math.random() - 0.5) * 0.5,
          speedY: (Math.random() - 0.5) * 0.5,
          opacity: Math.random() * 0.5 + 0.5,
          color: `hsl(${Math.random() * 360}, 70%, 60%)`
        });
      }
      setParticles(newParticles);
    };

    generateParticles();
  }, []);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const animateParticles = () => {
      setParticles(prevParticles => 
        prevParticles.map(particle => ({
          ...particle,
          x: (particle.x + particle.speedX + window.innerWidth) % window.innerWidth,
          y: (particle.y + particle.speedY + window.innerHeight) % window.innerHeight,
          opacity: 0.3 + Math.sin(Date.now() * 0.001 + particle.id) * 0.3
        }))
      );
    };

    const interval = setInterval(animateParticles, 50);
    return () => clearInterval(interval);
  }, []);

  const createRipple = (e) => {
    const button = e.currentTarget;
    const ripple = document.createElement('span');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple');

    button.appendChild(ripple);

    setTimeout(() => {
      ripple.remove();
    }, 600);
  };

  return (
    <div className="particle-dashboard">
      {/* Dynamic Background */}
      <div className="dynamic-background"></div>
      
      {/* Particle System */}
      <div className="particle-container">
        {particles.map(particle => (
          <div
            key={particle.id}
            className="particle"
            style={{
              left: particle.x + 'px',
              top: particle.y + 'px',
              width: particle.size + 'px',
              height: particle.size + 'px',
              backgroundColor: particle.color,
              opacity: particle.opacity,
              transform: `scale(${1 + Math.sin(Date.now() * 0.002 + particle.id) * 0.2})`
            }}
          />
        ))}
      </div>

      {/* Interactive Dashboard Content */}
      <div className="dashboard-content" style={{ position: 'relative', zIndex: 10 }}>
        <div className="holographic-card" style={{ margin: '2rem', padding: '2rem' }}>
          <h1 className="counter-number">Welcome to the Future</h1>
          <p style={{ color: '#b0b0b0', fontSize: '1.2rem', marginTop: '1rem' }}>
            Experience business analytics like never before
          </p>
        </div>

        <div className="analytics-grid" style={{ padding: '2rem' }}>
          <div className="tilt-card holographic-card">
            <h3 style={{ color: '#fff', marginBottom: '1rem' }}>🚀 Real-time Insights</h3>
            <p style={{ color: '#b0b0b0' }}>
              Watch your data come alive with interactive visualizations
            </p>
            <button 
              className="morphing-button ripple-effect"
              onClick={createRipple}
              style={{ marginTop: '1rem' }}
            >
              Explore Data
            </button>
          </div>

          <div className="tilt-card holographic-card neon-glow">
            <h3 style={{ color: '#fff', marginBottom: '1rem' }}>✨ AI-Powered Analytics</h3>
            <p style={{ color: '#b0b0b0' }}>
              Get intelligent recommendations based on your business patterns
            </p>
            <button 
              className="morphing-button chameleon-gradient ripple-effect"
              onClick={createRipple}
              style={{ marginTop: '1rem' }}
            >
              Get Insights
            </button>
          </div>

          <div className="tilt-card holographic-card">
            <h3 style={{ color: '#fff', marginBottom: '1rem' }}>🎯 Predictive Forecasting</h3>
            <p style={{ color: '#b0b0b0' }}>
              See into the future with advanced predictive algorithms
            </p>
            <button 
              className="morphing-button ripple-effect"
              onClick={createRipple}
              style={{ marginTop: '1rem' }}
            >
              View Forecast
            </button>
          </div>

          <div className="tilt-card holographic-card">
            <h3 style={{ color: '#fff', marginBottom: '1rem' }}>📊 Interactive Reports</h3>
            <p style={{ color: '#b0b0b0' }}>
              Create stunning reports with drag-and-drop simplicity
            </p>
            <button 
              className="morphing-button ripple-effect"
              onClick={createRipple}
              style={{ marginTop: '1rem' }}
            >
              Create Report
            </button>
          </div>
        </div>

        {/* Floating Action Button System */}
        <div className="fab-container">
          <div className="fab-options">
            <button className="fab-option chameleon-gradient" title="Quick Add">+</button>
            <button className="fab-option" style={{ background: '#03dac6' }} title="Analytics">📊</button>
            <button className="fab-option" style={{ background: '#bb86fc' }} title="Settings">⚙️</button>
          </div>
          <button className="fab-main" onClick={(e) => {
            e.currentTarget.parentElement.classList.toggle('active');
          }}>
            ⚡
          </button>
        </div>

        {/* Enhanced Stats with Animation */}
        <div className="business-stats" style={{ margin: '2rem 0' }}>
          <div className="holographic-card" style={{ textAlign: 'center', padding: '2rem' }}>
            <div className="counter-number">$2.4M</div>
            <div style={{ color: '#b0b0b0', marginTop: '0.5rem' }}>Total Revenue</div>
          </div>
          <div className="holographic-card" style={{ textAlign: 'center', padding: '2rem' }}>
            <div className="counter-number">1,247</div>
            <div style={{ color: '#b0b0b0', marginTop: '0.5rem' }}>Active Customers</div>
          </div>
          <div className="holographic-card" style={{ textAlign: 'center', padding: '2rem' }}>
            <div className="counter-number">89%</div>
            <div style={{ color: '#b0b0b0', marginTop: '0.5rem' }}>Growth Rate</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ParticleDashboard;