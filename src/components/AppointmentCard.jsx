import React from 'react';
import './Stat-card.css'; 
export default function AppointmentCard({ appointment }) {
  const dateStr = appointment.date.toLocaleDateString('en-US', { 
    weekday: 'short', month: 'short', day: 'numeric' 
  });

  return (
    <div className="stat-card" style={{ cursor: 'default' }}>
      <div className="left">
        <div className="top-left">
          <h3 className="name" style={{ fontSize: '14px', color: '#64748b' }}>
            {appointment.hospital.name}
          </h3>
        </div>
        <div className="bottom-left">
          <h2 className="measurement" style={{ fontSize: '24px' }}>
            {appointment.time}
          </h2>
          <h4 className="unit">{dateStr}</h4>
        </div>
      </div>
      <div className="right">
        <div style={{ 
            width: '60px', height: '60px', 
            background: '#eff6ff', borderRadius: '50%', 
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '24px'
        }}>
        </div>
      </div>
    </div>
  );
}