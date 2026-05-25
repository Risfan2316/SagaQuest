import React from 'react';
import './ZenToggle.css';

export default function ZenToggle({ isZen, onToggle }) {
  return (
    <div className="zen-toggle-wrapper">
      <span className="zen-label">Zen Mode</span>
      <button 
        className={`zen-switch ${isZen ? 'active' : ''}`} 
        onClick={onToggle}
        aria-label="Toggle Zen Mode"
      >
        <div className="zen-switch-handle" />
      </button>
    </div>
  );
}
