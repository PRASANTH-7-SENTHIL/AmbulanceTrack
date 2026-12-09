import React from "react";

export default function ReportsBox({ reports, onDownloadReport }) {
  return (
    <section className="proper-box reports-card-box" id="reportsSection">
      <div className="box-header">
        <div className="box-header-title">
          <div className="box-icon-pill icon-indigo">
            <i className="fas fa-clipboard-list"></i>
          </div>
          <div>
            <h2 className="box-heading">Emergency Incident Reports</h2>
            <p className="box-subheading">
              Audited dispatch logs, hospital triage outcomes &amp; weather
              records
            </p>
          </div>
        </div>
        <div className="box-header-controls">
          <button
            className="btn btn-sm btn-outline-secondary"
            onClick={onDownloadReport}
          >
            <i className="fas fa-file-csv"></i> Export CSV Log
          </button>
        </div>
      </div>

      <div className="box-body reports-body-container">
        <div className="table-responsive-box">
          <table className="corporate-data-table" id="reportsTable">
            <thead>
              <tr>
                <th>Incident ID</th>
                <th>Timestamp</th>
                <th>Emergency Type</th>
                <th>Destination Hospital</th>
                <th>Transit ETA</th>
                <th>Weather Condition</th>
                <th>Dispatch Status</th>
              </tr>
            </thead>
            <tbody id="reportBody">
              {reports.map((r) => (
                <tr key={r.id}>
                  <td>
                    <strong>{r.id}</strong>
                  </td>
                  <td>{r.dt}</td>
                  <td>{r.type}</td>
                  <td>{r.hospital}</td>
                  <td>{r.eta}</td>
                  <td>
                    <span className="weather-pill">
                      <i className="fas fa-cloud"></i>
                      {r.weather}
                    </span>
                  </td>
                  <td>
                    <span className={`status-pill pill-${r.status}`}>
                      {r.status.charAt(0).toUpperCase() + r.status.slice(1)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
