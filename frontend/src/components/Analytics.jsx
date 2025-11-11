import React, { useState, useEffect } from 'react';
import './Analytics.css';

// Attractive Empty State component used when data is unavailable
const EmptyState = ({ title, description, onRefresh, children }) => {
  return (
    <div className="empty-state">
      <div className="empty-icon">✨</div>
      <div className="empty-title">{title}</div>
      <div className="empty-desc">{description}</div>
      {children}
      <div className="empty-actions">
        {onRefresh && (
          <button className="action-btn primary" onClick={onRefresh}>
            🔄 Refresh Analytics
          </button>
        )}
      </div>
    </div>
  );
};

const Analytics = () => {
  const [analytics, setAnalytics] = useState({
    salesTrend: [],
    topProducts: [],
    revenueByMonth: [],
    profitAnalysis: {},
    customerInsights: {}
  });
  const [loading, setLoading] = useState(true);
  const [selectedPeriod, setSelectedPeriod] = useState('month');

  useEffect(() => {
    fetchAnalyticsData();
  }, [selectedPeriod]);

  const fetchAnalyticsData = async () => {
    try {
      setLoading(true);
      
      const [salesRes, stockRes, procurementRes] = await Promise.all([
        fetch('http://localhost:5000/api/sales'),
        fetch('http://localhost:5000/api/stock'),
        fetch('http://localhost:5000/api/procurement')
      ]);

      const sales = await salesRes.json();
      const stock = await stockRes.json();
      const procurements = await procurementRes.json();

      // Process analytics data
      const processedData = processAnalyticsData(sales, stock, procurements);
      setAnalytics(processedData);
    } catch (error) {
      console.error('Error fetching analytics data:', error);
    } finally {
      setLoading(false);
    }
  };

  const processAnalyticsData = (sales, stock, procurements) => {
    // Sales trend analysis
    const salesByMonth = {};
    sales.forEach(sale => {
      const month = new Date(sale.date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
      salesByMonth[month] = (salesByMonth[month] || 0) + sale.amountPaid;
    });

    const salesTrend = Object.entries(salesByMonth)
      .map(([month, revenue]) => ({ month, revenue }))
      .sort((a, b) => new Date(a.month) - new Date(b.month));

    // Top products analysis
    const productSales = {};
    sales.forEach(sale => {
      sale.items.forEach(item => {
        productSales[item.name] = (productSales[item.name] || 0) + item.quantity;
      });
    });

    const topProducts = Object.entries(productSales)
      .map(([name, quantity]) => ({ name, quantity }))
      .sort((a, b) => b.quantity - a.quantity)
      .slice(0, 5);

    // Revenue analysis
    const totalRevenue = sales.reduce((sum, sale) => sum + sale.amountPaid, 0);
    const totalCost = procurements.reduce((sum, proc) => sum + proc.totalCost, 0);
    const profit = totalRevenue - totalCost;
    const profitMargin = totalRevenue > 0 ? (profit / totalRevenue * 100).toFixed(2) : 0;

    // Customer insights
    const customerFrequency = {};
    sales.forEach(sale => {
      const customer = sale.customerName || 'Walk-in Customer';
      customerFrequency[customer] = (customerFrequency[customer] || 0) + 1;
    });

    const topCustomers = Object.entries(customerFrequency)
      .map(([name, visits]) => ({ name, visits }))
      .sort((a, b) => b.visits - a.visits)
      .slice(0, 5);

    return {
      salesTrend,
      topProducts,
      revenueByMonth: salesTrend,
      profitAnalysis: {
        totalRevenue,
        totalCost,
        profit,
        profitMargin
      },
      customerInsights: {
        totalCustomers: Object.keys(customerFrequency).length,
        topCustomers,
        averageOrderValue: sales.length > 0 ? (totalRevenue / sales.length).toFixed(2) : 0
      }
    };
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  if (loading) {
    return (
      <div className="analytics-container">
        <div className="analytics-header">
          <h1>Loading Analytics...</h1>
        </div>
      </div>
    );
  }

  return (
    <div className="analytics-container">
      <div className="analytics-header">
        <h1>📊 Business Analytics Dashboard</h1>
        <p>Comprehensive insights to drive your business decisions</p>
      </div>

      {/* Key Performance Indicators */}
      <div className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-icon">💰</div>
          <div className="kpi-content">
            <div className="kpi-value">{formatCurrency(analytics.profitAnalysis.totalRevenue)}</div>
            <div className="kpi-label">Total Revenue</div>
          </div>
        </div>
        
        <div className="kpi-card">
          <div className="kpi-icon">📈</div>
          <div className="kpi-content">
            <div className="kpi-value">{formatCurrency(analytics.profitAnalysis.profit)}</div>
            <div className="kpi-label">Total Profit</div>
          </div>
        </div>
        
        <div className="kpi-card">
          <div className="kpi-icon">🎯</div>
          <div className="kpi-content">
            <div className="kpi-value">{analytics.profitAnalysis.profitMargin}%</div>
            <div className="kpi-label">Profit Margin</div>
          </div>
        </div>
        
        <div className="kpi-card">
          <div className="kpi-icon">👥</div>
          <div className="kpi-content">
            <div className="kpi-value">{analytics.customerInsights.totalCustomers}</div>
            <div className="kpi-label">Total Customers</div>
          </div>
        </div>
      </div>

      {/* Analytics Charts */}
      <div className="analytics-grid">
        {/* Sales Trend Chart */}
        <div className="analytics-card chart-card">
          <h3>📈 Sales Trend</h3>
          <div className="chart-container">
            {analytics.salesTrend.length > 0 ? (
              <div className="trend-chart">
                {analytics.salesTrend.map((data, index) => (
                  <div key={index} className="trend-bar">
                    <div 
                      className="bar-fill"
                      style={{ 
                        height: `${(data.revenue / Math.max(...analytics.salesTrend.map(d => d.revenue))) * 100}%`,
                        backgroundColor: `hsl(${200 + (index * 20)}, 70%, 60%)`
                      }}
                    ></div>
                    <div className="bar-label">{data.month}</div>
                    <div className="bar-value">{formatCurrency(data.revenue)}</div>
                  </div>
                ))}
              </div>
            ) : (
              <EmptyState
                title="No Sales Data"
                description="Once sales are recorded, your trend will appear here."
                onRefresh={fetchAnalyticsData}
              >
                <div className="skeleton-bars">
                  {[...Array(6)].map((_, i) => (
                    <div key={i} className="skeleton-bar" style={{ height: `${40 + i * 10}px` }}></div>
                  ))}
                </div>
              </EmptyState>
            )}
          </div>
        </div>

        {/* Top Products */}
        <div className="analytics-card">
          <h3>🏆 Top Products</h3>
          <div className="product-list">
            {analytics.topProducts.length > 0 ? (
              analytics.topProducts.map((product, index) => (
                <div key={index} className="product-item">
                  <div className="product-rank">#{index + 1}</div>
                  <div className="product-info">
                    <div className="product-name">{product.name}</div>
                    <div className="product-quantity">{product.quantity} units sold</div>
                  </div>
                  <div className="product-badge" style={{ backgroundColor: `hsl(${120 + (index * 30)}, 70%, 60%)` }}>
                    Popular
                  </div>
                </div>
              ))
            ) : (
              <EmptyState
                title="No Product Insights"
                description="Add sales to see your top-performing products ranked here."
                onRefresh={fetchAnalyticsData}
              />
            )}
          </div>
        </div>

        {/* Top Customers */}
        <div className="analytics-card">
          <h3>⭐ Top Customers</h3>
          <div className="customer-list">
            {analytics.customerInsights.topCustomers?.length > 0 ? (
              analytics.customerInsights.topCustomers.map((customer, index) => (
                <div key={index} className="customer-item">
                  <div className="customer-avatar" style={{ backgroundColor: `hsl(${60 + (index * 40)}, 70%, 60%)` }}>
                    {customer.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="customer-info">
                    <div className="customer-name">{customer.name}</div>
                    <div className="customer-visits">{customer.visits} visits</div>
                  </div>
                  <div className="customer-badge">
                    {customer.visits > 10 ? 'VIP' : customer.visits > 5 ? 'Regular' : 'New'}
                  </div>
                </div>
              ))
            ) : (
              <EmptyState
                title="No Customer Insights"
                description="Customer leaders will show as you record sales."
                onRefresh={fetchAnalyticsData}
              />
            )}
          </div>
        </div>

        {/* Business Insights */}
        <div className="analytics-card insights-card">
          <h3>💡 Business Insights</h3>
          <div className="insights-list">
            <div className="insight-item positive">
              <div className="insight-icon">📈</div>
              <div className="insight-content">
                <div className="insight-title">Revenue Performance</div>
                <div className="insight-description">
                  Your total revenue is {formatCurrency(analytics.profitAnalysis.totalRevenue)} with a profit margin of {analytics.profitAnalysis.profitMargin}%
                </div>
              </div>
            </div>
            
            <div className="insight-item neutral">
              <div className="insight-icon">🎯</div>
              <div className="insight-content">
                <div className="insight-title">Average Order Value</div>
                <div className="insight-description">
                  Your average order value is {formatCurrency(analytics.customerInsights.averageOrderValue)}
                </div>
              </div>
            </div>
            
            <div className="insight-item warning">
              <div className="insight-icon">⚠️</div>
              <div className="insight-content">
                <div className="insight-title">Customer Retention</div>
                <div className="insight-description">
                  You have {analytics.customerInsights.totalCustomers} unique customers. Focus on retention strategies.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="analytics-actions">
        <button className="action-btn primary" onClick={fetchAnalyticsData}>
          🔄 Refresh Analytics
        </button>
        <button className="action-btn secondary">
          📊 Export Report
        </button>
        <button className="action-btn secondary">
          📧 Email Report
        </button>
      </div>
    </div>
  );
};

export default Analytics;