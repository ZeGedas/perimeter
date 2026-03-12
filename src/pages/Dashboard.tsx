import { Link } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {
  const alerts = [
    { id: 1, sector: "Sektorius A", type: "Judesio aptikimas", time: "10:42", level: "Kritinis" },
    { id: 2, sector: "Sektorius C", type: "Tvoros vibracija", time: "10:31", level: "Vidutinis" },
    { id: 3, sector: "Sektorius D", type: "Ryšio sutrikimas", time: "10:18", level: "Žemas" },
  ];

  const sensors = [
    { name: "PIR-01", location: "Šiaurinė zona", status: "Aktyvus" },
    { name: "RAD-04", location: "Rytinis įėjimas", status: "Aktyvus" },
    { name: "FNC-02", location: "Pietinė tvora", status: "Įspėjimas" },
    { name: "LDR-03", location: "Vakarinis perimetras", status: "Neaktyvus" },
  ];

  return (
    <div className="dashboard-page">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="brand-badge">P</div>
          <div>
            <h2>PERIMETER</h2>
            <span>Security Platform</span>
          </div>
        </div>

        <nav className="sidebar-nav">
          <a className="active" href="/Dashboard">Pagrindinis</a>
          <a href="/perimeter-map">Perimetro žemėlapis</a>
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

      <main className="dashboard-content">
        <header className="topbar">
          <div>
            <h1>Perimetro stebėjimo suvestinė</h1>
            <p>Realaus laiko teritorijos saugumo stebėsena ir įvykių valdymas.</p>
          </div>

          <div className="topbar-actions">
            <button className="secondary-btn">Eksportuoti ataskaitą</button>
            <button className="primary-btn">Naujas incidentas</button>
          </div>
        </header>

        <section className="stats-grid">
          <div className="stat-card">
            <span className="stat-label">Aktyvūs įvykiai</span>
            <h3>12</h3>
            <p>+3 per paskutinę valandą</p>
          </div>

          <div className="stat-card">
            <span className="stat-label">Aktyvūs sensoriai</span>
            <h3>48</h3>
            <p>96% sistemos pasiekiamumas</p>
          </div>

          <div className="stat-card">
            <span className="stat-label">Stebimi sektoriai</span>
            <h3>8</h3>
            <p>2 sektoriai su padidinta rizika</p>
          </div>

          <div className="stat-card critical">
            <span className="stat-label">Kritiniai pranešimai</span>
            <h3>2</h3>
            <p>Reikalingas operatoriaus veiksmas</p>
          </div>
        </section>

        <section className="dashboard-grid">
          <div className="panel large-panel">
            <div className="panel-header">
              <h2>Perimetro zonų apžvalga</h2>
              <span>Atnaujinta prieš 12 sek.</span>
            </div>

            <div className="zone-grid">
              <div className="zone-card secure">
                <h3>Sektorius A</h3>
                <p>Stabili būsena</p>
              </div>
              <div className="zone-card warning">
                <h3>Sektorius B</h3>
                <p>Padidintas aktyvumas</p>
              </div>
              <div className="zone-card alert">
                <h3>Sektorius C</h3>
                <p>Reikalingas patikrinimas</p>
              </div>
              <div className="zone-card secure">
                <h3>Sektorius D</h3>
                <p>Stabili būsena</p>
              </div>
            </div>
          </div>

          <div className="panel">
            <div className="panel-header">
              <h2>Greiti veiksmai</h2>
            </div>

            <div className="action-list">
              <Link to="/perimeter-map" className="action-btn">Atidaryti perimetro žemėlapį</Link>
              <button className="action-btn">Peržiūrėti incidentus</button>
              <button className="action-btn">Aktyvuoti patruliavimą</button>
              <button className="action-btn">Generuoti dienos suvestinę</button>
            </div>
          </div>

          <div className="panel">
            <div className="panel-header">
              <h2>Naujausi įspėjimai</h2>
            </div>

            <div className="alert-list">
              {alerts.map((alert) => (
                <div className="alert-item" key={alert.id}>
                  <div>
                    <strong>{alert.type}</strong>
                    <p>{alert.sector}</p>
                  </div>
                  <div className="alert-meta">
                    <span className={`level ${alert.level.toLowerCase()}`}>{alert.level}</span>
                    <small>{alert.time}</small>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="panel">
            <div className="panel-header">
              <h2>Sensorių būsena</h2>
            </div>

            <div className="sensor-list">
              {sensors.map((sensor, index) => (
                <div className="sensor-item" key={index}>
                  <div>
                    <strong>{sensor.name}</strong>
                    <p>{sensor.location}</p>
                  </div>
                  <span
                    className={`sensor-status ${
                      sensor.status === "Aktyvus"
                        ? "ok"
                        : sensor.status === "Įspėjimas"
                        ? "warn"
                        : "off"
                    }`}
                  >
                    {sensor.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Dashboard;