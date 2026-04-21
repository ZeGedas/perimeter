import "./Dashboard.css";

function Events() {
  const events = [
    {
      id: 1,
      title: "Judesio aptikimas",
      sector: "Sektorius A",
      time: "10:42",
      level: "kritinis",
    },
    {
      id: 2,
      title: "Tvoros vibracija",
      sector: "Sektorius C",
      time: "10:31",
      level: "vidutinis",
    },
  ];

  return (
    <div className="dashboard-page">
      <main className="dashboard-content">
        <header className="topbar">
          <div>
            <h1>Įvykiai</h1>
            <p>Paskutiniai sistemoje užfiksuoti įvykiai.</p>
          </div>
        </header>

        <section className="panel">
          <div className="panel-header">
            <h2>Įvykių sąrašas</h2>
          </div>

          <div className="alert-list">
            {events.map((event) => (
              <div className="alert-item" key={event.id}>
                <div>
                  <strong>{event.title}</strong>
                  <p>{event.sector}</p>
                </div>

                <div className="alert-meta">
                  <span className={`level ${event.level}`}>
                    {event.level === "kritinis"
                      ? "Kritinis"
                      : event.level === "vidutinis"
                      ? "Vidutinis"
                      : "Žemas"}
                  </span>
                  <small>{event.time}</small>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default Events;