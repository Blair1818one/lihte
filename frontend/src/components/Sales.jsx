import React, { useState, useEffect } from 'react';
import './Sales.css';

const Sales = () => {
  const [sales, setSales] = useState([]);
  const [formData, setFormData] = useState({
    produceName: '',
    tonnage: '',
    amountPaid: '',
    buyerName: '',
    salesAgentName: '',
    date: new Date().toISOString().split('T')[0],
    time: new Date().toTimeString().slice(0, 5),
    buyerContact: '',
    saleType: 'cash'
  });
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);

  // Fetch sales
  const fetchSales = async () => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:5000/api/sales');
      const data = await response.json();
      setSales(data);
    } catch (error) {
      console.error('Error fetching sales:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSales();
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
        ? `http://localhost:5000/api/sales/${editingId}`
        : 'http://localhost:5000/api/sales';
      
      const method = editingId ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        fetchSales();
        resetForm();
      } else {
        const errorData = await response.json();
        alert(`Error: ${errorData.message}`);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error saving sale');
    }
  };

  // Reset form
  const resetForm = () => {
    setFormData({
      produceName: '',
      tonnage: '',
      amountPaid: '',
      buyerName: '',
      salesAgentName: '',
      date: new Date().toISOString().split('T')[0],
      time: new Date().toTimeString().slice(0, 5),
      buyerContact: '',
      saleType: 'cash'
    });
    setEditingId(null);
  };

  // Handle edit
  const handleEdit = (sale) => {
    setFormData(sale);
    setEditingId(sale._id);
  };

  // Handle delete
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this sale?')) {
      try {
        const response = await fetch(`http://localhost:5000/api/sales/${id}`, {
          method: 'DELETE',
        });
        if (response.ok) {
          fetchSales();
        }
      } catch (error) {
        console.error('Error deleting sale:', error);
      }
    }
  };

  // Generate receipt
  const generateReceipt = (sale) => {
    const receiptContent = `
      GOLDEN CROP DISTRIBUTORS LTD.
      ------------------------
      RECEIPT #: ${sale.receiptNumber}
      Date: ${new Date(sale.date).toLocaleDateString()}
      Time: ${sale.time}
      
      Produce: ${sale.produceName}
      Tonnage: ${sale.tonnage}
      Amount Paid: KES ${sale.amountPaid.toLocaleString()}
      Buyer: ${sale.buyerName}
      Contact: ${sale.buyerContact}
      Sale Type: ${sale.saleType}
      Agent: ${sale.salesAgentName}
      
      Thank you for your business!
    `;
    
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
      <html>
        <head><title>Receipt #${sale.receiptNumber}</title></head>
        <body>
          <pre style="font-family: monospace;">${receiptContent}</pre>
          <script>window.print();</script>
        </body>
      </html>
    `);
  };

  return (
    <div className="sales-container">
      <h2>Sales Management</h2>
      
      <div className="sales-form">
        <h3>{editingId ? 'Edit Sale' : 'Record New Sale'}</h3>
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
              <label>Amount Paid (KES):</label>
              <input
                type="number"
                name="amountPaid"
                value={formData.amountPaid}
                onChange={handleInputChange}
                step="0.01"
                min="0"
                required
              />
            </div>
            
            <div className="form-group">
              <label>Buyer Name:</label>
              <input
                type="text"
                name="buyerName"
                value={formData.buyerName}
                onChange={handleInputChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label>Buyer Contact:</label>
              <input
                type="text"
                name="buyerContact"
                value={formData.buyerContact}
                onChange={handleInputChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label>Sales Agent:</label>
              <input
                type="text"
                name="salesAgentName"
                value={formData.salesAgentName}
                onChange={handleInputChange}
                required
              />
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
              <label>Time:</label>
              <input
                type="time"
                name="time"
                value={formData.time}
                onChange={handleInputChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label>Sale Type:</label>
              <select
                name="saleType"
                value={formData.saleType}
                onChange={handleInputChange}
                required
              >
                <option value="cash">Cash</option>
                <option value="credit">Credit</option>
                <option value="mpesa">M-Pesa</option>
                <option value="bank_transfer">Bank Transfer</option>
              </select>
            </div>
          </div>
          
          <div className="form-actions">
            <button type="submit" className="btn btn-primary">
              {editingId ? 'Update' : 'Record'} Sale
            </button>
            {editingId && (
              <button type="button" className="btn btn-secondary" onClick={resetForm}>
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>
      
      <div className="sales-list">
        <h3>Sales Records</h3>
        {loading ? (
          <p>Loading...</p>
        ) : (
          <div className="table-container">
            <table className="sales-table">
              <thead>
                <tr>
                  <th>Receipt #</th>
                  <th>Produce</th>
                  <th>Tonnage</th>
                  <th>Amount (KES)</th>
                  <th>Buyer</th>
                  <th>Contact</th>
                  <th>Date</th>
                  <th>Type</th>
                  <th>Agent</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {sales.map((sale) => (
                  <tr key={sale._id}>
                    <td>{sale.receiptNumber}</td>
                    <td>{sale.produceName}</td>
                    <td>{sale.tonnage}</td>
                    <td>{sale.amountPaid.toLocaleString()}</td>
                    <td>{sale.buyerName}</td>
                    <td>{sale.buyerContact}</td>
                    <td>{new Date(sale.date).toLocaleDateString()}</td>
                    <td>{sale.saleType}</td>
                    <td>{sale.salesAgentName}</td>
                    <td>
                      <button
                        className="btn btn-print"
                        onClick={() => generateReceipt(sale)}
                      >
                        Print
                      </button>
                      <button
                        className="btn btn-edit"
                        onClick={() => handleEdit(sale)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-delete"
                        onClick={() => handleDelete(sale._id)}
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

export default Sales;