import { useState } from "react";
import { useNavigate } from "react-router-dom";
import PerimeterMap, { type Sensor } from "./PerimeterMap";
import "./PerimeterMap.css";

function CreatePerimeterPage() {
  const navigate = useNavigate();
  const [sensors, setSensors] = useState<Sensor[]>([]);
  const [housePos, setHousePos] = useState({ top: "50%", left: "50%" });
  const [mode, setMode] = useState<"sensor" | "house">("sensor");
  const [nextId, setNextId] = useState(1);

  const handleMapClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const surface = e.currentTarget.querySelector('.site-map-surface');
    if (!surface) return;
    const rect = surface.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    if (x < 0 || x > 100 || y < 0 || y > 100) return;

    const formattedTop = `${y.toFixed(1)}%`;
    const formattedLeft = `${x.toFixed(1)}%`;

    if (mode === "house") {
      setHousePos({ top: formattedTop, left: formattedLeft });
    } else {
      const newSensor: Sensor = {
        id: `S${Date.now()}`,
        label: `D${nextId}`,
        top: formattedTop,
        left: formattedLeft,
        side: x < 20 ? "west" : x > 80 ? "east" : y < 20 ? "north" : "south",
        status: "normal",
      };
      setSensors([...sensors, newSensor]);
      setNextId(nextId + 1);
    }
  };

  const handleSave = async () => {
    const config = {
      house: housePos,
      sensors: sensors
    };
    
    console.log("Saugoma konfigūracija:", config);
    
    // 
    
    alert("Konfigūracija išsaugota (žr. konsolę)!");
    navigate("/perimeter-map");
  };

  return (
    <div className="map-layout">
      <main className="map-content">
        <header className="topbar">
          <div>
            <h1>Perimetro redaktorius</h1>
            <p>Pasirinkite režimą ir spauskite ant žemėlapio.</p>
          </div>
          <div className="topbar-actions">
            <div className="mode-switch" style={{ marginRight: '20px', display: 'flex', gap: '5px' }}>
              <button 
                onClick={() => setMode("sensor")} 
                className={mode === "sensor" ? "primary-btn" : "secondary-btn"}
              >
                Dėti daviklį
              </button>
              <button 
                onClick={() => setMode("house")} 
                className={mode === "house" ? "primary-btn" : "secondary-btn"}
              >
                Perkelti namą
              </button>
            </div>
            <button onClick={handleSave} className="primary-btn" style={{ background: '#22c55e' }}>
              Išsaugoti konfigūraciją
            </button>
          </div>
        </header>

        <div className="map-page-grid">
          <div className="interactive-wrapper" onClick={handleMapClick} style={{ cursor: 'crosshair' }}>
            <PerimeterMap 
              sensors={sensors} 
              housePos={housePos}
              title={mode === "house" ? "Namo pozicionavimas" : "Sensorių išdėstymas"}
              subtitle={mode === "house" ? "Spustelėkite, kur norite pastatyti namą." : "Spustelėkite, kad pridėtumėte apsaugos daviklį."}
            />
          </div>

          <section className="panel event-panel">
            <div className="panel-header">
              <h2>Objektai</h2>
            </div>
            <div className="event-preview-list">
              <div className="event-preview-card" style={{ borderLeft: '4px solid #94a3b8' }}>
                <strong>Pagrindinis pastatas</strong>
                <p>Pozicija: {housePos.top} / {housePos.left}</p>
              </div>
              <h3 style={{ margin: '15px 0 10px', fontSize: '14px', color: '#94a3b8' }}>Sensoriai ({sensors.length})</h3>
              {sensors.map((s) => (
                <div key={s.id} className="event-preview-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <strong>{s.label}</strong>
                    <button onClick={() => setSensors(sensors.filter(x => x.id !== s.id))} className="remove-recipient-btn">X</button>
                  </div>
                  <p>{s.top} / {s.left} ({s.side})</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

export default CreatePerimeterPage;