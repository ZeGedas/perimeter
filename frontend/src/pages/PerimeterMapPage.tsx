import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import PerimeterMap, { type Sensor } from "./PerimeterMap";
import "./PerimeterMap.css";

// Apibrėžiame konfigūracijos tipą
interface PerimeterConfig {
  house: { top: string; left: string };
  sensors: Sensor[];
}

const recentEvents = [
  { id: 101, title: "Judesys šiaurinėje zonoje", triggered: ["D2"] },
  { id: 102, title: "Judesys rytinėje zonoje", triggered: ["D6", "D7"] },
  { id: 103, title: "Judesys pietinėje zonoje", triggered: ["D10", "D11", "D12"] },
];

function PerimeterMapPage() {
  const [config, setConfig] = useState<PerimeterConfig | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:3000/teritorija", {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem("token")}`
      }
    })
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          const latest = data[data.length - 1];

          const formattedConfig: PerimeterConfig = {
            house: {
              top: latest.house_top || "50%",
              left: latest.house_left || "50%",
            },
            sensors: latest.sensoriai.map((s: any) => ({
              id: `S${s.sensoriausID}`,
              label: s.pavadinimas || `D${s.sensoriausID}`,
              top: s.top,
              left: s.left,
              side: s.side,
              status: "normal", // Galima vėliau atnaujinti pagal realią situaciją
            })),
          };
          setConfig(formattedConfig);
        }
        setIsLoading(false);
      })
      .catch((err) => {
        console.error("Klaida kraunant konfigūraciją:", err);
        setIsLoading(false);
      });
  }, []);

  return (
    <div className="map-layout">
      <main className="map-content">
        <header className="topbar">
          <div>
            <h1>Perimetro žemėlapis</h1>
            <p>
              {config 
                ? "Sklypo vaizdas pagal jūsų konfigūraciją." 
                : "Rodomas demo vaizdas (konfigūracija nerasta)."}
            </p>
          </div>

          <div className="topbar-actions">
            <Link to="/dashboard" className="secondary-btn map-link-btn">Grįžti į suvestinę</Link>
          </div>
        </header>

        <div className="map-page-grid">
          {/* Čia naudojame užkrautus duomenis (config.sensors ir config.house) */}
          <PerimeterMap
            sensors={config?.sensors || []}
            housePos={config?.house}
            title="Bendras teritorijos vaizdas"
            subtitle="Žalia spalva rodo aktyvius ir normalius daviklius. Įvykio žemėlapyje sužadinti davikliai pažymimi raudonai."
          />

          <section className="panel event-panel">
            <div className="panel-header">
              <h2>Pavyzdiniai įvykiai</h2>
              <span>{config?.sensors.length || 0} davikliai sistemoje</span>
            </div>

            <div className="event-preview-list">
              {recentEvents.map((event) => (
                <Link key={event.id} to={`/events/${event.id}/map`} className="event-preview-card">
                  <strong>{event.title}</strong>
                  <p>Sužadinti davikliai: {event.triggered.join(", ")}</p>
                  <span>Atverti įvykio žemėlapį</span>
                </Link>
              ))}
              
              {/* Papildomai išvedame visų daviklių būsenas po įvykiais */}
              <h3 style={{ margin: '20px 0 10px', fontSize: '14px', color: '#94a3b8' }}>Visi davikliai</h3>
              {config?.sensors.map(s => (
                <div key={s.id} className="event-preview-card" style={{ padding: '8px 12px', borderLeft: '3px solid #22c55e' }}>
                   <strong>{s.label}</strong> - {s.side.toUpperCase()}
                </div>
              ))}

              {/* Test Flight Button Card */}
              <div className="event-preview-card" style={{ 
                cursor: 'pointer', 
                backgroundColor: '#1e293b',
                borderLeft: '3px solid #22c55e',
                transition: 'all 0.3s ease'
              }}
              onClick={async () => {
                try {
                  const response = await fetch('http://localhost:3000/webots/fly', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ x: 50, y: 50 })
                  });
                  const data = await response.json();
                  if (data.success) {
                    alert('Komanda išsiųsta! Dronas skrenda.');
                  } else {
                    alert('Klaida: ' + data.message);
                  }
                } catch (error) {
                  alert('Nepavyko prisijungti prie serverio');
                }
              }}>
                <strong style={{ color: '#22c55e' }}>Bandomasis skrydis</strong>
              </div>

            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

export default PerimeterMapPage;