import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import PerimeterMap, { type Sensor } from "./PerimeterMap";
import "./PerimeterMap.css";

function EventMapPage() {
  const { eventId } = useParams();
  const [event, setEvent] = useState<any>(null);
  const [sensors, setSensors] = useState<Sensor[]>([]);
  const [housePos, setHousePos] = useState({ top: "50%", left: "50%" });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const headers = {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    };

    // 1. Gauname įvykio duomenis
    fetch(`http://localhost:3000/ivykis/${eventId}`, { headers })
      .then((res) => res.json())
      .then((eventData) => {
        setEvent(eventData);

        // 2. Gauname teritoriją
        return fetch("http://localhost:3000/teritorija", { headers })
          .then((res) => res.json())
          .then((data) => {
            const latest = data[data.length - 1];
            setHousePos({
              top: latest.house_top || "50%",
              left: latest.house_left || "50%",
            });

            // NAUJA LOGIKA: Naudojame eventData vietoj event (kadangi event dar nebuvo nustatytas)
            const triggeredList =
              eventData.triggeredIds ||
              (eventData.fk_sensorius ? [eventData.fk_sensorius] : []);

            const formattedSensors = latest.sensoriai.map((s: any) => ({
              id: `S${s.sensoriausID}`,
              label: s.pavadinimas || `D${s.sensoriausID}`,
              top: s.top,
              left: s.left,
              side: s.side,
              // DABAR LYGINAME SU ATSIŲSTU ID IŠ BACKEND'O
              status:
                Number(s.sensoriausID) === Number(eventData.triggeredSensorId)
                  ? "triggered"
                  : "normal",
            }));
            setSensors(formattedSensors);
          });
      })
      .catch((err) => console.error("Klaida kraunant duomenis:", err))
      .finally(() => setIsLoading(false));
  }, [eventId]);

  if (isLoading) return <div>Kraunama...</div>;
  if (!event) return <div>Įvykis nerastas.</div>;

  return (
    <div className="map-layout">
      <main className="map-content">
        <header className="topbar">
          <div>
            <h1>Įvykio žemėlapis</h1>
            <p>
              {event.description ||
                "Detalus įvykio stebėjimas realiuoju laiku."}
            </p>
          </div>
          <div className="topbar-actions">
            <Link to="/perimeter-map" className="secondary-btn map-link-btn">
              Atgal į perimetro žemėlapį
            </Link>
          </div>
        </header>

        <div className="map-page-grid event-page-grid">
          <PerimeterMap
            sensors={sensors}
            housePos={housePos}
            title={event.title}
            subtitle={`Laikas: ${new Date(event.startTime).toLocaleString("lt-LT")}`}
          />

          <section className="panel event-panel">
            <div className="panel-header">
              <h2>Įvykio detalės</h2>
              <span>ID #{eventId}</span>
            </div>

            <div className="event-summary-card">
              <div className="summary-row">
                <span>Būsena</span>
                <strong
                  className={event.endTime ? "summary-done" : "summary-alert"}
                >
                  {event.endTime ? "Užbaigtas" : "Aktyvus"}
                </strong>
              </div>
              <div className="summary-row">
                <span>Teritorija</span>
                <strong>{event.territory || "Pagrindinis perimetras"}</strong>
              </div>
            </div>

            <div className="triggered-sensor-list">
              {sensors
                .filter((s) => s.status === "triggered")
                .map((s) => (
                  <div key={s.id} className="triggered-sensor-item">
                    <span className="triggered-dot"></span>
                    <div>
                      <strong>{s.label}</strong>
                      <p>Šis daviklis suveikė įvykio metu.</p>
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
