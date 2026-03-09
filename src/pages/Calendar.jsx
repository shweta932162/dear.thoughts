// src/pages/Calendar.jsx
import React from 'react';

const Calendar = () => {
  return (
    <div className="dashboard-container">
      <div className="hero-card">
        <div className="hero-text">
          <h1>📅 Your Calendar</h1>
          <p>Look back at your journey through time.</p>
        </div>
      </div>
      
      <div style={{ 
        background: 'white', 
        padding: '40px', 
        borderRadius: '16px', 
        textAlign: 'center',
        border: '1px solid #e5e7eb',
        color: '#6b7280'
      }}>
        <h2>Calendar Feature Coming Soon!</h2>
        <p>We are building a timeline view for your memories.</p>
      </div>
    </div>
  );
};

export default Calendar;