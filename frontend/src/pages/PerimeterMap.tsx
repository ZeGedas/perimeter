import "./PerimeterMap.css";

export type SensorStatus = "normal" | "triggered";

export type Sensor = {
  tuyaDeviceId: any;
  id: string;
  label: string;
  top: string;
  left: string;
  side: "north" | "east" | "south" | "west";
  status?: SensorStatus;
};

type PerimeterMapProps = {
  sensors: Sensor[];
  title?: string;
  subtitle?: string;
  housePos?: { top: string; left: string };
};

function PerimeterMap({
  sensors,
  title,
  subtitle,
  housePos,
}: PerimeterMapProps) {
  return (
    <section className="map-panel">
      {(title || subtitle) && (
        <div className="map-panel-header">
          {title && <h2>{title}</h2>}
          {subtitle && <p>{subtitle}</p>}
        </div>
      )}

      <div className="site-map-card">
        <div className="site-map-surface">
          <div className="perimeter-border"></div>
          <div
            className="house-core"
            style={{
              top: housePos?.top || "50%",
              left: housePos?.left || "50%",
            }}
          >
            <span className="house-label">Namas</span>
          </div>

          {sensors.map((sensor) => (
            <div
              key={sensor.id}
              className={`sensor-point ${sensor.side} ${sensor.status === "triggered" ? "triggered" : "normal"}`}
              style={{ top: sensor.top, left: sensor.left }}
              title={`${sensor.label}${sensor.status === "triggered" ? " • Sužadintas" : " • Norma"}`}
            >
              <span className="sensor-dot"></span>
              <span className="sensor-label">{sensor.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default PerimeterMap;
