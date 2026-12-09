import React, { useEffect, useRef } from "react";

export default function VoiceCallModal({
  active,
  hospitalName,
  callStatus,
  transcript,
  onClose,
}) {
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [transcript]);

  return (
    <div className={`modal-backdrop${active ? " active" : ""}`} id="voiceModal">
      <div className="modal-card">
        <div className="modal-header">
          <div className="modal-title-group">
            <div className="modal-title-icon">
              <i className="fas fa-robot"></i>
            </div>
            <div>
              <h3 className="modal-title">Autonomous AI Triage Call Agent</h3>
              <span className="modal-subtitle">
                Direct Voice-Link to Hospital Emergency Receiving Bay
              </span>
            </div>
          </div>
          <button
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close Modal"
          >
            <i className="fas fa-xmark"></i>
          </button>
        </div>

        <div className="modal-body">
          <div className="call-animation-box">
            <div className="call-rings-stage">
              <div className="call-ring r1"></div>
              <div className="call-ring r2"></div>
              <div className="call-ring r3"></div>
              <div className="call-center-orb">
                <i className="fas fa-phone-volume"></i>
              </div>
            </div>
            <div className="call-status-indicator" id="callStatus">
              {callStatus}
            </div>
            <div className="call-target-hospital" id="callHospitalName">
              {hospitalName}
            </div>
          </div>

          <div className="transcript-container">
            <div className="transcript-header">
              <span>
                <i className="fas fa-file-lines"></i> REALTIME SPEECH TRANSCRIPT
              </span>
              <span className="chip chip-sm chip-blue">
                <i className="fas fa-wave-square"></i> Voice Synthesis
              </span>
            </div>
            <div
              className="transcript-scroll-area"
              id="callTranscript"
              ref={scrollRef}
            >
              {transcript.map((line, idx) => (
                <div key={idx} className={`transcript-line ${line.cls}`}>
                  {line.msg}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn btn-danger btn-full-width" onClick={onClose}>
            <i className="fas fa-phone-slash"></i> Terminate Call
          </button>
        </div>
      </div>
    </div>
  );
}
