import { Link } from "react-router-dom";
import PerimeterMap, { type Sensor } from "./PerimeterMap";
import "./PerimeterMap.css";

const sensors: Sensor[] = [
  { id: "S1", label: "D1", top: "6%", left: "18%", side: "north" },
  { id: "S2", label: "D2", top: "6%", left: "36%", side: "north" },
  { id: "S3", label: "D3", top: "6%", left: "54%", side: "north" },
  { id: "S4", label: "D4", top: "6%", left: "72%", side: "north" },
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

const recentEvents = [
  { id: 101, title: "Judesys šiaurinėje zonoje", triggered: ["D2"] },
  { id: 102, title: "Judesys rytinėje zonoje", triggered: ["D6", "D7"] },
  { id: 103, title: "Judesys pietinėje zonoje", triggered: ["D10", "D11", "D12"] },
];

function PerimeterMapPage() {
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
          <a href="#">Sensoriai</a>
          <a href="#">Įvykiai</a>
          <a href="#">Naudotojai</a>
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
            <h1>Perimetro žemėlapis</h1>
            <p>Sklypo vaizdas su namu ir davikliais išdėstytais palei visą perimetrą. (Demo variantas kol kas jis gyvena čia.)</p>
          </div>

          <div className="topbar-actions">
            <Link to="/dashboard" className="secondary-btn map-link-btn">Grįžti į suvestinę</Link>
          </div>
        </header>

        <div className="map-page-grid">
          <PerimeterMap
            sensors={sensors}
            title="Bendras teritorijos vaizdas"
            subtitle="Žalia spalva rodo aktyvius ir normalius daviklius. Įvykio žemėlapyje sužadinti davikliai pažymimi raudonai."
          />

          <section className="panel event-panel">
            <div className="panel-header">
              <h2>Pavyzdiniai įvykiai</h2>
              <span>Pasirink žemėlapį</span>
            </div>

            <div className="event-preview-list">
              {recentEvents.map((event) => (
                <Link key={event.id} to={`/events/${event.id}/map`} className="event-preview-card">
                  <strong>{event.title}</strong>
                  <p>Sužadinti davikliai: {event.triggered.join(", ")}</p>
                  <span>Atverti įvykio žemėlapį</span>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

export default PerimeterMapPage;
