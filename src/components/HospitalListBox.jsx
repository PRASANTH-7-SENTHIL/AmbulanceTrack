import React from "react";

export default function HospitalListBox({
  hospitals,
  selectedHospitalIdx,
  patientOnBoard,
  onSelectHospital,
  onSimulatePickup,
  onRefreshHospitals,
}) {
  return (
    <section className="proper-box hospital-card-box" id="hospitalSection">
      <div className="box-header">
        <div className="box-header-title">
          <div className="box-icon-pill icon-red">
            <i className="fas fa-hospital"></i>
          </div>
          <div>
            <h2 className="box-heading">Nearest Suitable Hospitals</h2>
            <p className="box-subheading">
              Ranked by driving distance, ER availability &amp; trauma rating
            </p>
          </div>
        </div>
        <div className="box-header-controls">
          {patientOnBoard && (
            <span className="chip chip-blue" id="pickupBadge">
              <i className="fas fa-user-injured"></i> Patient Picked Up
            </span>
          )}
          <button
            className="btn btn-sm btn-outline-primary"
            onClick={onSimulatePickup}
            id="pickupBtn"
            disabled={patientOnBoard}
          >
            <i
              className={
                patientOnBoard ? "fas fa-user-check" : "fas fa-user-plus"
              }
            ></i>{" "}
            {patientOnBoard ? "Patient On Board" : "Simulate Pickup"}
          </button>
          <button
            className="box-action-btn"
            onClick={onRefreshHospitals}
            title="Re-scan Hospitals"
          >
            <i className="fas fa-arrows-rotate"></i>
          </button>
        </div>
      </div>

      <div className="box-body hospital-body-container">
        {/* Patient Pickup Alert Notice Bar */}
        {patientOnBoard && (
          <div className="pickup-workflow-notice" id="pickupNotice">
            <div className="notice-icon">
              <i className="fas fa-shield-heart"></i>
            </div>
            <div className="notice-text">
              <strong>Patient Picked Up On-Site!</strong> System automatically
              identified nearest trauma unit. Dispatch request initiating...
            </div>
          </div>
        )}

        {/* Hospital Cards Structured Box List */}
        <div className="hospital-list-container" id="hospitalList">
          {hospitals.map((h, i) => {
            let reqBadge = null;
            if (h.req === "pending") {
              reqBadge = (
                <span
                  className="h-req-badge"
                  style={{ background: "#fff3e0", color: "#f57c00" }}
                >
                  Pending...
                </span>
              );
            } else if (h.req === "accepted") {
              reqBadge = (
                <span
                  className="h-req-badge"
                  style={{ background: "#e8f5e9", color: "#2e7d32" }}
                >
                  Accepted
                </span>
              );
            } else if (h.req === "declined") {
              reqBadge = (
                <span
                  className="h-req-badge"
                  style={{ background: "#ffebee", color: "#e53935" }}
                >
                  Declined
                </span>
              );
            }

            return (
              <div
                key={h.id}
                className={`hospital-card ${
                  i === selectedHospitalIdx ? "selected" : ""
                } ${h.req === "accepted" ? "accepted" : ""} ${
                  h.req === "declined" ? "declined" : ""
                }`}
                onClick={() => onSelectHospital(i)}
              >
                <div className="h-rank">{i + 1}</div>
                <div className="h-info">
                  <div className="h-name">{h.name}</div>
                  <div className="h-meta">
                    <span>
                      <i className="fas fa-road"></i> {h.dist}
                    </span>
                    <span>
                      <i className="fas fa-clock"></i> {h.time}
                    </span>
                    <span>
                      <i className="fas fa-tag"></i> {h.type}
                    </span>
                  </div>
                </div>
                {reqBadge}
                <span
                  className={`h-status ${
                    h.avail ? "status-available" : "status-busy"
                  }`}
                >
                  {h.avail ? "Available" : "Busy"}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
