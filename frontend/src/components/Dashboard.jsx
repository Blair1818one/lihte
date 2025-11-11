import React, { useState, useEffect } from 'react';
import './Dashboard.css';

const Dashboard = ({ onNavigate }) => {
  const [stats, setStats] = useState({
    totalProcurements: 0,
    totalSales: 0,
    totalRevenue: 0,
    lowStockItems: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      
      // Fetch all data in parallel
      const [procurementsRes, salesRes, stockRes] = await Promise.all([
        fetch('http://localhost:5000/api/procurement'),
        fetch('http://localhost:5000/api/sales'),
        fetch('http://localhost:5000/api/stock/alerts/low-stock')
      ]);

      const procurements = await procurementsRes.json();
      const sales = await salesRes.json();
      const lowStockItems = await stockRes.json();

      // Calculate total revenue
      const totalRevenue = sales.reduce((sum, sale) => sum + sale.amountPaid, 0);

      setStats({
        totalProcurements: procurements.length,
        totalSales: sales.length,
        totalRevenue: totalRevenue,
        lowStockItems: lowStockItems.length
      });
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  if (loading) {
    return (
      <div className="dashboard">
        <div className="dashboard-header">
          <h1>Loading Dashboard...</h1>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Golden Crop Distributors</h1>
        <p>Advanced Produce Management System - Your Complete Business Solution</p>
      </div>

      {/* Business Statistics */}
      <div className="business-stats">
        <div className="stat-card">
          <div className="stat-number">{stats.totalProcurements}</div>
          <div className="stat-label">Total Procurements</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{stats.totalSales}</div>
          <div className="stat-label">Total Sales</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{formatCurrency(stats.totalRevenue)}</div>
          <div className="stat-label">Total Revenue</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{stats.lowStockItems}</div>
          <div className="stat-label">Low Stock Alerts</div>
        </div>
      </div>
      
      {/* Quick Actions */}
      <div className="quick-actions">
        <h3>Quick Actions</h3>
        <div className="action-buttons">
          <button className="action-btn" onClick={() => onNavigate('procurement')}>
            📦 Add New Procurement
          </button>
          <button className="action-btn" onClick={() => onNavigate('sales')}>
            💰 Record Sale
          </button>
          <button className="action-btn" onClick={() => onNavigate('stock')}>
            📊 Check Stock Levels
          </button>
          <button className="action-btn" onClick={fetchDashboardData}>
            🔄 Refresh Data
          </button>
        </div>
      </div>
      
      {/* Main Feature Cards */}
      <div className="dashboard-grid">
        <div className="dashboard-card">
          <div className="card-icon">🚛</div>
          <h3>Procurement Hub</h3>
          <p>Streamline your procurement process, track supplier performance, and optimize costs with our advanced procurement management system.</p>
          <button className="card-button" onClick={() => onNavigate('procurement')}>
            Manage Procurement
          </button>
        </div>
        
        <div className="dashboard-card">
          <div className="card-icon">💎</div>
          <h3>Sales Command Center</h3>
          <p>Maximize revenue with intelligent sales tracking, customer management, and real-time performance analytics for your business growth.</p>
          <button className="card-button" onClick={() => onNavigate('sales')}>
            Boost Sales
          </button>
        </div>
        
        <div className="dashboard-card">
          <div className="card-icon">📈</div>
          <h3>Smart Inventory</h3>
          <p>Never run out of stock with AI-powered inventory management, automated alerts, and predictive restocking recommendations.</p>
          <button className="card-button" onClick={() => onNavigate('stock')}>
            Optimize Inventory
          </button>
        </div>
        
        <div className="dashboard-card">
          <div className="card-icon">🎯</div>
          <h3>Business Intelligence</h3>
          <p>Make data-driven decisions with comprehensive analytics, trend analysis, and performance insights for your produce business.</p>
          <button className="card-button" onClick={() => onNavigate('analytics')}>
            View Analytics
          </button>
        </div>
        
        <div className="dashboard-card">
          <div className="card-icon">🤝</div>
          <h3>Credit Management</h3>
          <p>Manage credit sales effectively with automated payment tracking, customer credit scoring, and risk assessment tools.</p>
          <button className="card-button" onClick={() => onNavigate('credit')}>
            Handle Credits
          </button>
        </div>
        
        <div className="dashboard-card">
          <div className="card-icon">⚡</div>
          <h3>Quick Operations</h3>
          <p>Access frequently used features instantly with our streamlined interface designed for maximum productivity and efficiency.</p>
          <button className="card-button" onClick={() => onNavigate('quick')}>
            Quick Access
          </button>
        </div>
      </div>

      {/* Business Tips */}
      <div className="quick-actions">
        <h3>💡 Business Tips</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem' }}>
          <div className="stat-card">
            <h4>📊 Monitor Trends</h4>
            <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.9rem' }}>
              Track seasonal patterns to optimize procurement and pricing strategies.
            </p>
          </div>
          <div className="stat-card">
            <h4>🎯 Focus on Quality</h4>
            <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.9rem' }}>
              Maintain high quality standards to build customer loyalty and premium pricing.
            </p>
          </div>
          <div className="stat-card">
            <h4>⚡ Quick Response</h4>
            <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.9rem' }}>
              Respond quickly to market changes to maximize profit opportunities.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;