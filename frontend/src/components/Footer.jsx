import React from 'react';
import './Footer.css';

const Footer = ({ onNavigate }) => {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-brand">
          <h3>Golden Crop Distributors</h3>
          <p>Advanced Produce Management System</p>
        </div>
        <div className="footer-links">
          <button onClick={() => onNavigate && onNavigate('dashboard')}>Dashboard</button>
          <button onClick={() => onNavigate && onNavigate('procurement')}>Procurement</button>
          <button onClick={() => onNavigate && onNavigate('sales')}>Sales</button>
          <button onClick={() => onNavigate && onNavigate('stock')}>Stock</button>
          <button onClick={() => onNavigate && onNavigate('analytics')}>Analytics</button>
        </div>
        <div className="footer-info">
          <p>Contact: support@goldencrop.example</p>
          <p>&copy; {year} Golden Crop Distributors</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;