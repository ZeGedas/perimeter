import { useState } from "react";
import "./DroneMode.css";

function DroneMode() {
  const [status, setStatus] = useState<"Active" | "Sleeping">("Active");
  const [customTime, setCustomTime] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const presets = ["5", "15", "30"];

  const handleSleep = (time: string) => {
    if (!time || time.trim() === "") {
      setErrorMessage("Klaida: Įveskite trukmę arba pasirinkite intervalą.");
      setSuccessMessage("");
      return;
    }

    const isNumber = /^\d+$/.test(time);
    const isHHMM = /^([01]\d|2[0-3]):?([0-5]\d)$/.test(time);

    if (!isNumber && !isHHMM) {
      setErrorMessage("Klaida: Neteisingas formatas (naudokite minutes arba HH:MM).");
      setSuccessMessage("");
      return;
    }

    if (isNumber && parseInt(time) <= 0) {
      setErrorMessage("Klaida: Laikas turi būti teigiamas.");
      setSuccessMessage("");
      return;
    }

    setErrorMessage("");
    setStatus("Sleeping");
    setSuccessMessage(`Dronas sėkmingai užmigdytas (${time}). Nustatymai pritaikyti.`);
  };

  const handleWake = () => {
    setStatus("Active");
    setErrorMessage("");
    setSuccessMessage("Dronas pažadintas ir paruoštas darbui.");
    setCustomTime("");
  };

  return (
    <div className="dashboard-page">
      <main className="dashboard-content">
        <header className="topbar">
          <div>
            <h1>Drono režimo valdymas</h1>
            <p>Konfigūruokite drono aktyvumą, nustatykite miego intervalus arba pažadinkite įrenginį.</p>
          </div>
        </header>

        <section className="dashboard-grid">
          <div className="panel large-panel">
            <div className="panel-header">
              <h2>Valdymo pultas</h2>
              <span>Būsena: <strong>{status === "Active" ? "Budėjimas" : "Miegas"}</strong></span>
            </div>

            <div className="mode-controls">
              <div className="main-actions">
                <button 
                  className={`action-btn-large wake ${status === "Active" ? "disabled" : ""}`}
                  onClick={handleWake}
                  disabled={status === "Active"}
                >
                  WAKE
                </button>
                <button 
                  className={`action-btn-large sleep ${status === "Sleeping" ? "disabled" : ""}`}
                  onClick={() => document.getElementById("custom-input")?.focus()}
                >
                  SLEEP
                </button>
              </div>

              <div className="sleep-config">
                <h3>Miego trukmės pasirinkimas</h3>
                <div className="presets-grid">
                  {presets.map((p) => (
                    <button key={p} className="secondary-btn" onClick={() => handleSleep(p)}>
                      {p}
                    </button>
                  ))}
                </div>

                <div className="custom-input-area">
                  <input
                    id="custom-input"
                    type="text"
                    placeholder="Custom (pvz. 45 arba 01:30)"
                    value={customTime}
                    onChange={(e) => setCustomTime(e.target.value)}
                    className="custom-text-input"
                  />
                  <button className="primary-btn" onClick={() => handleSleep(customTime)}>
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
                  <strong>Veikimo režimas</strong>
                  <p>Sistemos prioritetas</p>
                </div>
                <span className={`sensor-status ${status === "Active" ? "ok" : "warn"}`}>
                  {status === "Active" ? "Veikia" : "Miega"}
                </span>
              </div>
              <div className="sensor-item">
                <div>
                  <strong>Paskutinė komanda</strong>
                  <p>Sinchronizacija su dronu</p>
                </div>
                <small style={{ color: "#94a3b8" }}>Prieš 2 min.</small>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default DroneMode;