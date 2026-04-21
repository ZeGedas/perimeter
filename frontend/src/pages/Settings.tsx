import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import "./Dashboard.css";
import "./Settings.css";

// Interfeisas pagal tavo Entity laukus
interface Naudotojas {
  vartotojoID: number;
  vardas: string;
  pavarde: string;
  el_pastas: string;
  role?: {
    pavadinimas: string;
  };
}

function Settings() {
  const [user, setUser] = useState<Naudotojas | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  // Pagal tavo pavyzdį: funkciją headeriams gauti
  const getAuthHeader = () => {
    const token = localStorage.getItem("token");
    return {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };
  };

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await fetch("http://localhost:3000/naudotojas/profilis", {
          method: "GET",
          headers: getAuthHeader(),
        });

        if (response.status === 401) {
          throw new Error("Sesija pasibaigė. Prašome prisijungti iš naujo.");
        }

        if (!response.ok) {
          throw new Error("Nepavyko užkrauti profilio duomenų.");
        }

        const data = await response.json();
        setUser(data);
      } catch (err: any) {
        setErrorMessage(err.message || "Sistemos klaida jungiantis prie profilio.");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading) {
    return (
      <div className="dashboard-page" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <p>Kraunama paskyros informacija...</p>
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      <main className="dashboard-content">
        <header className="topbar settings-topbar">
          <div>
            <h1>Nustatymai</h1>
            <p>Valdykite paskyros, saugumo ir sistemos nustatymus vienoje vietoje.</p>
          </div>
        </header>

        {errorMessage && (
          <div className="status-msg error" style={{ margin: "20px" }}>
            {errorMessage}
          </div>
        )}

        <section className="settings-grid">
          {/* Paskyros saugumas */}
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
                  <p>Keiskite savo prisijungimo slaptažodį.</p>
                </div>
                <NavLink to="/settings/change-password" className="settings-link-btn">
                  Keisti slaptažodį
                </NavLink>
              </div>
            </div>
          </article>

          {/* El. pašto valdymas */}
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
                  <p>Sistemos pranešimų nustatymai.</p>
                </div>
                <NavLink to="/email-management/recipients" className="settings-link-btn">
                  Atidaryti
                </NavLink>
              </div>
            </div>
          </article>

          {/* Profilio informacija - DINAMINĖ DALIS */}
          <article className="panel settings-card">
            <div className="panel-header">
              <div>
                <h2>Profilio informacija</h2>
                <span>Pagrindiniai naudotojo paskyros duomenys</span>
              </div>
            </div>

            <div className="profile-summary">
              <div>
                <span>Vardas ir Pavardė</span>
                <strong>{user ? `${user.vardas} ${user.pavarde}` : "Nėra duomenų"}</strong>
              </div>
              <div>
                <span>El. paštas</span>
                <strong>{user?.el_pastas || "Nėra duomenų"}</strong>
              </div>
              <div>
                <span>Rolė</span>
                <span className="sensor-status ok" style={{ display: 'inline-block', marginTop: '5px' }}>
                  {user?.role?.pavadinimas || "Naudotojas"}
                </span>
              </div>
              <div>
                <span>Vartotojo ID</span>
                <p style={{ fontSize: '0.8rem', color: '#666' }}>#{user?.vartotojoID || "N/A"}</p>
              </div>
            </div>
          </article>
        </section>
      </main>
    </div>
  );
}

export default Settings;