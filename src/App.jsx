import React, { useCallback, useEffect, useRef, useState } from "react";
import Sidebar from "./components/Sidebar";
import TopNavBar from "./components/TopNavBar";
import AlertBanner from "./components/AlertBanner";
import KpiMetricsRow from "./components/KpiMetricsRow";
import GpsMapBox, { ROUTE_POINTS } from "./components/GpsMapBox";
import WeatherSensorsBox from "./components/WeatherSensorsBox";
import HospitalListBox from "./components/HospitalListBox";
import HospitalDispatchBox from "./components/HospitalDispatchBox";
import DriverSafetyBox from "./components/DriverSafetyBox";
import ReportsBox from "./components/ReportsBox";
import VoiceCallModal from "./components/VoiceCallModal";

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/$/, "");
const FIREBASE_URL =
  import.meta.env.VITE_FIREBASE_URL ||
  "https://ambulance-dashboard-a2d05-default-rtdb.asia-southeast1.firebasedatabase.app";

const INITIAL_HOSPITALS = [
  { id: 1, name: "Apollo Hospital", type: "Multi-Specialty", dist: "1.5 km", time: "4 min", avail: true, lat: 13.0978, lng: 80.2665, req: null },
  { id: 2, name: "Fortis Malar Hospital", type: "Cardiac Care", dist: "2.1 km", time: "6 min", avail: true, lat: 13.0110, lng: 80.2575, req: null },
  { id: 3, name: "MIOT International", type: "Trauma Center", dist: "3.4 km", time: "9 min", avail: true, lat: 13.0053, lng: 80.1852, req: null },
  { id: 4, name: "Gleneagles Global Hospital", type: "Emergency Care", dist: "4.2 km", time: "11 min", avail: false, lat: 13.0543, lng: 80.2102, req: null },
  { id: 5, name: "Kauvery Hospital", type: "Multi-Specialty", dist: "5.0 km", time: "14 min", avail: true, lat: 13.0576, lng: 80.2360, req: null },
];

const INITIAL_REPORTS = [
  { id: "EM-001", dt: "21/10/2026 09:12", type: "Road Accident", hospital: "Apollo Hospital", eta: "8 min", weather: "Light Rain", status: "accepted" },
  { id: "EM-002", dt: "20/10/2026 14:35", type: "Cardiac Arrest", hospital: "Fortis Malar", eta: "5 min", weather: "Clear", status: "accepted" },
  { id: "EM-003", dt: "19/10/2026 22:10", type: "Stroke", hospital: "MIOT International", eta: "12 min", weather: "Heavy Rain", status: "declined" },
  { id: "EM-004", dt: "19/10/2026 22:14", type: "Stroke (Auto-redirect)", hospital: "Kauvery Hospital", eta: "7 min", weather: "Heavy Rain", status: "accepted" },
  { id: "EM-005", dt: "18/10/2026 11:50", type: "Fall Injury", hospital: "Gleneagles Global", eta: "10 min", weather: "Cloudy", status: "pending" },
];

function haversine(a, b) {
  const R = 6371;
  const dLat = ((b[0] - a[0]) * Math.PI) / 180;
  const dLon = ((b[1] - a[1]) * Math.PI) / 180;
  const x =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((a[0] * Math.PI) / 180) *
      Math.cos((b[0] * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x));
}

function formatTimeNow() {
  return new Date().toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

function formatWeatherState(rain, temp, hum) {
  const next = {
    rainRaw: "--",
    rainPct: 0,
    rainLabel: "No Rain",
    rainIcon: "fas fa-sun",
    rainBadgeClass: "rain-status-pill",
    rainNote: "Waiting for sensor data...",
    temp: "--",
    tempCondition: "Fetching...",
    hum: "--",
    humCondition: "Fetching...",
  };

  if (rain !== null && rain !== undefined) {
    const rawVal = parseFloat(rain);
    next.rainRaw = Math.round(rawVal);
    let pct = rawVal > 1 ? (rawVal / 1023) * 100 : rawVal * 100;
    pct = Math.min(100, Math.max(0, pct));
    next.rainPct = Number(pct.toFixed(0));

    if (pct < 10) {
      next.rainLabel = "No Rain";
      next.rainIcon = "fas fa-sun";
      next.rainBadgeClass = "rain-status-pill";
      next.rainNote = "Road conditions: Dry. Normal driving.";
    } else if (pct < 40) {
      next.rainLabel = "Light Rain";
      next.rainIcon = "fas fa-cloud-drizzle";
      next.rainBadgeClass = "rain-status-pill raining";
      next.rainNote = "Light rain detected. Reduce speed. Wipers on.";
    } else if (pct < 70) {
      next.rainLabel = "Moderate Rain";
      next.rainIcon = "fas fa-cloud-rain";
      next.rainBadgeClass = "rain-status-pill raining";
      next.rainNote = "Moderate rain. Drive carefully. Hazard lights advised.";
    } else {
      next.rainLabel = "Heavy Rain";
      next.rainIcon = "fas fa-cloud-showers-heavy";
      next.rainBadgeClass = "rain-status-pill heavy";
      next.rainNote = "Heavy rain! Slow down. Flash flooding possible.";
    }
  }

  if (temp !== null && temp !== undefined) {
    const tVal = parseFloat(temp).toFixed(1);
    const tNum = parseFloat(tVal);
    next.temp = tVal;
    if (tNum > 40) next.tempCondition = "Extreme Heat!";
    else if (tNum > 35) next.tempCondition = "Very Hot";
    else if (tNum > 28) next.tempCondition = "Warm";
    else if (tNum < 15) next.tempCondition = "Cold";
    else next.tempCondition = "Normal";
  }

  if (hum !== null && hum !== undefined) {
    const hVal = parseFloat(hum).toFixed(1);
    const hNum = parseFloat(hVal);
    next.hum = hVal;
    if (hNum > 85) next.humCondition = "Very Humid";
    else if (hNum > 70) next.humCondition = "Humid";
    else if (hNum < 30) next.humCondition = "Dry";
    else next.humCondition = "Comfortable";
  }

  return next;
}

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeNav, setActiveNav] = useState("overview");
  const [currentTime, setCurrentTime] = useState(formatTimeNow);
  const [alertTime] = useState(() =>
    new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })
  );
  const [alertDismissed, setAlertDismissed] = useState(false);

  // GPS & route state
  const [routeIdx, setRouteIdx] = useState(0);
  const [speed, setSpeed] = useState(0);
  const [etaMinutes, setEtaMinutes] = useState(12);
  const [distanceKm, setDistanceKm] = useState(3.2);
  const etaRef = useRef(12);

  // Firebase & weather state
  const [fbOnline, setFbOnline] = useState(null);
  const [fbLastUpdate, setFbLastUpdate] = useState("--");
  const [weather, setWeather] = useState(() => formatWeatherState(null, null, null));
  const simTRef = useRef(0);
  const weatherLabelRef = useRef("Unknown");

  // Pickup & hospital dispatch state
  const [patientOnBoard, setPatientOnBoard] = useState(false);
  const [hospitals, setHospitals] = useState(INITIAL_HOSPITALS);
  const [selectedHospitalIdx, setSelectedHospitalIdx] = useState(0);
  const [connStep, setConnStep] = useState(1);
  const [connStepState, setConnStepState] = useState("active");
  const [connState, setConnState] = useState({
    status: "idle",
    label: "No Active Request",
    hospital: "",
    sub: "Pick up the patient and select a hospital above to initiate the digital triage request.",
  });
  const [countdown, setCountdown] = useState(null);
  const [showAutoSelect, setShowAutoSelect] = useState(false);
  const [sendDisabled, setSendDisabled] = useState(false);

  const hospitalsRef = useRef(hospitals);
  const selectedIdxRef = useRef(selectedHospitalIdx);
  const autoSwitchTimerRef = useRef(null);
  const requestTimeoutRef = useRef(null);

  // Driver monitoring state
  const [driverState, setDriverState] = useState({
    drowsy: false,
    attentionScore: 98,
    blinkRate: 14,
    fatigueIndex: "Low",
  });

  // Reports state
  const [reports, setReports] = useState(INITIAL_REPORTS);

  // Voice call modal state
  const [voiceModal, setVoiceModal] = useState({
    active: false,
    hospitalName: "—",
    callStatus: "Initiating digital phone link...",
    transcript: [],
  });
  const callTimersRef = useRef([]);

  useEffect(() => {
    hospitalsRef.current = hospitals;
  }, [hospitals]);

  useEffect(() => {
    selectedIdxRef.current = selectedHospitalIdx;
  }, [selectedHospitalIdx]);

  useEffect(() => {
    weatherLabelRef.current = weather.rainLabel;
  }, [weather.rainLabel]);

  // Body scroll lock on mobile drawer
  useEffect(() => {
    if (sidebarOpen) {
      document.body.classList.add("sidebar-active-lock");
    } else {
      document.body.classList.remove("sidebar-active-lock");
    }
    return () => document.body.classList.remove("sidebar-active-lock");
  }, [sidebarOpen]);

  // Pulse animation style for ambulance marker
  useEffect(() => {
    const styleEl = document.createElement("style");
    styleEl.textContent =
      "@keyframes ambPulse{0%,100%{box-shadow:0 0 0 0 rgba(21,101,192,0.5)}50%{box-shadow:0 0 0 10px rgba(21,101,192,0)}}";
    document.head.appendChild(styleEl);
    return () => styleEl.remove();
  }, []);

  // Clock
  useEffect(() => {
    const id = setInterval(() => setCurrentTime(formatTimeNow()), 1000);
    return () => clearInterval(id);
  }, []);

  // Live ambulance movement
  useEffect(() => {
    const updateMove = (idx) => {
      const dest = ROUTE_POINTS[ROUTE_POINTS.length - 1];
      const pos = ROUTE_POINTS[idx];
      const dist = parseFloat(haversine(pos, dest).toFixed(1));
      const eta = Math.max(1, Math.round((dist / 40) * 60));
      const spd = Math.floor(30 + Math.random() * 30);
      setDistanceKm(dist);
      setEtaMinutes(eta);
      etaRef.current = eta;
      setSpeed(spd);
    };

    updateMove(0);
    const id = setInterval(() => {
      setRouteIdx((prev) => {
        const next = prev < ROUTE_POINTS.length - 1 ? prev + 1 : 0;
        updateMove(next);
        return next;
      });
    }, 2500);

    return () => clearInterval(id);
  }, []);

  // Firebase RTDB polling via Python backend (/api/sensors) with fallback
  useEffect(() => {
    let cancelled = false;

    const applySensorData = (data) => {
      const s = data.sensors || data.Sensors || data;
      const rain = s.rain ?? s.Rain ?? s.rain_sensor ?? s.rainSensor ?? null;
      const temp = s.temperature ?? s.Temperature ?? s.temp ?? s.Temp ?? null;
      const hum = s.humidity ?? s.Humidity ?? s.hum ?? s.Hum ?? null;
      setFbOnline(true);
      setFbLastUpdate(new Date().toLocaleTimeString("en-IN"));
      setWeather(formatWeatherState(rain, temp, hum));
    };

    const runFallback = () => {
      simTRef.current += 0.1;
      const t = simTRef.current;
      const rain = Math.max(
        0,
        Math.round(200 + Math.sin(t * 0.3) * 150 + Math.random() * 80)
      );
      const temp = parseFloat(
        (32 + Math.sin(t * 0.2) * 3 + Math.random() * 0.5).toFixed(1)
      );
      const hum = parseFloat(
        (65 + Math.sin(t * 0.15) * 10 + Math.random()).toFixed(1)
      );
      setFbOnline(false);
      setFbLastUpdate("Offline");
      setWeather(formatWeatherState(rain, temp, hum));
    };

    const fetchSensors = async () => {
      try {
        const apiUrl = `${API_BASE_URL}/api/sensors`;
        const res = await fetch(apiUrl, { signal: AbortSignal.timeout(5000) });
        if (res.ok) {
          const payload = await res.json();
          if (!cancelled && payload.online && payload.data) {
            applySensorData(payload.data);
            return;
          }
          if (!cancelled && payload.online === false) {
            runFallback();
            return;
          }
        }
      } catch {
        // Fallback to direct Firebase RTDB if backend is unreachable
      }

      try {
        const directRes = await fetch(`${FIREBASE_URL}/.json`, {
          signal: AbortSignal.timeout(5000),
        });
        if (!directRes.ok) throw new Error("HTTP " + directRes.status);
        const directData = await directRes.json();
        if (!directData) throw new Error("No data");
        if (!cancelled) applySensorData(directData);
      } catch {
        if (!cancelled) runFallback();
      }
    };

    fetchSensors();
    const id = setInterval(fetchSensors, 2000);
    return () => {
      cancelled = true;
      clearInterval(id);
    };
  }, []);

  // Driver monitoring loop
  useEffect(() => {
    const updateDriver = (drowsyMode) => {
      const att = Math.max(
        0,
        Math.round(93 + Math.random() * 5 - (drowsyMode ? 35 : 0))
      );
      const blink = drowsyMode
        ? Math.round(28 + Math.random() * 8)
        : Math.round(12 + Math.random() * 5);
      const fatigue = drowsyMode ? "High" : att > 90 ? "Low" : "Moderate";
      setDriverState({
        drowsy: drowsyMode,
        attentionScore: att,
        blinkRate: blink,
        fatigueIndex: fatigue,
      });
    };

    updateDriver(false);
    const id = setInterval(() => {
      updateDriver(Math.random() < 0.07);
    }, 3000);
    return () => clearInterval(id);
  }, []);

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      if (autoSwitchTimerRef.current) clearInterval(autoSwitchTimerRef.current);
      if (requestTimeoutRef.current) clearTimeout(requestTimeoutRef.current);
      callTimersRef.current.forEach(clearTimeout);
    };
  }, []);

  const addReport = useCallback((hospital, status) => {
    const now = new Date();
    const dt =
      now.toLocaleDateString("en-GB") +
      " " +
      now.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
    setReports((prev) => {
      const id = "EM-" + String(prev.length + 1).padStart(3, "0");
      const next = [
        {
          id,
          dt,
          type: "Road Accident",
          hospital,
          eta: etaRef.current + " min",
          weather: weatherLabelRef.current,
          status,
        },
        ...prev,
      ];
      return next.slice(0, 10);
    });
  }, []);

  const sendConnectionRequest = useCallback(
    (overrideIdx) => {
      const idx =
        typeof overrideIdx === "number" ? overrideIdx : selectedIdxRef.current;
      const h = hospitalsRef.current[idx];
      if (!h || h.req === "accepted") return;

      if (autoSwitchTimerRef.current) clearInterval(autoSwitchTimerRef.current);
      if (requestTimeoutRef.current) clearTimeout(requestTimeoutRef.current);

      setHospitals((prev) =>
        prev.map((item, i) => (i === idx ? { ...item, req: "pending" } : item))
      );
      setConnStep(2);
      setConnStepState("active");
      setCountdown(null);
      setShowAutoSelect(false);
      setConnState({
        status: "pending",
        label: "Request Sent — Awaiting Hospital",
        hospital: h.name,
        sub: "The hospital is reviewing the emergency request...",
      });
      setSendDisabled(true);

      requestTimeoutRef.current = setTimeout(() => {
        const accepted = Math.random() > 0.4;
        setHospitals((prev) =>
          prev.map((item, i) =>
            i === idx
              ? { ...item, req: accepted ? "accepted" : "declined" }
              : item
          )
        );

        if (accepted) {
          setConnStep(3);
          setConnStepState("done");
          setConnState({
            status: "accepted",
            label: "Hospital Accepted!",
            hospital: h.name,
            sub: "Hospital is preparing. Live data is being shared with their dashboard.",
          });
          setCountdown(null);
          setShowAutoSelect(false);
          addReport(h.name, "accepted");
        } else {
          setConnStep(3);
          setConnStepState("failed");
          setConnState({
            status: "declined",
            label: "Hospital Declined",
            hospital: h.name,
            sub: "Searching for the next nearest available hospital...",
          });
          addReport(h.name, "declined");

          let count = 5;
          setCountdown(count);
          setShowAutoSelect(true);

          autoSwitchTimerRef.current = setInterval(() => {
            count -= 1;
            setCountdown(count);
            if (count <= 0) {
              clearInterval(autoSwitchTimerRef.current);
              setCountdown(null);
              setShowAutoSelect(false);
              const nextIdx = hospitalsRef.current.findIndex(
                (item, i) =>
                  i > idx && item.req !== "declined" && item.req !== "accepted"
              );
              if (nextIdx !== -1) {
                setSelectedHospitalIdx(nextIdx);
                selectedIdxRef.current = nextIdx;
                setConnStep(1);
                setConnStepState("active");
                sendConnectionRequest(nextIdx);
              } else {
                setConnState({
                  status: "none-available",
                  label: "No more hospitals available",
                  hospital: h.name,
                  sub: "All nearby hospitals have been contacted. Please call manually.",
                });
              }
            }
          }, 1000);
        }
        setSendDisabled(false);
      }, 4000);
    },
    [addReport]
  );

  const handleSimulatePickup = () => {
    setPatientOnBoard(true);
    setSelectedHospitalIdx(0);
    selectedIdxRef.current = 0;

    setTimeout(() => {
      setConnState((prev) => ({
        ...prev,
        sub: "Patient picked up. Sending request to nearest hospital...",
      }));
      sendConnectionRequest(0);
    }, 1500);
  };

  const handleRefreshHospitals = () => {
    setHospitals((prev) =>
      prev.map((h) => ({ ...h, avail: Math.random() > 0.25 }))
    );
  };

  const handleOpenVoiceCall = () => {
    callTimersRef.current.forEach(clearTimeout);
    callTimersRef.current = [];
    const h = hospitals[selectedHospitalIdx];
    const hName = h ? h.name : "Hospital";

    setVoiceModal({
      active: true,
      hospitalName: hName,
      callStatus: `Calling ${hName}...`,
      transcript: [],
    });

    const script = [
      { delay: 1000, cls: "system", msg: "Connecting to hospital AI receptionist..." },
      { delay: 2500, cls: "system", msg: "Connected. Initiating emergency communication." },
      {
        delay: 3500,
        cls: "ambulance",
        msg: "AI (Ambulance): This is Chennai Emergency Ambulance Unit 07. We have a critical patient — road accident victim, estimated age 35-45.",
      },
      {
        delay: 6000,
        cls: "hospital",
        msg: "Hospital: Understood. What is the patient condition and your ETA?",
      },
      {
        delay: 7500,
        cls: "ambulance",
        msg: `AI (Ambulance): Patient is critical. ETA approximately ${etaRef.current} minutes. Patient vitals are being transmitted to your hospital dashboard.`,
      },
      {
        delay: 10500,
        cls: "hospital",
        msg: "Hospital: Received. Trauma team will be on standby. Please proceed to Emergency Bay 2.",
      },
      {
        delay: 12000,
        cls: "ambulance",
        msg: "AI (Ambulance): Confirmed. Sending live GPS route now. Thank you.",
      },
      {
        delay: 13500,
        cls: "system",
        msg: "Transmission complete. Hospital dashboard now receiving live ambulance location and route.",
      },
    ];

    script.forEach((line) => {
      const t = setTimeout(() => {
        setVoiceModal((prev) => {
          if (!prev.active) return prev;
          return {
            ...prev,
            callStatus:
              line.cls === "hospital"
                ? "Connected — Hospital Responding"
                : prev.callStatus,
            transcript: [...prev.transcript, { cls: line.cls, msg: line.msg }],
          };
        });
      }, line.delay);
      callTimersRef.current.push(t);
    });
  };

  const handleCloseVoiceCall = () => {
    callTimersRef.current.forEach(clearTimeout);
    callTimersRef.current = [];
    setVoiceModal((prev) => ({ ...prev, active: false }));
  };

  const handleDownloadReport = () => {
    const header = "ID,DateTime,Emergency,Hospital,ETA,Weather,Status\n";
    const rows = reports
      .map(
        (r) =>
          `${r.id},${r.dt},${r.type},${r.hospital},${r.eta},${r.weather},${r.status}`
      )
      .join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([header + rows], { type: "text/csv" }));
    a.download =
      "emergency_report_" + new Date().toISOString().slice(0, 10) + ".csv";
    a.click();
  };

  const handleSelectNav = (navId) => {
    setActiveNav(navId);
    if (window.innerWidth <= 1024) {
      setSidebarOpen(false);
    }
  };

  const currentPos = ROUTE_POINTS[routeIdx] || ROUTE_POINTS[0];
  const etaStr = `${etaMinutes} min`;
  const distStr = `${distanceKm} km`;
  const coordsStr = `${currentPos[0].toFixed(4)} N, ${currentPos[1].toFixed(4)} E`;

  return (
    <>
      <div className="app-layout">
        <Sidebar
          sidebarOpen={sidebarOpen}
          activeNav={activeNav}
          onSelectNav={handleSelectNav}
          onCloseSidebar={() => setSidebarOpen(false)}
          onSimulatePickup={handleSimulatePickup}
          patientOnBoard={patientOnBoard}
          onOpenVoiceCall={handleOpenVoiceCall}
        />

        <div className="main-content">
          <TopNavBar
            currentTime={currentTime}
            onToggleSidebar={() => setSidebarOpen((prev) => !prev)}
          />

          <AlertBanner
            dismissed={alertDismissed}
            alertTime={alertTime}
            onDismiss={() => setAlertDismissed(true)}
          />

          <div className="dashboard-viewport" id="overview">
            <KpiMetricsRow
              speed={speed}
              etaStr={etaStr}
              distStr={distStr}
              fbOnline={fbOnline}
            />

            <div className="dashboard-grid">
              <GpsMapBox
                pos={currentPos}
                speed={speed}
                distStr={distStr}
                etaStr={etaStr}
                coordsStr={coordsStr}
              />

              <WeatherSensorsBox
                weather={weather}
                fbOnline={fbOnline}
                fbLastUpdate={fbLastUpdate}
                firebaseUrl={FIREBASE_URL}
              />

              <HospitalListBox
                hospitals={hospitals}
                selectedHospitalIdx={selectedHospitalIdx}
                patientOnBoard={patientOnBoard}
                onSelectHospital={(idx) => setSelectedHospitalIdx(idx)}
                onSimulatePickup={handleSimulatePickup}
                onRefreshHospitals={handleRefreshHospitals}
              />

              <HospitalDispatchBox
                connStep={connStep}
                connStepState={connStepState}
                connState={connState}
                countdown={countdown}
                showAutoSelect={showAutoSelect}
                sendDisabled={sendDisabled}
                onOpenVoiceCall={handleOpenVoiceCall}
                onSendRequest={() => sendConnectionRequest()}
              />

              <DriverSafetyBox driverState={driverState} />

              <ReportsBox
                reports={reports}
                onDownloadReport={handleDownloadReport}
              />
            </div>
          </div>
        </div>
      </div>

      <VoiceCallModal
        active={voiceModal.active}
        hospitalName={voiceModal.hospitalName}
        callStatus={voiceModal.callStatus}
        transcript={voiceModal.transcript}
        onClose={handleCloseVoiceCall}
      />
    </>
  );
}
