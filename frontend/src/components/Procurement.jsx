import React, { useState, useEffect } from 'react';
import './Procurement.css';

const Procurement = () => {
  const [procurements, setProcurements] = useState([]);
  const [formData, setFormData] = useState({
    produceName: '',
    produceType: '',
    date: new Date().toISOString().split('T')[0],
    tonnage: '',
    cost: '',
    dealerName: '',
    branch: '',
    contact: '',
    sellingPrice: '',
    dealerType: 'individual'
  });
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);

  // Helpers to safely render data that may be missing in mock API
  const formatNumber = (value) => {
    const num = Number(value);
    return Number.isFinite(num) ? num.toLocaleString() : '-';
  };

  const formatDate = (value) => {
    const d = new Date(value);
    return isNaN(d) ? '-' : d.toLocaleDateString();
  };

  const safeText = (value) => (value ?? '-');

  // Fetch procurements
  const fetchProcurements = async () => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:5000/api/procurement');
      const data = await response.json();
      setProcurements(data);
    } catch (error) {
      console.error('Error fetching procurements:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProcurements();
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
      const url = editingId 
        ? `http://localhost:5000/api/procurement/${editingId}`
        : 'http://localhost:5000/api/procurement';
      
      const method = editingId ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        fetchProcurements();
        resetForm();
      } else {
        console.error('Error saving procurement');
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  // Reset form
  const resetForm = () => {
    setFormData({
      produceName: '',
      produceType: '',
      date: new Date().toISOString().split('T')[0],
      tonnage: '',
      cost: '',
      dealerName: '',
      branch: '',
      contact: '',
      sellingPrice: '',
      dealerType: 'individual'
    });
    setEditingId(null);
  };

  // Handle edit
  const handleEdit = (procurement) => {
    // Map API fields (including mock data) into form fields safely
    setFormData({
      produceName: procurement.produceName ?? '',
      produceType: procurement.produceType ?? '',
      date: procurement.date
        ? new Date(procurement.date).toISOString().split('T')[0]
        : new Date().toISOString().split('T')[0],
      tonnage: procurement.tonnage ?? '',
      cost: procurement.cost ?? '',
      dealerName: procurement.dealerName ?? procurement.supplierName ?? '',
      branch: procurement.branch ?? '',
      contact: procurement.contact ?? '',
      // In mock data, selling price may be provided as pricePerTonne
      sellingPrice: procurement.sellingPrice ?? procurement.pricePerTonne ?? '',
      dealerType: procurement.dealerType ?? 'individual',
    });
    setEditingId(procurement._id ?? null);
  };

  // Handle delete
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this procurement?')) {
      try {
        const response = await fetch(`http://localhost:5000/api/procurement/${id}`, {
          method: 'DELETE',
        });
        if (response.ok) {
          fetchProcurements();
        }
      } catch (error) {
        console.error('Error deleting procurement:', error);
      }
    }
  };

  return (
    <div className="procurement-container">
      <h2>Procurement Management</h2>
      
      <div className="procurement-form">
        <h3>{editingId ? 'Edit Procurement' : 'Add New Procurement'}</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label>Produce Name:</label>
              <input
                type="text"
                name="produceName"
                value={formData.produceName}
                onChange={handleInputChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label>Produce Type:</label>
              <select
                name="produceType"
                value={formData.produceType}
                onChange={handleInputChange}
                required
              >
                <option value="">Select Type</option>
                <option value="fruits">Fruits</option>
                <option value="vegetables">Vegetables</option>
                <option value="grains">Grains</option>
                <option value="other">Other</option>
              </select>
            </div>
            
            <div className="form-group">
              <label>Date:</label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleInputChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label>Tonnage:</label>
              <input
                type="number"
                name="tonnage"
                value={formData.tonnage}
                onChange={handleInputChange}
                step="0.01"
                min="0"
                required
              />
            </div>
            
            <div className="form-group">
              <label>Cost (KES):</label>
              <input
                type="number"
                name="cost"
                value={formData.cost}
                onChange={handleInputChange}
                step="0.01"
                min="0"
                required
              />
            </div>
            
            <div className="form-group">
              <label>Selling Price (KES):</label>
              <input
                type="number"
                name="sellingPrice"
                value={formData.sellingPrice}
                onChange={handleInputChange}
                step="0.01"
                min="0"
                required
              />
            </div>
            
            <div className="form-group">
              <label>Dealer Name:</label>
              <input
                type="text"
                name="dealerName"
                value={formData.dealerName}
                onChange={handleInputChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label>Branch:</label>
              <input
                type="text"
                name="branch"
                value={formData.branch}
                onChange={handleInputChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label>Contact:</label>
              <input
                type="text"
                name="contact"
                value={formData.contact}
                onChange={handleInputChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label>Dealer Type:</label>
              <select
                name="dealerType"
                value={formData.dealerType}
                onChange={handleInputChange}
                required
              >
                <option value="individual">Individual</option>
                <option value="company">Company</option>
              </select>
            </div>
          </div>
          
          <div className="form-actions">
            <button type="submit" className="btn btn-primary">
              {editingId ? 'Update' : 'Save'} Procurement
            </button>
            {editingId && (
              <button type="button" className="btn btn-secondary" onClick={resetForm}>
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>
      
      <div className="procurement-list">
        <h3>Procurement Records</h3>
        {loading ? (
          <p>Loading...</p>
        ) : (
          <div className="table-container">
            <table className="procurement-table">
              <thead>
                <tr>
                  <th>Produce</th>
                  <th>Type</th>
                  <th>Date</th>
                  <th>Tonnage</th>
                  <th>Cost (KES)</th>
                  <th>Selling Price (KES)</th>
                  <th>Dealer</th>
                  <th>Branch</th>
                  <th>Contact</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {procurements.map((procurement) => (
                  <tr key={procurement._id}>
                    <td>{safeText(procurement.produceName)}</td>
                    <td>{safeText(procurement.produceType)}</td>
                    <td>{formatDate(procurement.date)}</td>
                    <td>{safeText(procurement.tonnage)}</td>
                    <td>{formatNumber(procurement.cost)}</td>
                    <td>{formatNumber(procurement.sellingPrice ?? procurement.pricePerTonne)}</td>
                    <td>{safeText(procurement.dealerName ?? procurement.supplierName)}</td>
                    <td>{safeText(procurement.branch)}</td>
                    <td>{safeText(procurement.contact)}</td>
                    <td>
                      <button
                        className="btn btn-edit"
                        onClick={() => handleEdit(procurement)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-delete"
                        onClick={() => handleDelete(procurement._id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Procurement;