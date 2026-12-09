import React from "react";

export default function KpiMetricsRow({ speed, etaStr, distStr, fbOnline }) {
  return (
    <div className="kpi-metric-row">
      {/* Box 1: Live Speed */}
      <div className="kpi-box">
        <div className="kpi-icon-wrap kpi-blue">
          <i className="fas fa-gauge-high"></i>
        </div>
        <div className="kpi-data">
          <span className="kpi-label">Ambulance Speed</span>
          <div className="kpi-value-row">
            <span className="kpi-value" id="hdr-speed">
              {speed}
            </span>
            <span className="kpi-unit">km/h</span>
          </div>
          <span className="kpi-subtext">
            <i className="fas fa-arrow-trend-up text-success"></i> Siren Active
            (Priority 1)
          </span>
        </div>
      </div>

      {/* Box 2: Estimated Arrival */}
      <div className="kpi-box">
        <div className="kpi-icon-wrap kpi-green">
          <i className="fas fa-stopwatch"></i>
        </div>
        <div className="kpi-data">
          <span className="kpi-label">Hospital ETA</span>
          <div className="kpi-value-row">
            <span className="kpi-value" id="hdr-eta">
              {etaStr}
            </span>
          </div>
          <span className="kpi-subtext">
            <i className="fas fa-route text-primary"></i> Target: Apollo Greams
            Rd
          </span>
        </div>
      </div>

      {/* Box 3: Distance Remaining */}
      <div className="kpi-box">
        <div className="kpi-icon-wrap kpi-purple">
          <i className="fas fa-route"></i>
        </div>
        <div className="kpi-data">
          <span className="kpi-label">Remaining Distance</span>
          <div className="kpi-value-row">
            <span className="kpi-value" id="hdr-dist">
              {distStr}
            </span>
          </div>
          <span className="kpi-subtext">
            <i className="fas fa-arrows-split-up-and-left text-muted"></i>{" "}
            Optimized Fast Corridor
          </span>
        </div>
      </div>

      {/* Box 4: Firebase Realtime Database Status */}
      <div className="kpi-box" id="fbStatusBox">
        <div className="kpi-icon-wrap kpi-orange">
          <i className="fas fa-fire"></i>
        </div>
        <div className="kpi-data">
          <span className="kpi-label">IoT Sensor Sync</span>
          <div className="kpi-value-row">
            <span
              className={`kpi-value-small firebase-status ${
                fbOnline === true ? "online" : fbOnline === false ? "offline" : ""
              }`}
              id="fbStatus"
            >
              <span className="sync-dot"></span>{" "}
              <span id="fbStatusText">
                {fbOnline === true
                  ? "Firebase: Online"
                  : fbOnline === false
                  ? "Firebase: Offline"
                  : "Connecting..."}
              </span>
            </span>
          </div>
          <span className="kpi-subtext" id="fbSubtext">
            <i className="fas fa-satellite-dish"></i> Cloud RTDB Polling
          </span>
        </div>
      </div>
    </div>
  );
}
