import React, { useState, useEffect } from 'react';
import './Stock.css';

const Stock = () => {
  const [stocks, setStocks] = useState([]);
  const [formData, setFormData] = useState({
    produceName: '',
    currentStock: '',
    minimumStock: ''
  });
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [lowStockAlert, setLowStockAlert] = useState([]);

  // Fetch stocks
  const fetchStocks = async () => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:5000/api/stock');
      const data = await response.json();
      setStocks(data);
      
      // Check for low stock items
      const lowItems = data.filter(item => item.currentStock <= item.minimumStock);
      setLowStockAlert(lowItems);
    } catch (error) {
      console.error('Error fetching stocks:', error);
    } finally {
      setLoading(false);
    }
  };

  // Fetch low stock alerts
  const fetchLowStockAlerts = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/stock/alerts/low-stock');
      const data = await response.json();
      setLowStockAlert(data);
    } catch (error) {
      console.error('Error fetching low stock alerts:', error);
    }
  };

  useEffect(() => {
    fetchStocks();
    fetchLowStockAlerts();
  }, []);

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`http://localhost:5000/api/stock/${formData.produceName}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        fetchStocks();
        fetchLowStockAlerts();
        resetForm();
      } else {
        console.error('Error updating stock');
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  // Reset form
  const resetForm = () => {
    setFormData({
      produceName: '',
      currentStock: '',
      minimumStock: ''
    });
    setEditingId(null);
  };

  // Handle edit
  const handleEdit = (stock) => {
    setFormData({
      produceName: stock.produceName,
      currentStock: stock.currentStock,
      minimumStock: stock.minimumStock
    });
    setEditingId(stock._id);
  };

  // Handle stock adjustment
  const handleStockAdjustment = (produceName, adjustment) => {
    const stock = stocks.find(s => s.produceName === produceName);
    if (stock) {
      const newCurrentStock = Math.max(0, stock.currentStock + adjustment);
      setFormData({
        produceName: stock.produceName,
        currentStock: newCurrentStock,
        minimumStock: stock.minimumStock
      });
    }
  };

  // Get stock status
  const getStockStatus = (stock) => {
    if (stock.currentStock <= 0) return 'out-of-stock';
    if (stock.currentStock <= stock.minimumStock) return 'low-stock';
    return 'in-stock';
  };

  // Get status text
  const getStatusText = (stock) => {
    if (stock.currentStock <= 0) return 'Out of Stock';
    if (stock.currentStock <= stock.minimumStock) return 'Low Stock';
    return 'In Stock';
  };

  return (
    <div className="stock-container">
      <h2>Stock Management</h2>
      
      {/* Low Stock Alerts */}
      {lowStockAlert.length > 0 && (
        <div className="alert-section">
          <div className="alert-header">
            <h3>⚠️ Low Stock Alerts</h3>
          </div>
          <div className="alert-items">
            {lowStockAlert.map((item) => (
              <div key={item._id} className="alert-item">
                <span className="alert-produce">{item.produceName}</span>
                <span className="alert-stock">Current: {item.currentStock} tons</span>
                <span className="alert-minimum">Minimum: {item.minimumStock} tons</span>
              </div>
            ))}
          </div>
        </div>
      )}
      
      <div className="stock-form">
        <h3>{editingId ? 'Edit Stock' : 'Update Stock Levels'}</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label>Produce Name:</label>
              <input
                type="text"
                name="produceName"
                value={formData.produceName}
                onChange={handleInputChange}
                placeholder="Enter produce name"
                required
              />
            </div>
            
            <div className="form-group">
              <label>Current Stock (tons):</label>
              <input
                type="number"
                name="currentStock"
                value={formData.currentStock}
                onChange={handleInputChange}
                step="0.01"
                min="0"
                required
              />
            </div>
            
            <div className="form-group">
              <label>Minimum Stock (tons):</label>
              <input
                type="number"
                name="minimumStock"
                value={formData.minimumStock}
                onChange={handleInputChange}
                step="0.01"
                min="0"
                required
              />
            </div>
          </div>
          
          <div className="form-actions">
            <button type="submit" className="btn btn-primary">
              {editingId ? 'Update' : 'Set'} Stock Levels
            </button>
            {editingId && (
              <button type="button" className="btn btn-secondary" onClick={resetForm}>
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>
      
      <div className="stock-summary">
        <h3>Current Stock Summary</h3>
        {loading ? (
          <p>Loading...</p>
        ) : (
          <div className="stock-grid">
            {stocks.map((stock) => (
              <div key={stock._id} className={`stock-card ${getStockStatus(stock)}`}>
                <div className="stock-header">
                  <h4>{stock.produceName}</h4>
                  <span className={`status-badge ${getStockStatus(stock)}`}>
                    {getStatusText(stock)}
                  </span>
                </div>
                
                <div className="stock-details">
                  <div className="stock-item">
                    <span className="stock-label">Current Stock:</span>
                    <span className="stock-value">{stock.currentStock} tons</span>
                  </div>
                  
                  <div className="stock-item">
                    <span className="stock-label">Minimum Stock:</span>
                    <span className="stock-value">{stock.minimumStock} tons</span>
                  </div>
                  
                  <div className="stock-item">
                    <span className="stock-label">Last Updated:</span>
                    <span className="stock-value">
                      {new Date(stock.lastUpdated).toLocaleDateString()}
                    </span>
                  </div>
                </div>
                
                <div className="stock-actions">
                  <button
                    className="btn btn-edit"
                    onClick={() => handleEdit(stock)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-adjust"
                    onClick={() => handleStockAdjustment(stock.produceName, -1)}
                  >
                    -1 ton
                  </button>
                  <button
                    className="btn btn-adjust"
                    onClick={() => handleStockAdjustment(stock.produceName, 1)}
                  >
                    +1 ton
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Stock;