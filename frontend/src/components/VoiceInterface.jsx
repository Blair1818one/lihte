import React, { useState, useEffect } from 'react';
import './CreativeEnhancements.css';

const VoiceInterface = () => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [voiceCommands, setVoiceCommands] = useState([]);
  const [currentView, setCurrentView] = useState('dashboard');

  useEffect(() => {
    // Simulate voice recognition (in real app, use Web Speech API)
    const simulateVoiceRecognition = () => {
      if (isListening) {
        const commands = [
          'Show me sales analytics',
          'Navigate to stock management',
          'Display revenue for this month',
          'Show top selling products',
          'Open procurement dashboard',
          'Generate monthly report',
          'Show customer insights',
          'Navigate to analytics',
          'Go back to dashboard',
          'Show financial overview'
        ];

        const randomCommand = commands[Math.floor(Math.random() * commands.length)];
        
        setTimeout(() => {
          setTranscript(randomCommand);
          processVoiceCommand(randomCommand);
          setIsListening(false);
        }, 2000);
      }
    };

    simulateVoiceRecognition();
  }, [isListening]);

  const processVoiceCommand = (command) => {
    const newCommand = {
      id: Date.now(),
      command: command,
      timestamp: new Date().toLocaleTimeString(),
      action: getActionFromCommand(command)
    };

    setVoiceCommands(prev => [newCommand, ...prev].slice(0, 5));
    executeCommand(command);
  };

  const getActionFromCommand = (command) => {
    if (command.includes('sales') || command.includes('revenue')) return 'Sales Analytics';
    if (command.includes('stock') || command.includes('inventory')) return 'Stock Management';
    if (command.includes('analytics')) return 'Business Analytics';
    if (command.includes('procurement')) return 'Procurement';
    if (command.includes('customer')) return 'Customer Insights';
    if (command.includes('report')) return 'Report Generation';
    if (command.includes('dashboard')) return 'Dashboard';
    return 'Search';
  };

  const executeCommand = (command) => {
    // Simulate command execution
    if (command.includes('analytics') || command.includes('sales')) {
      setCurrentView('analytics');
    } else if (command.includes('stock') || command.includes('inventory')) {
      setCurrentView('stock');
    } else if (command.includes('procurement')) {
      setCurrentView('procurement');
    } else if (command.includes('dashboard')) {
      setCurrentView('dashboard');
    }
  };
  const startListening = () => {
    setIsListening(true);
    setTranscript('Listening...');
  };

  const quickCommands = [
    { name: 'Sales Overview', icon: '📊', command: 'Show sales overview' },
    { name: 'Stock Status', icon: '📦', command: 'Show current stock status' },
    { name: 'Revenue Report', icon: '💰', command: 'Generate revenue report' },
    { name: 'Customer Data', icon: '👥', command: 'Show customer analytics' },
    { name: 'Procurement', icon: '🛒', command: 'Open procurement dashboard' },
    { name: 'Analytics', icon: '📈', command: 'Show business analytics' }
  ];

  return (
    <div className="voice-interface">
      <div className="dynamic-background"></div>
      
      <div className="voice-container" style={{ position: 'relative', zIndex: 10 }}>
        <div className="holographic-card" style={{ margin: '2rem', padding: '2rem', textAlign: 'center' }}>
          <h1 style={{ color: '#fff', marginBottom: '1rem' }}>🎤 AI Voice Assistant</h1>
          <p style={{ color: '#b0b0b0', fontSize: '1.1rem' }}>
            Control your business dashboard with voice commands
          </p>
        </div>

        {/* Voice Control Panel */}
        <div className="voice-control-panel holographic-card" style={{ margin: '2rem', padding: '2rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <button 
              className={`voice-button ${isListening ? 'listening' : ''}`}
              onClick={startListening}
              style={{
                width: '120px',
                height: '120px',
                borderRadius: '50%',
                background: isListening ? 
                  'linear-gradient(45deg, #ff4757, #ff3742)' : 
                  'linear-gradient(45deg, #667eea, #764ba2)',
                border: 'none',
                color: 'white',
                fontSize: '2rem',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: isListening ? 
                  '0 0 30px rgba(255, 71, 87, 0.6)' : 
                  '0 0 20px rgba(102, 126, 234, 0.4)'
              }}
            >
              {isListening ? '🎙️' : '🎤'}
            </button>
            
            <div style={{ marginTop: '1rem' }}>
              <h3 style={{ color: '#fff' }}>
                {isListening ? 'Listening...' : 'Click to Start'}
              </h3>
              <p style={{ color: '#b0b0b0' }}>
                {transcript || 'Say a command like "Show me sales analytics"'}
              </p>
            </div>
          </div>

          {/* Quick Commands */}
          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ color: '#fff', marginBottom: '1rem' }}>Quick Voice Commands</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
              {quickCommands.map((cmd, index) => (
                <button
                  key={index}
                  className="morphing-button ripple-effect"
                  onClick={(e) => {
                    processVoiceCommand(cmd.command);
                    // Create ripple effect
                    const ripple = document.createElement('span');
                    ripple.className = 'ripple';
                    e.currentTarget.appendChild(ripple);
                    setTimeout(() => ripple.remove(), 600);
                  }}
                  style={{ textAlign: 'left', padding: '1rem' }}
                >
                  <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{cmd.icon}</div>
                  <div style={{ fontSize: '0.9rem' }}>{cmd.name}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Command History */}
          {voiceCommands.length > 0 && (
            <div>
              <h3 style={{ color: '#fff', marginBottom: '1rem' }}>Recent Commands</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {voiceCommands.map((cmd) => (
                  <div
                    key={cmd.id}
                    className="holographic-card"
                    style={{ 
                      padding: '1rem', 
                      display: 'flex', 
                      justifyContent: 'space-between', 
                      alignItems: 'center',
                      background: 'rgba(255, 255, 255, 0.05)'
                    }}
                  >
                    <div>
                      <div style={{ color: '#fff', fontSize: '0.9rem' }}>{cmd.command}</div>
                      <div style={{ color: '#b0b0b0', fontSize: '0.8rem' }}>{cmd.timestamp}</div>
                    </div>
                    <div style={{ color: '#bb86fc', fontSize: '0.9rem' }}>
                      {cmd.action}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Current View Indicator */}
        <div className="holographic-card" style={{ margin: '2rem', padding: '1.5rem', textAlign: 'center' }}>
          <h3 style={{ color: '#fff', marginBottom: '0.5rem' }}>Current View</h3>
          <div style={{ 
            fontSize: '1.2rem', 
            color: '#bb86fc',
            textTransform: 'capitalize',
            fontWeight: '600'
          }}>
            {currentView}
          </div>
        </div>

        {/* Voice Tips */}
        <div className="holographic-card" style={{ margin: '2rem', padding: '1.5rem' }}>
          <h3 style={{ color: '#fff', marginBottom: '1rem' }}>💡 Voice Command Tips</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
            <div style={{ color: '#b0b0b0' }}>
              <strong>Navigation:</strong><br/>
              "Go to analytics"<br/>
              "Show dashboard"<br/>
              "Open stock management"
            </div>
            <div style={{ color: '#b0b0b0' }}>
              <strong>Data Queries:</strong><br/>
              "Show sales for today"<br/>
              "Display monthly revenue"<br/>
              "Show top products"
            </div>
            <div style={{ color: '#b0b0b0' }}>
              <strong>Reports:</strong><br/>
              "Generate sales report"<br/>
              "Show profit analysis"<br/>
              "Export customer data"
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VoiceInterface;