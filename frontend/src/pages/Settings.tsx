import { NavLink } from "react-router-dom";
import "./Dashboard.css";
import "./Settings.css";

function Settings() {
  return (
    <div className="dashboard-page">
      <main className="dashboard-content">
        <header className="topbar settings-topbar">
          <div>
            <h1>Nustatymai</h1>
            <p>Valdykite paskyros, saugumo ir sistemos nustatymus vienoje vietoje.</p>
          </div>
        </header>

        <section className="settings-grid">
          <article className="panel settings-card">
            <div className="panel-header">
              <div>
                <h2>Paskyros saugumas</h2>
                <span>Atnaujinkite prisijungimo informaciją ir apsaugos parametrus</span>
              </div>
            </div>

            <div className="settings-list">
              <div className="settings-item">
                <div>
                  <strong>Slaptažodis</strong>
                  <p>Paskutinį kartą keistas prieš 42 dienas.</p>
                </div>
                <NavLink to="/settings/change-password" className="settings-link-btn">
                  Keisti slaptažodį
                </NavLink>
              </div>
            </div>
          </article>

          <article className="panel settings-card">
            <div className="panel-header">
              <div>
                <h2>El. pašto valdymas</h2>
                <span>Valdykite gavėjus</span>
              </div>
            </div>

            <div className="settings-list">
              <div className="settings-item">
                <div>
                  <strong>El. pašto nustatymai</strong>
                  <p></p>
                </div>
                <NavLink to="/email-management/recipients" className="settings-link-btn">
                  Atidaryti
                </NavLink>
              </div>
            </div>
          </article>

          <article className="panel settings-card">
            <div className="panel-header">
              <div>
                <h2>Profilio informacija</h2>
                <span>Pagrindiniai naudotojo paskyros duomenys</span>
              </div>
            </div>

            <div className="profile-summary">
              <div>
                <span>Vardas</span>
                <strong>Jonas Jonaitis</strong>
              </div>
              <div>
                <span>El. paštas</span>
                <strong>jonas.jonaitis@imone.lt</strong>
              </div>
              <div>
                <span>Rolė</span>
                <strong>Administratorius</strong>
              </div>
            </div>
          </article>
        </section>
      </main>
    </div>
  );
}

export default Settings;
