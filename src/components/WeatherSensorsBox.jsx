import React, { useEffect, useRef } from "react";
import Chart from "chart.js/auto";

function createSparkline(canvas, color, bgColor) {
  return new Chart(canvas.getContext("2d"), {
    type: "line",
    data: {
      labels: Array(20).fill(""),
      datasets: [
        {
          data: Array(20).fill(null),
          borderColor: color,
          backgroundColor: bgColor,
          borderWidth: 2,
          fill: true,
          tension: 0.45,
          pointRadius: 0,
        },
      ],
    },
    options: {
      animation: false,
      responsive: true,
      maintainAspectRatio: false,
      scales: { x: { display: false }, y: { display: false } },
      plugins: { legend: { display: false } },
    },
  });
}

function pushChartPoint(chart, val) {
  if (!chart || val === null || Number.isNaN(val)) return;
  chart.data.datasets[0].data.push(val);
  if (chart.data.datasets[0].data.length > 20) {
    chart.data.datasets[0].data.shift();
  }
  chart.update("none");
}

export default function WeatherSensorsBox({ weather, fbOnline, fbLastUpdate, firebaseUrl }) {
  const tempCanvasRef = useRef(null);
  const humCanvasRef = useRef(null);
  const tempChartRef = useRef(null);
  const humChartRef = useRef(null);

  useEffect(() => {
    if (tempCanvasRef.current && !tempChartRef.current) {
      tempChartRef.current = createSparkline(
        tempCanvasRef.current,
        "#f4511e",
        "rgba(244,81,30,0.1)"
      );
    }
    if (humCanvasRef.current && !humChartRef.current) {
      humChartRef.current = createSparkline(
        humCanvasRef.current,
        "#0288d1",
        "rgba(2,136,209,0.1)"
      );
    }
    return () => {
      tempChartRef.current?.destroy();
      humChartRef.current?.destroy();
      tempChartRef.current = null;
      humChartRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (weather.temp !== "--") {
      pushChartPoint(tempChartRef.current, parseFloat(weather.temp));
    }
    if (weather.hum !== "--") {
      pushChartPoint(humChartRef.current, parseFloat(weather.hum));
    }
  }, [weather.temp, weather.hum]);

  return (
    <section className="proper-box weather-card-box" id="weatherSection">
      <div className="box-header">
        <div className="box-header-title">
          <div className="box-icon-pill icon-cyan">
            <i className="fas fa-cloud-bolt"></i>
          </div>
          <div>
            <h2 className="box-heading">Weather &amp; Environmental Sensors</h2>
            <p className="box-subheading">
              Live telemetry from vehicle onboard IoT weather station
            </p>
          </div>
        </div>
        <div className="box-header-controls">
          <span
            className={`chip ${fbOnline ? "chip-success" : "chip-iot"}`}
            id="fbBadge"
          >
            <i
              className={
                fbOnline ? "fas fa-fire" : "fas fa-exclamation-triangle"
              }
            ></i>{" "}
            {fbOnline ? "Firebase Live" : "Simulated"}
          </span>
        </div>
      </div>

      <div className="box-body weather-body-container">
        {/* Sub-Box A: Rain Sensor Gauge Container */}
        <div className="sensor-sub-box rain-sensor-box">
          <div className="sensor-sub-header">
            <div className="sensor-sub-meta">
              <div className="sensor-sub-icon icon-rain">
                <i className="fas fa-cloud-rain"></i>
              </div>
              <div>
                <span className="sensor-name">
                  Precipitation &amp; Rain Sensor
                </span>
                <span className="sensor-hw-tag">
                  <i className="fas fa-microchip"></i> ESP32 Analog Sensor
                </span>
              </div>
            </div>
            <div className="sensor-reading-badge">
              <span className="sensor-raw-value" id="rainRaw">
                {weather.rainRaw}
              </span>
              <span className="sensor-raw-unit">/ 1023 ADC</span>
            </div>
            <div className={weather.rainBadgeClass} id="rainBadge">
              <i className={weather.rainIcon}></i> {weather.rainLabel}
            </div>
          </div>

          {/* Rain Gauge Meter Track */}
          <div className="rain-meter-container">
            <div className="rain-meter-track">
              <div
                className="rain-meter-fill"
                id="rainBar"
                style={{ width: `${weather.rainPct}%` }}
              ></div>
            </div>
            <div className="rain-scale-labels">
              <span className="scale-point">0 (Dry)</span>
              <span className="scale-point">Light</span>
              <span className="scale-point">Moderate</span>
              <span className="scale-point">1023 (Heavy Storm)</span>
            </div>
          </div>
          <div className="sensor-guidance-pill" id="rainNote">
            <i className="fas fa-shield-halved"></i> {weather.rainNote}
          </div>
        </div>

        {/* Sub-Box B: Temperature & Humidity Dual Box */}
        <div className="weather-metrics-dual-grid">
          {/* Ambient Temperature Sub-Card */}
          <div className="climate-card temp-climate-card">
            <div className="climate-card-top">
              <div className="climate-icon-box temp-icon-style">
                <i className="fas fa-temperature-half"></i>
              </div>
              <span className="climate-label">Ambient Temp</span>
            </div>
            <div className="climate-metric-wrap">
              <span className="climate-num" id="weatherTemp">
                {weather.temp}
              </span>
              <span className="climate-deg">&deg;C</span>
            </div>
            <div className="climate-sparkline-wrap">
              <canvas
                id="tempWeatherChart"
                ref={tempCanvasRef}
                height="48"
              ></canvas>
            </div>
            <div className="climate-footer-status">
              <i className="fas fa-circle-info"></i> Condition:{" "}
              <strong id="tempCondition">{weather.tempCondition}</strong>
            </div>
          </div>

          {/* Humidity Sub-Card */}
          <div className="climate-card hum-climate-card">
            <div className="climate-card-top">
              <div className="climate-icon-box hum-icon-style">
                <i className="fas fa-droplet"></i>
              </div>
              <span className="climate-label">Relative Humidity</span>
            </div>
            <div className="climate-metric-wrap">
              <span className="climate-num" id="weatherHum">
                {weather.hum}
              </span>
              <span className="climate-deg">%</span>
            </div>
            <div className="climate-sparkline-wrap">
              <canvas
                id="humWeatherChart"
                ref={humCanvasRef}
                height="48"
              ></canvas>
            </div>
            <div className="climate-footer-status">
              <i className="fas fa-circle-info"></i> Atmosphere:{" "}
              <strong id="humCondition">{weather.humCondition}</strong>
            </div>
          </div>
        </div>

        {/* Sub-Box C: Firebase Cloud Sync Status Footer */}
        <div className="firebase-sync-bar">
          <div className="sync-left">
            <i
              className={
                fbOnline === true
                  ? "fas fa-check-circle"
                  : fbOnline === false
                  ? "fas fa-exclamation-triangle"
                  : "fas fa-arrows-rotate"
              }
              id="fbSpinner"
              style={{
                color:
                  fbOnline === true
                    ? "#2e7d32"
                    : fbOnline === false
                    ? "#e53935"
                    : undefined,
              }}
            ></i>
            <span>
              Firebase RTDB Sync:{" "}
              <strong id="fbLastUpdate">{fbLastUpdate}</strong>
            </span>
          </div>
          <a
            href={firebaseUrl}
            target="_blank"
            rel="noreferrer"
            className="db-external-link"
          >
            <span>Firebase Endpoint</span>{" "}
            <i className="fas fa-arrow-up-right-from-square"></i>
          </a>
        </div>
      </div>
    </section>
  );
}
