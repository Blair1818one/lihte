import React, { useState } from 'react';
import Dashboard from './components/Dashboard';
import Procurement from './components/Procurement';
import Sales from './components/Sales';
import Stock from './components/Stock';
import Analytics from './components/Analytics';
import ParticleDashboard from './components/ParticleDashboard';
import VoiceInterface from './components/VoiceInterface';
import ARDashboard from './components/ARDashboard';
import Footer from './components/Footer';
import './App.css';

function App() {
  const [currentView, setCurrentView] = useState('dashboard')
  const [creativeMode, setCreativeMode] = useState(false);

  const renderView = () => {
    if (creativeMode) {
      switch (currentView) {
        case 'particle':
          return <ParticleDashboard />
        case 'voice':
          return <VoiceInterface />
        case 'ar':
          return <ARDashboard />
        default:
          return <ParticleDashboard />
      }
    }
    
    switch (currentView) {
      case 'sales':
        return <Sales />
      case 'stock':
        return <Stock />
      case 'procurement':
        return <Procurement />
      case 'analytics':
        return <Analytics />
      case 'dashboard':
      default:
        return <Dashboard />
    }
  };

  return (
    <div className="app">
      <nav className="navbar">
        <div className="nav-brand">
          <h2>Golden Crop Distributors</h2>
        </div>
        <ul className="nav-menu">
          {/* Creative Mode Toggle */}
          <li>
            <button 
              className={`${creativeMode ? 'creative-active' : ''}`}
              onClick={() => {
                setCreativeMode(!creativeMode);
                if (!creativeMode) {
                  setCurrentView('particle');
                } else {
                  setCurrentView('dashboard');
                }
              }}
              style={{
                background: creativeMode ? 
                  'linear-gradient(45deg, #f093fb, #f5576c)' : 
                  'rgba(255, 255, 255, 0.1)',
                border: creativeMode ? '1px solid #f093fb' : '1px solid rgba(255, 255, 255, 0.2)'
              }}
            >
              {creativeMode ? 'Creative Mode' : 'Creative Mode'}
            </button>
          </li>

          {creativeMode ? (
            <>
              <li>
                <button 
                  className={currentView === 'particle' ? 'active' : ''}
                  onClick={() => setCurrentView('particle')}
                >
                  Particle Dashboard
                </button>
              </li>
              <li>
                <button 
                  className={currentView === 'voice' ? 'active' : ''}
                  onClick={() => setCurrentView('voice')}
                >
                  Voice Control
                </button>
              </li>
              <li>
                <button 
                  className={currentView === 'ar' ? 'active' : ''}
                  onClick={() => setCurrentView('ar')}
                >
                  AR Dashboard
                </button>
              </li>
            </>
          ) : (
            <>
              <li>
                <button 
                  className={currentView === 'dashboard' ? 'active' : ''}
                  onClick={() => setCurrentView('dashboard')}
                >
                  Dashboard
                </button>
              </li>
              <li>
                <button 
                  className={currentView === 'procurement' ? 'active' : ''}
                  onClick={() => setCurrentView('procurement')}
                >
                  Procurement
                </button>
              </li>
              <li>
                <button 
                  className={currentView === 'sales' ? 'active' : ''}
                  onClick={() => setCurrentView('sales')}
                >
                  Sales
                </button>
              </li>
              <li>
                <button 
                  className={currentView === 'stock' ? 'active' : ''}
                  onClick={() => setCurrentView('stock')}
                >
                  Stock
                </button>
              </li>
              <li>
                <button 
                  className={currentView === 'analytics' ? 'active' : ''}
                  onClick={() => setCurrentView('analytics')}
                >
                  Analytics
                </button>
              </li>
            </>
          )}
        </ul>
      </nav>
      
      <main className="main-content">
        {renderView()}
      </main>
      <Footer onNavigate={(view) => setCurrentView(view)} />
    </div>
  );
}

export default App;
