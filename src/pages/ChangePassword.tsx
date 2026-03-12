import { useState } from "react";
import { NavLink } from "react-router-dom";
import "./Dashboard.css";
import "./Settings.css";

function ChangePassword() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (newPassword !== confirmPassword) {
      alert("Nauji slaptažodžiai nesutampa.");
      return;
    }

    console.log("CHANGE_PASSWORD:", currentPassword, newPassword);
    alert("Slaptažodis sėkmingai pakeistas.");

    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
  };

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
          <NavLink to="/dashboard">Pagrindinis</NavLink>
          <a href="#">Perimetro žemėlapis</a>
          <a href="#">Sensoriai</a>
          <a href="#">Įvykiai</a>
          <a href="#">Naudotojai</a>
          <NavLink to="/settings">Nustatymai</NavLink>
          <a href="/">Atsijungti</a>
        </nav>

        <div className="sidebar-footer">
          <div className="system-status online"></div>
          <span>Sistema aktyvi</span>
        </div>
      </aside>

      <main className="dashboard-content">
        <header className="topbar settings-topbar">
          <div>
            <h1>Slaptažodžio keitimas</h1>
            <p>Pakeiskite savo paskyros slaptažodį nustatymų lange.</p>
          </div>
        </header>

        <section className="settings-form-wrapper">
          <article className="panel settings-card settings-form-card">
            <div className="panel-header">
              <div>
                <h2>Saugumo nustatymai</h2>
                <span>Naudokite stiprų, unikalų slaptažodį</span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="auth-form compact-form">
              <div className="input-group">
                <label htmlFor="currentPassword">Dabartinis slaptažodis</label>
                <input
                  id="currentPassword"
                  type="password"
                  placeholder="Įveskite dabartinį slaptažodį"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                />
              </div>

              <div className="input-group">
                <label htmlFor="newPassword">Naujas slaptažodis</label>
                <input
                  id="newPassword"
                  type="password"
                  placeholder="Įveskite naują slaptažodį"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                />
              </div>

              <div className="input-group">
                <label htmlFor="confirmPassword">Pakartokite naują slaptažodį</label>
                <input
                  id="confirmPassword"
                  type="password"
                  placeholder="Pakartokite naują slaptažodį"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
              </div>

              <div className="settings-actions">
                <NavLink to="/settings" className="secondary-btn settings-link-btn ghost-btn">
                  Grįžti
                </NavLink>
                <button type="submit" className="primary-btn">
                  Išsaugoti pakeitimus
                </button>
              </div>
            </form>
          </article>
        </section>
      </main>
    </div>
  );
}

export default ChangePassword;
