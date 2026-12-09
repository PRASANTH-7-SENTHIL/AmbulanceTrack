import React from "react";

export default function TopNavBar({ currentTime, onToggleSidebar }) {
  return (
    <header className="top-nav-bar">
      <div className="top-nav-left">
        <button
          className="menu-toggle-btn"
          onClick={onToggleSidebar}
          aria-label="Toggle Navigation"
        >
          <i className="fas fa-bars"></i>
        </button>
        <div className="location-crumb">
          <i className="fas fa-location-crosshairs text-primary"></i>
          <span className="zone-text">
            Chennai Metropolitan Emergency Dispatch
          </span>
          <span className="crumb-separator">/</span>
          <span className="sector-text">Sector 4 (Central Anna Salai)</span>
        </div>
      </div>

      <div className="top-nav-right">
        {/* Live Time Display Box */}
        <div className="time-box">
          <i className="far fa-clock"></i>
          <span id="hdr-time">{currentTime}</span>
        </div>

        {/* Driver Profile Chip */}
        <div className="driver-profile-pill">
          <div className="avatar-ring">
            <i className="fas fa-user-nurse"></i>
          </div>
          <div className="profile-info">
            <span className="profile-name">Prasanth Senthilkumar</span>
            <span className="profile-role">Lead Emergency Driver</span>
          </div>
        </div>
      </div>
    </header>
  );
}
