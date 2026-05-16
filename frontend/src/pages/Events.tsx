import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

const API_URL = "http://localhost:3000";

type EventItem = {
  id: number;
  title: string;
  territory: string;
  startTime: string | null;
  endTime: string | null;
  coordinates: string | null;
  status: "Aktyvus" | "Užbaigtas";
};

function Events() {
  const navigate = useNavigate();
  const [events, setEvents] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);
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

  const formatDateTime = (value: string | null) => {
    if (!value) return "-";
    return new Date(value).toLocaleString("lt-LT");
  };

  const loadEvents = async () => {
    try {
      setStatus("");
      setLoading(true);

      const response = await fetch(`${API_URL}/ivykis`, {
        headers: getAuthHeaders(),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          Array.isArray(data.message)
            ? data.message.join(", ")
            : data.message || "Nepavyko gauti įvykių",
        );
      }

      setEvents(Array.isArray(data) ? data : []);
    } catch (err) {
      setEvents([]);
      setStatus(err instanceof Error ? err.message : "Įvyko klaida");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEvents();
  }, []);

  return (
    <div className="dashboard-page">
      <main className="dashboard-content">
        <header className="topbar">
          <div>
            <h1>Įvykiai</h1>
            <p>Paskutiniai sistemoje užfiksuoti įvykiai.</p>
          </div>
        </header>

        {status && <p className="dashboard-status">{status}</p>}

        <section className="panel">
          <div className="panel-header">
            <h2>Įvykių sąrašas</h2>
            <span>{events.length} įvyk.</span>
          </div>

          {loading ? (
            <p className="dashboard-status">Kraunami įvykiai...</p>
          ) : (
            <div className="alert-list">
              {events.length > 0 ? (
                events.map((event) => (
                  <div className="alert-item" key={event.id}>
                    <div>
                      <strong>{event.title}</strong>
                      <p>{event.territory}</p>
                      {event.coordinates && <p>Koordinatės: {event.coordinates}</p>}
                    </div>

                    <div className="alert-meta">
                      {/* DB schemoje nėra level / kritiškumo lauko */}
                      {/* 
                      <span className={`level ${event.level}`}>
                        {event.level}
                      </span>
                      */}

                      <span
                        className={`sensor-status ${
                          event.status === "Aktyvus" ? "warn" : "ok"
                        }`}
                      >
                        {event.status}
                      </span>

                      <small>{formatDateTime(event.startTime)}</small>
                    </div>
                  </div>
                ))
              ) : (
                <p>Įvykių nerasta</p>
              )}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default Events;