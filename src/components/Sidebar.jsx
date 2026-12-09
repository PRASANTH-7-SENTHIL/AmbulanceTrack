import React from "react";

export default function Sidebar({
  sidebarOpen,
  activeNav,
  onSelectNav,
  onCloseSidebar,
  onSimulatePickup,
  patientOnBoard,
  onOpenVoiceCall,
}) {
  return (
    <>
      <aside className={`sidebar${sidebarOpen ? " open" : ""}`} id="sidebar">
        {/* Brand Logo Box */}
        <div className="sidebar-brand">
          <div className="brand-icon">
            <i className="fas fa-truck-medical"></i>
          </div>
          <div className="brand-details">
            <span className="brand-title">MED-COMMAND</span>
            <span className="brand-sub">EMS Dispatch &amp; Telemetry</span>
          </div>
          <button
            className="sidebar-close-btn"
            onClick={onCloseSidebar}
            aria-label="Close Navigation"
          >
            <i className="fas fa-xmark"></i>
          </button>
        </div>

        {/* Ambulance Unit Status Card */}
        <div className="unit-status-box">
          <div className="unit-status-header">
            <span className="unit-id">
              <i className="fas fa-id-badge"></i> UNIT 07 (CH-01)
            </span>
            <span className="status-indicator-live">
              <span className="pulse-ring"></span> EN ROUTE
            </span>
          </div>
          <div className="unit-route-sub">
            <i className="fas fa-location-dot"></i> Anna Salai &rarr; Apollo Greams
          </div>
          <div className="unit-meta-grid">
            <div className="unit-meta-item">
              <span className="label">Priority</span>
              <span className="val text-danger">Code Red</span>
            </div>
            <div className="unit-meta-item">
              <span className="label">Driver</span>
              <span className="val">Prasanth S.</span>
            </div>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="nav-menu">
          <div className="nav-section-title">MISSION CONTROL</div>

          <a
            href="#overview"
            className={`nav-item${activeNav === "overview" ? " active" : ""}`}
            onClick={() => onSelectNav("overview")}
          >
            <div className="nav-icon">
              <i className="fas fa-table-columns"></i>
            </div>
            <span className="nav-text">Command Overview</span>
            <span className="nav-badge">Live</span>
          </a>

          <a
            href="#mapSection"
            className={`nav-item${activeNav === "mapSection" ? " active" : ""}`}
            onClick={() => onSelectNav("mapSection")}
          >
            <div className="nav-icon">
              <i className="fas fa-map-location-dot"></i>
            </div>
            <span className="nav-text">GPS Route &amp; Navigation</span>
          </a>

          <a
            href="#weatherSection"
            className={`nav-item${activeNav === "weatherSection" ? " active" : ""}`}
            onClick={() => onSelectNav("weatherSection")}
          >
            <div className="nav-icon">
              <i className="fas fa-cloud-sun-rain"></i>
            </div>
            <span className="nav-text">Weather &amp; IoT Sensors</span>
            <span className="nav-badge badge-iot">Firebase</span>
          </a>

          <a
            href="#hospitalSection"
            className={`nav-item${activeNav === "hospitalSection" ? " active" : ""}`}
            onClick={() => onSelectNav("hospitalSection")}
          >
            <div className="nav-icon">
              <i className="fas fa-hospital-user"></i>
            </div>
            <span className="nav-text">Hospital Dispatch</span>
            <span className="nav-badge">5 Near</span>
          </a>

          <a
            href="#driverSection"
            className={`nav-item${activeNav === "driverSection" ? " active" : ""}`}
            onClick={() => onSelectNav("driverSection")}
          >
            <div className="nav-icon">
              <i className="fas fa-eye"></i>
            </div>
            <span className="nav-text">Driver Safety AI</span>
            <span className="status-dot green"></span>
          </a>

          <a
            href="#reportsSection"
            className={`nav-item${activeNav === "reportsSection" ? " active" : ""}`}
            onClick={() => onSelectNav("reportsSection")}
          >
            <div className="nav-icon">
              <i className="fas fa-file-waveform"></i>
            </div>
            <span className="nav-text">Incident Records</span>
          </a>

          <div className="nav-section-title">QUICK ACTIONS</div>

          <div className="sidebar-quick-actions">
            <button
              className="btn btn-pickup-action"
              onClick={onSimulatePickup}
              id="sidebarPickupBtn"
              disabled={patientOnBoard}
              style={patientOnBoard ? { opacity: 0.7 } : undefined}
            >
              <i
                className={
                  patientOnBoard ? "fas fa-check-circle" : "fas fa-user-check"
                }
              ></i>{" "}
              <span>
                {patientOnBoard ? "Patient On Board" : "Patient Picked Up"}
              </span>
            </button>
            <button className="btn btn-voice-action" onClick={onOpenVoiceCall}>
              <i className="fas fa-headset"></i>{" "}
              <span>Launch AI Voice Call</span>
            </button>
          </div>
        </nav>

        {/* Sidebar Footer */}
        <div className="sidebar-footer">
          <div className="system-health">
            <div className="health-dot"></div>
            <div className="health-info">
              <span className="health-title">System Status: Optimal</span>
              <span className="health-sub">
                RTK GPS &bull; 5G Telemetry Active
              </span>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile Sidebar Backdrop Overlay */}
      <div
        className={`sidebar-backdrop${sidebarOpen ? " active" : ""}`}
        id="sidebarBackdrop"
        onClick={onCloseSidebar}
      ></div>
    </>
  );
}
