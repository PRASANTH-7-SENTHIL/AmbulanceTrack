import React from "react";

export default function DriverSafetyBox({ driverState }) {
  const { drowsy, attentionScore, blinkRate, fatigueIndex } = driverState;

  const fatigueColor =
    fatigueIndex === "High"
      ? "#e53935"
      : fatigueIndex === "Moderate"
      ? "#f57c00"
      : "#16a34a";

  return (
    <section className="proper-box driver-card-box" id="driverSection">
      <div className="box-header">
        <div className="box-header-title">
          <div className="box-icon-pill icon-teal">
            <i className="fas fa-eye"></i>
          </div>
          <div>
            <h2 className="box-heading">Driver Vigilance &amp; Safety AI</h2>
            <p className="box-subheading">
              In-cabin camera ML tracking for drowsiness &amp; distraction
            </p>
          </div>
        </div>
        <div className="box-header-controls">
          <span
            className={`chip ${drowsy ? "chip-danger" : "chip-success"}`}
            id="driverBadge"
          >
            {drowsy ? "DROWSY" : "Alert"}
          </span>
        </div>
      </div>

      <div className="box-body driver-body-container">
        {/* Video HUD Box */}
        <div
          className={`camera-hud-frame${drowsy ? " drowsy" : ""}`}
          id="cameraFeed"
        >
          <div className="camera-crosshairs">
            <div
              className="hud-target-box"
              id="faceBox"
              style={{ borderColor: drowsy ? "#e53935" : "#4caf50" }}
            ></div>
            <div className="hud-scanline"></div>
          </div>

          <div className="hud-top-meta">
            <span className="hud-tag">
              <i className="fas fa-video"></i> CABIN-CAM 01 [720p 30FPS]
            </span>
            <span className="hud-tag">
              <i className="fas fa-brain"></i> ML Face Mesh Active
            </span>
          </div>

          <div className="hud-bottom-meta">
            <div className="camera-status-pill" id="cameraStatus">
              {drowsy ? (
                <>
                  <i
                    className="fas fa-exclamation-triangle"
                    style={{ color: "#e53935" }}
                  ></i>{" "}
                  Drowsiness Detected!
                </>
              ) : (
                <>
                  <i
                    className="fas fa-check-circle"
                    style={{ color: "#00c853" }}
                  ></i>{" "}
                  Driver Alert
                </>
              )}
            </div>
            <span className="hud-time">LATENCY: 12ms</span>
          </div>
        </div>

        {/* 3 Driver Metric Cards */}
        <div className="driver-metrics-strip">
          <div className="driver-metric-box">
            <span className="dm-label">Attention Score</span>
            <div className="dm-value-wrap">
              <span className="dm-val text-primary" id="attentionScore">
                {attentionScore}%
              </span>
            </div>
            <span className="dm-sub">
              <i className="fas fa-arrow-up text-success"></i> Road Focused
            </span>
          </div>

          <div className="driver-metric-box">
            <span className="dm-label">Blink Frequency</span>
            <div className="dm-value-wrap">
              <span className="dm-val" id="blinkRate">
                {blinkRate}/min
              </span>
            </div>
            <span className="dm-sub">Normal Range (12-18)</span>
          </div>

          <div className="driver-metric-box">
            <span className="dm-label">Fatigue Index</span>
            <div className="dm-value-wrap">
              <span
                className="dm-val"
                id="fatigueIndex"
                style={{ color: fatigueColor }}
              >
                {fatigueIndex}
              </span>
            </div>
            <span className="dm-sub">
              <i className="fas fa-check text-success"></i> Fit for Duty
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
