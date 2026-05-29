import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import PerimeterMap, { type Sensor } from "./PerimeterMap";
import { DroneFeed } from "./DroneFeed";
import "./PerimeterMap.css";

function EventMapPage() {
  const { eventId } = useParams();
  const [event, setEvent] = useState<any>(null);
  const [sensors, setSensors] = useState<Sensor[]>([]);
  const [housePos, setHousePos] = useState({ top: "50%", left: "50%" });
  const [isLoading, setIsLoading] = useState(true);
  const [coordinates, setCoordinates] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const headers = {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    };

    // 1. Get event data
    fetch(`http://localhost:3000/ivykis/${eventId}`, { headers })
      .then((res) => res.json())
      .then((eventData) => {
        setEvent(eventData);
        
        // Parse coordinates if available
        if (eventData.coordinates) {
          const parts = eventData.coordinates.split(/[ ,]+/);
          if (parts.length >= 2) {
            const x = parseFloat(parts[0]);
            const y = parseFloat(parts[1]);
            if (!isNaN(x) && !isNaN(y)) {
              setCoordinates({ x, y });
            }
          }
        }

        // 2. Get territory data
        return fetch("http://localhost:3000/teritorija", { headers })
          .then((res) => res.json())
          .then((data) => {
            const latest = data[data.length - 1];
            setHousePos({
              top: latest.house_top || "50%",
              left: latest.house_left || "50%",
            });

            const triggeredList =
              eventData.triggeredIds ||
              (eventData.fk_sensorius ? [eventData.fk_sensorius] : []);

            const formattedSensors = latest.sensoriai.map((s: any) => ({
              id: `S${s.sensoriausID}`,
              label: s.pavadinimas || `D${s.sensoriausID}`,
              top: s.top,
              left: s.left,
              side: s.side,
              status:
                Number(s.sensoriausID) === Number(eventData.triggeredSensorId)
                  ? "triggered"
                  : "normal",
            }));
            setSensors(formattedSensors);
          });
      })
      .catch((err) => console.error("Error loading data:", err))
      .finally(() => setIsLoading(false));
  }, [eventId]);

  const handleFlightComplete = (newEventId?: number) => {
    console.log("Flight completed for event:", newEventId || eventId);
    // Refresh event data if needed
    window.location.reload();
  };

  if (isLoading) return <div className="loading-screen">Loading event data...</div>;
  if (!event) return <div className="error-screen">Event not found.</div>;

  return (
    <div className="split-view-layout">
      {/* Left Side - Drone Video Feed */}
      <div className="split-left">
        <div className="split-header">
          <h2>Tiesioginė drono transliacija</h2>
          <div className="event-info-badge">
            <span className="event-status-badge">
              {event.endTime ? "Completed" : "Active"}
            </span>
            <span className="event-id-badge">Event #{eventId}</span>
          </div>
        </div>
        <DroneFeed 
          eventId={parseInt(eventId!)}
          coordinates={coordinates}
          onFlightComplete={handleFlightComplete}
          autoCreateEvent={false}
        />
      </div>

      {/* Right Side - Map and Event Details */}
      <div className="split-right">
        <div className="split-header">
          <h2>Perimetro žemėlapis ir įvykio detalės</h2>
          <Link to="/perimeter-map" className="secondary-btn">
            Grįžti į žemėlapį
          </Link>
        </div>
        
        <div className="split-content">
          {/* Map Section */}
          <div className="map-section">
            <PerimeterMap
              sensors={sensors}
              housePos={housePos}
              title={event.title}
              subtitle={`Time: ${new Date(event.startTime).toLocaleString("lt-LT")}`}
            />
          </div>

          {/* Event Details Section */}
          <div className="event-details-section">
            <div className="event-summary-card">
              <h3>Įvykio detalės</h3>
              <div className="summary-row">
                <span>Statusas</span>
                <strong className={event.endTime ? "summary-done" : "summary-alert"}>
                  {event.endTime ? "Užbaigtas" : "Aktyvus"}
                </strong>
              </div>
              <div className="summary-row">
                <span>Teritorija</span>
                <strong>{event.territory || "Main Perimeter"}</strong>
              </div>
              {coordinates && (
                <div className="summary-row">
                  <span>Koordinatės</span>
                  <strong>({coordinates.x}, {coordinates.y})</strong>
                </div>
              )}
              <div className="summary-row">
                <span>Pradžios laikas</span>
                <strong>{new Date(event.startTime).toLocaleString("lt-LT")}</strong>
              </div>
              {event.endTime && (
                <div className="summary-row">
                  <span>Pabaigos laikas</span>
                  <strong>{new Date(event.endTime).toLocaleString("lt-LT")}</strong>
                </div>
              )}
            </div>

            <div className="triggered-sensor-list">
              <h3>Suaktyvinti sensoriai</h3>
              {sensors.filter((s) => s.status === "triggered").length > 0 ? (
                sensors
                  .filter((s) => s.status === "triggered")
                  .map((s) => (
                    <div key={s.id} className="triggered-sensor-item">
                      <span className="triggered-dot"></span>
                      <div>
                        <strong>{s.label}</strong>
                        <p>Šis sensorius buvo suaktyvintas įvykio metu.</p>
                      </div>
                    </div>
                  ))
              ) : (
                <p className="no-sensors">Nėra suaktyvintų sensorių šiam įvykiui.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EventMapPage;