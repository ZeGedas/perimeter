import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "./Dashboard.css";
import "./Settings.css";

const API_URL = "http://localhost:3000";

function ChangePassword() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (newPassword !== confirmPassword) {
      alert("Nauji slaptažodžiai nesutampa.");
      return;
    }

    const token = localStorage.getItem("token");

    if (!token) {
      setError("Jūs nesate prisijungęs.");
      return;
    }

    setLoading(true);

try {
      const response = await fetch(`${API_URL}/auth/change-password`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          currentPassword,
          newPassword,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Nepavyko pakeisti slaptažodžio");
      }

      alert("Slaptažodis sėkmingai pakeistas.");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      navigate("/settings");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Įvyko klaida");
    } finally {
      setLoading(false);
    }
    //console.log("CHANGE_PASSWORD:", currentPassword, newPassword);
    //alert("Slaptažodis sėkmingai pakeistas.");

    //setCurrentPassword("");
    //setNewPassword("");
    //setConfirmPassword("");
  };

  return (
    <div className="dashboard-page">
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

              {error && <p style={{ color: "red", margin: 0 }}>{error}</p>}

              <div className="settings-actions">
                <NavLink to="/settings" className="secondary-btn settings-link-btn ghost-btn">
                  Grįžti
                </NavLink>
                <button type="submit" className="primary-btn" disabled={loading}>
                  {loading ? "Saugoma..." : "Išsaugoti pakeitimus"}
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
