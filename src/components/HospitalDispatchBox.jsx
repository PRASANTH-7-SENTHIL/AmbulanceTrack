import React from "react";

export default function HospitalDispatchBox({
  connStep,
  connStepState,
  connState,
  countdown,
  showAutoSelect,
  sendDisabled,
  onOpenVoiceCall,
  onSendRequest,
}) {
  const getStepClass = (dotNum) => {
    if (dotNum < connStep) return "step-circle done";
    if (dotNum === connStep) {
      if (connStepState === "done") return "step-circle done";
      if (connStepState === "failed") return "step-circle failed";
      return "step-circle active";
    }
    return "step-circle";
  };

  const renderIcon = () => {
    if (connState.status === "pending") {
      return (
        <i
          className="fas fa-spinner fa-spin"
          style={{ color: "#f57c00", fontSize: "2.8rem" }}
        ></i>
      );
    }
    if (connState.status === "accepted") {
      return (
        <i
          className="fas fa-check-circle"
          style={{ color: "#2e7d32", fontSize: "2.8rem" }}
        ></i>
      );
    }
    if (connState.status === "declined") {
      return (
        <i
          className="fas fa-times-circle"
          style={{ color: "#e53935", fontSize: "2.8rem" }}
        ></i>
      );
    }
    if (connState.status === "none-available") {
      return (
        <i
          className="fas fa-exclamation-triangle"
          style={{ color: "#f57c00", fontSize: "2.8rem" }}
        ></i>
      );
    }
    return <i className="fas fa-hospital-user"></i>;
  };

  const getTitleColor = () => {
    if (connState.status === "pending") return "#f57c00";
    if (connState.status === "accepted") return "#2e7d32";
    if (connState.status === "declined") return "#e53935";
    return undefined;
  };

  return (
    <section className="proper-box status-card-box" id="statusSection">
      <div className="box-header">
        <div className="box-header-title">
          <div className="box-icon-pill icon-purple">
            <i className="fas fa-tower-broadcast"></i>
          </div>
          <div>
            <h2 className="box-heading">Hospital Dispatch &amp; Connection</h2>
            <p className="box-subheading">
              Two-way hospital digital link, triage acceptance &amp; failover
            </p>
          </div>
        </div>
        <div className="box-header-controls">
          <span className="chip chip-primary" id="connStepBadge">
            Step {connStep} of 3
          </span>
        </div>
      </div>

      <div className="box-body status-body-container">
        {/* 3-Stage Visual Progress Pipeline Box */}
        <div className="pipeline-flow-box">
          <div className="pipeline-step" id="step1">
            <div className={getStepClass(1)} id="sdot1">
              1
            </div>
            <span className="step-text">Dispatch Request</span>
          </div>
          <div className="pipeline-connector"></div>
          <div className="pipeline-step" id="step2">
            <div className={getStepClass(2)} id="sdot2">
              2
            </div>
            <span className="step-text">ER Evaluation</span>
          </div>
          <div className="pipeline-connector"></div>
          <div className="pipeline-step" id="step3">
            <div className={getStepClass(3)} id="sdot3">
              3
            </div>
            <span className="step-text">Connect / Fallback</span>
          </div>
        </div>

        {/* Connection Status Central Display Card */}
        <div className="connection-status-panel" id="connectionBox">
          <div className="conn-icon-large" id="connIcon">
            {renderIcon()}
          </div>
          <div
            className="conn-title"
            id="connLabel"
            style={{ color: getTitleColor() }}
          >
            {connState.label}
          </div>
          <div className="conn-hospital-highlight" id="connHospital">
            {connState.hospital}
          </div>
          <p className="conn-description" id="connSub">
            {connState.sub}
          </p>

          {/* Automatic Failover Countdown Banner */}
          {countdown !== null && (
            <div className="countdown-fallback-box" id="countdownWrap">
              <i className="fas fa-circle-exclamation text-danger"></i>
              <span>
                Hospital declined request. Auto-switching to next hospital in{" "}
                <strong id="countdown">{countdown}</strong>s...
              </span>
            </div>
          )}
        </div>

        {/* Action Buttons Row */}
        <div className="box-action-button-strip">
          <button
            className="btn btn-lg btn-ai-call"
            id="voiceCallBtn"
            onClick={onOpenVoiceCall}
          >
            <i className="fas fa-phone-volume"></i>
            <div className="btn-text-group">
              <span className="btn-main-label">AI Voice Call</span>
              <span className="btn-sub-label">Automated Triage Call</span>
            </div>
          </button>
          <button
            className="btn btn-lg btn-dispatch-request"
            id="sendRequestBtn"
            onClick={onSendRequest}
            disabled={sendDisabled}
          >
            <i className="fas fa-paper-plane"></i>
            <div className="btn-text-group">
              <span className="btn-main-label">Send Request</span>
              <span className="btn-sub-label">Transmit Telemetry</span>
            </div>
          </button>
        </div>

        {/* Auto-selection active alert */}
        {showAutoSelect && (
          <div className="auto-select-banner" id="autoSelectNotice">
            <i className="fas fa-robot"></i>
            <span>
              Automated Failover Active: Routing telemetry to secondary medical
              facility...
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
