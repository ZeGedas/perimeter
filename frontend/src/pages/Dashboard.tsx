import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import "./Dashboard.css";

const API_URL = "http://localhost:3000";

type DashboardData = {
  stats: {
    activeEvents: number;
    activeSensors: number;
    territories: number;
  };
  latestEvents: {
    id: number;
    type: string;
    territory: string;
    time: string;
  }[];
  sensors: {
    id: number;
    name: string;
    location: string;
    status: string;
    battery: string;
  }[];
  territories: {
    id: number;
    name: string;
    status: "secure" | "warning" | "alert";
    description: string;
  }[];
};

function Dashboard() {
  const navigate = useNavigate();
  const [data, setData] = useState<DashboardData | null>(null);
  const [status, setStatus] = useState("");

  const getAuthHeaders = () => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/");
      throw new Error("Prisijungimo sesija nerasta");
    }

    return {
      Authorization: `Bearer ${token}`,
    };
  };

  const loadDashboard = async () => {
    try {
      setStatus("");

      const response = await fetch(`${API_URL}/dashboard/summary`, {
        headers: getAuthHeaders(),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          Array.isArray(result.message)
            ? result.message.join(", ")
            : result.message || "Nepavyko gauti suvestinės",
        );
      }

      const mappedData: DashboardData = {
        stats: result.stats,
        latestEvents: result.latestEvents,
        sensors: result.sensors.map((s: any) => ({
          id: s.id,
          name: s.name,
          location:
            s.top && s.left
              ? `Viršuje: ${s.top}, Kairėje: ${s.left}`
              : s.location,
          status: s.status,
          battery: s.battery,
        })),
        territories: result.territories,
      };

      setData(mappedData);
    } catch (err) {
      setStatus(err instanceof Error ? err.message : "Įvyko klaida");
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  return (
    <div className="dashboard-page">
      <main className="dashboard-content">
        <header className="topbar">
          <div>
            <h1>Perimetro stebėjimo suvestinė</h1>
            <p>
              Realaus laiko teritorijos saugumo stebėsena ir įvykių valdymas.
            </p>
          </div>

          <div className="topbar-actions">
            {/* DB schemoje nėra tiesioginio ataskaitos eksporto funkcionalumo */}
            {/* <button className="secondary-btn">Eksportuoti ataskaitą</button> */}

            {/* DB schemoje nėra atskiro "naujo incidento" kūrimo UI logikos */}
            {/* <button className="primary-btn">Naujas incidentas</button> */}
          </div>
        </header>

        {status && <p className="dashboard-status">{status}</p>}

        {!data ? (
          <p className="dashboard-status">Kraunama suvestinė...</p>
        ) : (
          <>
            <section className="stats-grid">
              <div className="stat-card">
                <span className="stat-label">Aktyvūs įvykiai</span>
                <h3>{data.stats.activeEvents}</h3>
                {/* DB neturi tiesioginio "per paskutinę valandą" agregato */}
                {/* <p>+3 per paskutinę valandą</p> */}
                <p>Neužbaigti įvykiai sistemoje</p>
              </div>

              <div className="stat-card">
                <span className="stat-label">Aktyvūs sensoriai</span>
                <h3>{data.stats.activeSensors}</h3>
                {/* DB neturi tiesioginio pasiekiamumo procento */}
                {/* <p>96% sistemos pasiekiamumas</p> */}
                <p>Sensoriai su statusu „aktyvus“</p>
              </div>

              <div className="stat-card">
                <span className="stat-label">Stebimos teritorijos</span>
                <h3>{data.stats.territories}</h3>
                {/* DB neturi atskiro „padidintos rizikos sektorių“ skaitiklio */}
                {/* <p>2 sektoriai su padidinta rizika</p> */}
                <p>Teritorijos</p>
              </div>

              {/*<div className="stat-card critical">
                <span className="stat-label">Kritiniai pranešimai</span>
                <h3>-</h3>
                <p>Kritiškumo lygis nesaugomas DB</p>
              </div>*/}
            </section>

            <section className="dashboard-grid">
              <div className="panel large-panel">
                <div className="panel-header">
                  <h2>Perimetro zonų apžvalga</h2>
                  <span>Pagal teritorijų sensorių būseną</span>
                </div>

                <div className="zone-grid">
                  {data.territories.length > 0 ? (
                    data.territories.map((territory) => (
                      <div
                        className={`zone-card ${territory.status}`}
                        key={territory.id}
                      >
                        <h3>{territory.name}</h3>
                        <p>{territory.description}</p>
                      </div>
                    ))
                  ) : (
                    <p>Teritorijų nerasta</p>
                  )}
                </div>
              </div>

              <div className="panel">
                <div className="panel-header">
                  <h2>Greiti veiksmai</h2>
                </div>

                <div className="action-list">
                  <Link to="/perimeter-map" className="action-btn">
                    Atidaryti perimetro žemėlapį
                  </Link>

                  {/* Šie veiksmai kol kas neturi aiškaus backend funkcionalumo */}
                  {/* <button className="action-btn">Peržiūrėti incidentus</button> */}
                  {/* <button className="action-btn">Aktyvuoti patruliavimą</button> */}
                  {/* <button className="action-btn">Generuoti dienos suvestinę</button> */}
                </div>
              </div>

              <div className="panel">
                <div className="panel-header">
                  <h2>Naujausi įspėjimai</h2>
                </div>

                <div className="alert-list">
                  {data.latestEvents.length > 0 ? (
                    data.latestEvents.map((event) => (
                      <div className="alert-item" key={event.id}>
                        <div>
                          <strong>{event.type}</strong>
                          <p>{event.territory}</p>
                        </div>
                        <div className="alert-meta">
                          {/* DB schemoje nėra įvykio severity/level lauko */}
                          {/* <span className={`level ${event.level.toLowerCase()}`}>{event.level}</span> */}
                          <small>{event.time}</small>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p>Įvykių nerasta</p>
                  )}
                </div>
              </div>

              <div className="panel">
                <div className="panel-header">
                  <h2>Sensorių būsena</h2>
                </div>

                <div className="sensor-list">
                  {data.sensors.length > 0 ? (
                    data.sensors.map((sensor) => (
                      <div className="sensor-item" key={sensor.id}>
                        <div>
                          <strong>{sensor.name}</strong>
                          <p>{sensor.location}</p>
                          <small
                            style={{ color: sensor.battery ? "#666" : "#999" }}
                          >
                            Baterija:{" "}
                            {sensor.battery ? `${sensor.battery}%` : "N/A"}
                          </small>
                        </div>
                        <span
                          className={`sensor-status ${
                            sensor.status.toLowerCase() === "aktyvus"
                              ? "ok"
                              : sensor.status.toLowerCase() === "sužadintas"
                                ? "warn"
                                : "off"
                          }`}
                        >
                          {sensor.status}
                        </span>
                      </div>
                    ))
                  ) : (
                    <p>Sensorių nerasta</p>
                  )}
                </div>
              </div>
            </section>
          </>
        )}
      </main>
    </div>
  );
}

export default Dashboard;
