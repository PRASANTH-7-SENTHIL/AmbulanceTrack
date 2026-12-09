import React, { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

export const ROUTE_POINTS = [
  [13.0644, 80.2456],
  [13.0680, 80.2490],
  [13.0720, 80.2530],
  [13.0760, 80.2570],
  [13.0800, 80.2610],
  [13.0827, 80.2640],
  [13.0850, 80.2670],
  [13.0880, 80.2700],
  [13.0910, 80.2720],
  [13.0940, 80.2700],
  [13.0960, 80.2680],
  [13.0978, 80.2665],
];

export default function GpsMapBox({ pos, speed, distStr, etaStr, coordsStr }) {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const ambulanceMarkerRef = useRef(null);

  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const map = L.map(mapContainerRef.current, {
      zoomControl: true,
      attributionControl: false,
    }).setView([13.0827, 80.2707], 14);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
    }).addTo(map);

    const ambIcon = L.divIcon({
      className: "",
      html: `<div style="background:#1565c0;color:white;width:36px;height:36px;border-radius:50%;
        display:flex;align-items:center;justify-content:center;font-size:1rem;
        border:3px solid white;box-shadow:0 2px 10px rgba(0,0,0,0.4);
        animation:ambPulse 1.5s infinite"><i class="fas fa-ambulance"></i></div>`,
      iconSize: [36, 36],
      iconAnchor: [18, 18],
    });
    const hospIcon = L.divIcon({
      className: "",
      html: `<div style="background:#e53935;color:white;width:30px;height:30px;border-radius:50%;
        display:flex;align-items:center;justify-content:center;font-size:0.85rem;
        border:2px solid white;box-shadow:0 2px 6px rgba(0,0,0,0.3)">
        <i class="fas fa-h-square"></i></div>`,
      iconSize: [30, 30],
      iconAnchor: [15, 15],
    });
    const accidentIcon = L.divIcon({
      className: "",
      html: `<div style="background:#f57c00;color:white;width:30px;height:30px;border-radius:50%;
        display:flex;align-items:center;justify-content:center;font-size:0.85rem;
        border:2px solid white;box-shadow:0 2px 6px rgba(0,0,0,0.3)">
        <i class="fas fa-car-crash"></i></div>`,
      iconSize: [30, 30],
      iconAnchor: [15, 15],
    });

    L.marker(ROUTE_POINTS[0], { icon: accidentIcon })
      .addTo(map)
      .bindPopup("<strong>Accident Scene</strong><br>Anna Salai, Chennai");
    L.marker(ROUTE_POINTS[ROUTE_POINTS.length - 1], { icon: hospIcon })
      .addTo(map)
      .bindPopup("<strong>Apollo Hospital</strong><br>Greams Road, Chennai");
    L.polyline(ROUTE_POINTS, {
      color: "#1565c0",
      weight: 4,
      opacity: 0.75,
      dashArray: "10,5",
    }).addTo(map);

    const ambulanceMarker = L.marker(ROUTE_POINTS[0], { icon: ambIcon }).addTo(
      map
    );

    mapInstanceRef.current = map;
    ambulanceMarkerRef.current = ambulanceMarker;

    const timer = setTimeout(() => map.invalidateSize(), 350);
    const onResize = () => map.invalidateSize();
    window.addEventListener("resize", onResize);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", onResize);
      map.remove();
      mapInstanceRef.current = null;
      ambulanceMarkerRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (ambulanceMarkerRef.current && mapInstanceRef.current && pos) {
      ambulanceMarkerRef.current.setLatLng(pos);
      mapInstanceRef.current.panTo(pos, { animate: true, duration: 1 });
    }
  }, [pos]);

  const handleCenterMap = () => {
    if (mapInstanceRef.current) {
      mapInstanceRef.current.setView([13.0827, 80.2707], 14);
    }
  };

  return (
    <section className="proper-box map-card-box" id="mapSection">
      <div className="box-header">
        <div className="box-header-title">
          <div className="box-icon-pill icon-blue">
            <i className="fas fa-map-marked-alt"></i>
          </div>
          <div>
            <h2 className="box-heading">Live Ambulance GPS Tracking</h2>
            <p className="box-subheading">
              High-precision corridor positioning &amp; navigation route
            </p>
          </div>
        </div>
        <div className="box-header-controls">
          <span className="chip chip-success">
            <i className="fas fa-satellite"></i> RTK GPS Active
          </span>
          <button
            className="box-action-btn"
            onClick={handleCenterMap}
            title="Center on Ambulance"
          >
            <i className="fas fa-crosshairs"></i>
          </button>
        </div>
      </div>

      {/* Box Body: Map Container */}
      <div className="box-body map-body-container">
        <div id="map" ref={mapContainerRef}></div>

        {/* Floating Route Telemetry HUD Bar inside Map Box */}
        <div className="map-hud-overlay">
          <div className="hud-item">
            <i className="fas fa-tachometer-alt"></i>
            <span className="hud-val">
              <strong id="mapSpeed">{speed}</strong> km/h
            </span>
          </div>
          <div className="hud-divider"></div>
          <div className="hud-item">
            <i className="fas fa-road"></i>
            <span className="hud-val" id="mapDist">
              {distStr}
            </span>
          </div>
          <div className="hud-divider"></div>
          <div className="hud-item">
            <i className="fas fa-clock"></i>
            <span className="hud-val">
              ETA <strong id="mapEta">{etaStr}</strong>
            </span>
          </div>
          <div className="hud-divider"></div>
          <div className="hud-item">
            <i className="fas fa-compass"></i>
            <span className="hud-val" id="mapCoords">
              {coordsStr}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
