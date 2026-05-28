import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import PerimeterMap, { type Sensor } from "./PerimeterMap";
import "./PerimeterMap.css";

interface PerimeterConfig {
  house: { top: string; left: string };
  sensors: Sensor[];
}

function PerimeterMapPage() {
  const [config, setConfig] = useState<PerimeterConfig | null>(null);
  const [events, setEvents] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const headers = { 'Authorization': `Bearer ${localStorage.getItem("token")}` };

    fetch("http://localhost:3000/teritorija", { headers })
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          const latest = data[data.length - 1];
          setConfig({
            house: { top: latest.house_top || "50%", left: latest.house_left || "50%" },
            sensors: latest.sensoriai.map((s: any) => ({
              id: `S${s.sensoriausID}`,
              label: s.pavadinimas || `D${s.sensoriausID}`,
              top: s.top,
              left: s.left,
              side: s.side,
              status: "normal",
            })),
          });
        }
      })
      .catch((err) => console.error("Klaida kraunant konfigūraciją:", err));

    fetch("http://localhost:3000/ivykis", { headers })
      .then((res) => res.json())
      .then((data) => setEvents(Array.isArray(data) ? data : []))
      .catch((err) => console.error("Klaida kraunant įvykius:", err))
      .finally(() => setIsLoading(false));
  }, []);

  return (
    <div className="map-layout">
      <main className="map-content">
        <header className="topbar">
          <div>
            <h1>Perimetro žemėlapis</h1>
            <p>{config ? "Sklypo vaizdas pagal jūsų konfigūraciją." : "Kraunama..."}</p>
          </div>
          <div className="topbar-actions">
            <Link to="/dashboard" className="secondary-btn map-link-btn">Grįžti į suvestinę</Link>
          </div>
        </header>

        <div className="map-page-grid">
          <PerimeterMap
            sensors={config?.sensors || []}
            housePos={config?.house}
            title="Bendras teritorijos vaizdas"
            subtitle="Žalia spalva rodo aktyvius ir normalius daviklius."
          />

          <section className="panel event-panel">
            <div className="panel-header">
              <h2>Naujausi įvykiai</h2>
              <span>{config?.sensors.length || 0} davikliai sistemoje</span>
            </div>

            <div className="event-preview-list">
              {/* Rodomi 5 naujausi įvykiai */}
              {events.slice(0, 5).map((event) => (
                <Link key={event.id} to={`/events/${event.id}/map`} className="event-preview-card">
                  <strong>{event.title}</strong>
                  <p>Teritorija: {event.territory}</p>
                  <span>Atverti įvykio detales</span>
                </Link>
              ))}
              
              {events.length === 0 && <p style={{ padding: '10px' }}>Įvykių nėra.</p>}

              <h3 style={{ margin: '20px 0 10px', fontSize: '14px', color: '#94a3b8' }}>Visi davikliai</h3>
              {config?.sensors.map(s => (
                <div key={s.id} className="event-preview-card" style={{ padding: '8px 12px', borderLeft: '3px solid #22c55e' }}>
                   <strong>{s.label}</strong> - {s.side.toUpperCase()}
                </div>
              ))}

              {/* <div className="event-preview-card" style={{ 
                cursor: 'pointer', 
                backgroundColor: '#1e293b',
                borderLeft: '3px solid #22c55e'
              }}
              onClick={async () => {
                try {
                  const res = await fetch('http://localhost:3000/webots/fly', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ x: 33, y: -32 })
                  });
                  const data = await res.json();
                  alert(data.success ? 'Dronas skrenda.' : 'Klaida: ' + data.message);
                } catch {
                  alert('Nepavyko susisiekti su dronų serveriu');
                }
              }}>
                <strong style={{ color: '#22c55e' }}>Bandomasis skrydis</strong>
              </div> */}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

export default PerimeterMapPage;