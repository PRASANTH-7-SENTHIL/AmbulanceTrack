import React from "react";

export default function AlertBanner({ dismissed, alertTime, onDismiss }) {
  return (
    <div
      className="alert-banner-box"
      id="alertBanner"
      style={
        dismissed
          ? {
              transition: "all 0.3s",
              maxHeight: 0,
              padding: 0,
              margin: 0,
              overflow: "hidden",
            }
          : undefined
      }
    >
      <div className="alert-content">
        <div className="alert-badge-pill">
          <i className="fas fa-triangle-exclamation"></i>
          <span>CODE RED DISPATCH</span>
        </div>
        <div className="alert-details">
          <div className="alert-title">
            CRITICAL TRAFFIC ACCIDENT &mdash; PRIORITY 1 ESCORT
          </div>
          <div className="alert-description" id="alertMsg">
            Accident Scene: Anna Salai Junction, Chennai. Severe polytrauma
            reported. Emergency corridor activated.
          </div>
        </div>
        <div className="alert-timestamp">
          <i className="far fa-clock"></i>
          <span id="alertTime">{alertTime}</span>
        </div>
        <button
          className="alert-ack-btn"
          onClick={onDismiss}
          title="Acknowledge and dismiss banner"
        >
          <i className="fas fa-check"></i> Acknowledge
        </button>
      </div>
    </div>
  );
}
