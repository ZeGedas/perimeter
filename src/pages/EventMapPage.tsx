import { Link, useParams } from "react-router-dom";
import PerimeterMap, { type Sensor } from "./PerimeterMap";
import "./PerimeterMap.css";

const baseSensors: Sensor[] = [
  { id: "S1", label: "D1", top: "8%", left: "18%", side: "north" },
  { id: "S2", label: "D2", top: "8%", left: "36%", side: "north" },
  { id: "S3", label: "D3", top: "8%", left: "54%", side: "north" },
  { id: "S4", label: "D4", top: "8%", left: "72%", side: "north" },
  { id: "S5", label: "D5", top: "24%", left: "91%", side: "east" },
  { id: "S6", label: "D6", top: "42%", left: "91%", side: "east" },
  { id: "S7", label: "D7", top: "60%", left: "91%", side: "east" },
  { id: "S8", label: "D8", top: "78%", left: "91%", side: "east" },
  { id: "S9", label: "D9", top: "91%", left: "72%", side: "south" },
  { id: "S10", label: "D10", top: "91%", left: "54%", side: "south" },
  { id: "S11", label: "D11", top: "91%", left: "36%", side: "south" },
  { id: "S12", label: "D12", top: "91%", left: "18%", side: "south" },
  { id: "S13", label: "D13", top: "78%", left: "8%", side: "west" },
  { id: "S14", label: "D14", top: "60%", left: "8%", side: "west" },
  { id: "S15", label: "D15", top: "42%", left: "8%", side: "west" },
  { id: "S16", label: "D16", top: "24%", left: "8%", side: "west" },
];

const eventData: Record<string, { title: string; time: string; description: string; triggered: string[] }> = {
  "101": {
    title: "Judesys šiaurinėje zonoje",
    time: "2026-03-07 10:42",
    description: "Užfiksuotas vieno daviklio sužadinimas šiaurinėje sklypo dalyje.",
    triggered: ["D2"],
  },
  "102": {
    title: "Bandymas kirsti rytinį perimetrą",
    time: "2026-03-07 10:31",
    description: "Sužadinti keli gretimi rytinio perimetro davikliai, todėl įvykio žemėlapyje jie pažymėti kartu.",
    triggered: ["D6", "D7"],
  },
  "103": {
    title: "Pietinės linijos vibracija",
    time: "2026-03-07 10:18",
    description: "Vibracijos įvykis palei pietinę sklypo ribą, su kelių daviklių sužadinimu.",
    triggered: ["D10", "D11", "D12"],
  },
};

function EventMapPage() {
  const { eventId = "101" } = useParams();
  const event = eventData[eventId] ?? eventData["101"];

  const eventSensors = baseSensors.map((sensor) => ({
    ...sensor,
    status: event.triggered.includes(sensor.label) ? "triggered" as const : "normal" as const,
  }));

  return (
    <div className="map-layout">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="brand-badge">P</div>
          <div>
            <h2>PERIMETER</h2>
            <span>Security Platform</span>
          </div>
        </div>

        <nav className="sidebar-nav">
          <Link to="/dashboard">Pagrindinis</Link>
          <Link className="active" to="/perimeter-map">Perimetro žemėlapis</Link>
          <a href="#sensoriai">Sensoriai</a>
          <a href="#ivykiai">Įvykiai</a>
          <a href="#naudotojai">Naudotojai</a>
          <a href="/settings">Nustatymai</a>
          <a href="/">Atsijungti</a>
        </nav>

        <div className="sidebar-footer">
          <div className="system-status online"></div>
          <span>Sistema aktyvi</span>
        </div>
      </aside>

      <main className="map-content">
        <header className="topbar">
          <div>
            <h1>Įvykio žemėlapis</h1>
            <p>{event.description}</p>
          </div>

          <div className="topbar-actions">
            <Link to="/perimeter-map" className="secondary-btn map-link-btn">Atgal į perimetro žemėlapį</Link>
          </div>
        </header>

        <div className="map-page-grid event-page-grid">
          <PerimeterMap
            sensors={eventSensors}
            title={event.title}
            subtitle={`Įvykio laikas: ${event.time}. Raudonai pažymėti sužadinti davikliai.`}
          />

          <section className="panel event-panel">
            <div className="panel-header">
              <h2>Įvykio detalės</h2>
              <span>ID #{eventId}</span>
            </div>

            <div className="event-summary-card">
              <div className="summary-row">
                <span>Būsena</span>
                <strong className="summary-alert">Aktyvus įvykis</strong>
              </div>
              <div className="summary-row">
                <span>Sužadinti davikliai</span>
                <strong>{event.triggered.join(", ")}</strong>
              </div>
              <div className="summary-row">
                <span>Objektas</span>
                <strong>Pagrindinis sklypas</strong>
              </div>
            </div>

            <div className="triggered-sensor-list">
              {event.triggered.map((sensorId) => (
                <div key={sensorId} className="triggered-sensor-item">
                  <span className="triggered-dot"></span>
                  <div>
                    <strong>{sensorId}</strong>
                    <p>Daviklis pažymėtas įvykio žemėlapyje kaip sužadintas.</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

export default EventMapPage;
