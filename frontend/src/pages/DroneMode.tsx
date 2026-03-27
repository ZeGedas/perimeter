import { useState, useEffect } from "react";
import "./DroneMode.css";

function DroneMode() {
  const [droneData, setDroneData] = useState<any>(null);
  const [status, setStatus] = useState<"Active" | "Sleeping" | null>(null);

  const [customTime, setCustomTime] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [loading, setLoading] = useState(true);

  const presets = ["5", "15", "30"];

  const getAuthHeader = () => {
    const token = localStorage.getItem("token");
    return {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };
  };

  useEffect(() => {
    const fetchDrone = async () => {
      try {
        const response = await fetch("http://localhost:3000/dronas/my-drone", {
          method: "GET",
          headers: getAuthHeader(),
        });

        if (response.status === 401) {
          throw new Error("Sesija pasibaigė. Prašome prisijungti iš naujo.");
        }

        if (!response.ok) {
          throw new Error("Dronas nerastas arba nesate jam priskirtas.");
        }

        const data = await response.json();
        setDroneData(data);
        setStatus(data.fk_dronoBusena === 1 ? "Active" : "Sleeping");
      } catch (err: any) {
        setErrorMessage(err.message || "Sistemos klaida jungiantis prie drono.");
        setStatus(null);
      } finally {
        setLoading(false);
      }
    };

    fetchDrone();
  }, []);

  const updateDroneStatus = async (busenaId: number, timeMessage?: string) => {
    if (!droneData) return;

    try {
      const response = await fetch(`http://localhost:3000/dronas/${droneData.dronoID}`, {
        method: "PATCH",
        headers: getAuthHeader(),
        body: JSON.stringify({ fk_dronoBusena: busenaId }),
      });

      if (response.status === 401) throw new Error("Autorizacijos klaida.");
      if (!response.ok) throw new Error("Nepavyko atnaujinti drono būsenos.");

      setStatus(busenaId === 1 ? "Active" : "Sleeping");
      setErrorMessage("");
      setSuccessMessage(
        busenaId === 1
          ? "Dronas pažadintas sėkmingai."
          : `Dronas sėkmingai užmigdytas (${timeMessage} min.).`
      );
    } catch (err: any) {
      setErrorMessage(err.message || "Nepavyko susisiekti su serveriu.");
      setSuccessMessage("");
    }
  };

  const handleSleep = (time: string) => {
    if (!time || time.trim() === "") {
      setErrorMessage("Klaida: Įveskite trukmę.");
      setSuccessMessage("");
      return;
    }
    const isNumber = /^\d+$/.test(time);
    const isHHMM = /^([01]\d|2[0-3]):?([0-5]\d)$/.test(time);

    if (!isNumber && !isHHMM) {
      setErrorMessage("Klaida: Neteisingas laiko formatas.");
      setSuccessMessage("");
      return;
    }

    updateDroneStatus(2, time);
  };

  const handleWake = () => {
    updateDroneStatus(1);
    setCustomTime("");
  };

  const getStatusText = () => {
    if (!droneData && !loading) return "Nerasta";
    if (status === "Active") return "Budėjimas";
    if (status === "Sleeping") return "Miegas";
    return "Kraunama...";
  };

  if (loading) {
    return (
      <div className="dashboard-page" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <p>Jungiamasi prie drono sistemos...</p>
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      <main className="dashboard-content">
        <header className="topbar">
          <div>
            <h1>Drono režimo valdymas</h1>
            <p>
              Modelis: <strong>{droneData?.modelis || "Nenustatyta"}</strong> | 
              ID: {droneData?.dronoID || "N/A"}
            </p>
          </div>
        </header>

        <section className="dashboard-grid">
          <div className="panel large-panel">
            <div className="panel-header">
              <h2>Valdymo pultas</h2>
              <span>Būsena: <strong>{getStatusText()}</strong></span>
            </div>

            <div className="mode-controls">
              <div className="main-actions">
                <button
                  className={`action-btn-large wake ${status !== "Sleeping" ? "disabled" : ""}`}
                  onClick={handleWake}
                  disabled={status !== "Sleeping"}
                >
                  WAKE
                </button>
                <button
                  className={`action-btn-large sleep ${status !== "Active" ? "disabled" : ""}`}
                  onClick={() => document.getElementById("custom-input")?.focus()}
                  disabled={status !== "Active"}
                >
                  SLEEP
                </button>
              </div>

              <div className="sleep-config">
                <h3>Miego trukmės pasirinkimas (min.)</h3>
                <div className="presets-grid">
                  {presets.map((p) => (
                    <button 
                      key={p} 
                      className="secondary-btn" 
                      onClick={() => handleSleep(p)}
                      disabled={!droneData || status === "Sleeping"}
                    >
                      {p}
                    </button>
                  ))}
                </div>

                <div className="custom-input-area">
                  <input
                    id="custom-input"
                    type="text"
                    placeholder="Pvz. 45 arba 01:30"
                    value={customTime}
                    onChange={(e) => setCustomTime(e.target.value)}
                    className="custom-text-input"
                    disabled={!droneData || status === "Sleeping"}
                  />
                  <button 
                    className="primary-btn" 
                    onClick={() => handleSleep(customTime)}
                    disabled={!droneData || status === "Sleeping"}
                  >
                    Patvirtinti
                  </button>
                </div>
              </div>

              {errorMessage && <div className="status-msg error">{errorMessage}</div>}
              {successMessage && <div className="status-msg success">{successMessage}</div>}
            </div>
          </div>

          <div className="panel">
            <div className="panel-header">
              <h2>Dabartinė konfigūracija</h2>
            </div>
            <div className="sensor-list">
              <div className="sensor-item">
                <div>
                  <strong>Baterijos lygis</strong>
                  <p>Energijos atsargos</p>
                </div>
                <span className={`sensor-status ${droneData?.baterijos_lygis > 20 ? "ok" : "warn"}`}>
                  {droneData ? `${droneData.baterijos_lygis}%` : "Nėra duomenų"}
                </span>
              </div>
              <div className="sensor-item">
                <div>
                  <strong>Veikimo režimas</strong>
                  <p>
                    {!droneData 
                      ? "Dronas neprijungtas" 
                      : (status === "Active" ? "Sistemos prioritetas" : "Energijos taupymas")}
                  </p>
                </div>
                <span className={`sensor-status ${status === "Active" ? "ok" : status === "Sleeping" ? "warn" : ""}`}>
                  {getStatusText()}
                </span>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default DroneMode;