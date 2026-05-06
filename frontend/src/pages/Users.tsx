import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Dashboard.css";
import "./EmailManagement.css";
import "./Users.css";

const API_URL = "http://localhost:3000";

interface Naudotojas {
  vartotojoID: number;
  vardas: string;
  pavarde: string;
  el_pastas: string;
  role?: {
    pavadinimas: string;
  };
}

type Recipient = {
  id: number;
  name: string;
  email: string;
  role: string;
  isActive: boolean;
};

function Users() {

  const navigate = useNavigate();

  const users = [
    {
      id: 1,
      name: "Jonas Jonaitis",
      email: "jonas.jonaitis@imone.lt",
      role: "Administratorius",
      status: "Aktyvus",
      lastLogin: "Šiandien, 10:24",
    },
    {
      id: 2,
      name: "Petras Petrauskas",
      email: "petras.petrauskas@imone.lt",
      role: "Operatorius",
      status: "Aktyvus",
      lastLogin: "Vakar, 18:12",
    },
    {
      id: 3,
      name: "Aistė Kazlauskaitė",
      email: "aiste.kazlauskaite@imone.lt",
      role: "Stebėtojas",
      status: "Laukia patvirtinimo",
      lastLogin: "Dar neprisijungė",
    },
    {
      id: 4,
      name: "Mantas Paulauskas",
      email: "mantas.paulauskas@imone.lt",
      role: "Technikas",
      status: "Neaktyvus",
      lastLogin: "2026-04-18, 09:05",
    },
  ];

  const activeUsers = users.filter((user) => user.status === "Aktyvus").length;
  const pendingUsers = users.filter((user) => user.status === "Laukia patvirtinimo").length;

  const [user, setUser] = useState<Naudotojas | null>(null);
  const [profileLoading, setProfileLoading] = useState(true);
  const [status, setStatus] = useState("");

  const [recipients, setRecipients] = useState<Recipient[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("Stebėtojas");

  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    role?: string;
  }>({});

  const getAuthHeaders = (includeJson = false) => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/");
      throw new Error("Prisijungimo sesija nerasta");
    }

    return {
      ...(includeJson ? { "Content-Type": "application/json" } : {}),
      Authorization: `Bearer ${token}`,
    };
  };

  const loadProfile = async () => {
    try {
      const response = await fetch(`${API_URL}/naudotojas/profilis`, {
        method: "GET",
        headers: getAuthHeaders(true),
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
      setStatus(err.message || "Sistemos klaida jungiantis prie profilio.");
    } finally {
      setProfileLoading(false);
    }
  };

  const loadRecipients = async () => {
    try {
      const response = await fetch(`${API_URL}/email-recipients`, {
        headers: getAuthHeaders(),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          Array.isArray(data.message) ? data.message.join(", ") : data.message || "Nepavyko gauti gavėjų",
        );
      }

      setRecipients(Array.isArray(data) ? data : []);
    } catch (err) {
      setRecipients([]);
      setStatus(err instanceof Error ? err.message : "Įvyko klaida");
    }
  };

  const validateForm = () => {
    const newErrors: {
      name?: string;
      email?: string;
      role?: string;
    } = {};

    if (!name.trim()) {
      newErrors.name = "Įveskite vardą arba grupės pavadinimą.";
    }

    if (!email.trim()) {
      newErrors.email = "Įveskite el. pašto adresą.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Įveskite teisingą el. pašto adresą.";
    }

    if (!role.trim()) {
      newErrors.role = "Pasirinkite rolę.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleAddRecipient = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("");

    if (!validateForm()) return;

    try {
      const response = await fetch(`${API_URL}/email-recipients`, {
        method: "POST",
        headers: getAuthHeaders(true),
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim().toLowerCase(),
          role,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          Array.isArray(data.message) ? data.message.join(", ") : data.message || "Nepavyko išsaugoti gavėjo",
        );
      }

      setName("");
      setEmail("");
      setRole("Stebėtojas");
      setErrors({});
      setStatus("Gavėjas išsaugotas");
      loadRecipients();
    } catch (err) {
      setStatus(err instanceof Error ? err.message : "Įvyko klaida");
    }
  };

  const handleRemoveRecipient = async (id: number) => {
    try {
      const response = await fetch(`${API_URL}/email-recipients/${id}`, {
        method: "DELETE",
        headers: getAuthHeaders(),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          Array.isArray(data.message) ? data.message.join(", ") : data.message || "Nepavyko pašalinti gavėjo",
        );
      }

      setStatus("Gavėjas pašalintas");
      loadRecipients();
    } catch (err) {
      setStatus(err instanceof Error ? err.message : "Įvyko klaida");
    }
  };

  const handleSendTest = async () => {
    try {
      const response = await fetch(`${API_URL}/notifications/test-email`, {
        method: "POST",
        headers: getAuthHeaders(true),
        body: JSON.stringify({}),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          Array.isArray(data.message) ? data.message.join(", ") : data.message || "Nepavyko išsiųsti el. laiško",
        );
      }

      setStatus(data.message || "Bandomasis laiškas išsiųstas");
    } catch (err) {
      setStatus(err instanceof Error ? err.message : "Įvyko klaida");
    }
  };

  useEffect(() => {
    loadProfile();
    loadRecipients();
  }, []);
return (
    <div className="dashboard-page">
      <main className="dashboard-content">
        <header className="topbar">
          <div>
            <h1>Naudotojai</h1>
            <p>Naudotojų informacija, profilio peržiūra ir el. pašto gavėjų valdymas vienoje vietoje.</p>
          </div>

          {/*<div className="topbar-actions">
            <button className="secondary-btn" type="button">
              Eksportuoti sąrašą
            </button>
            <button className="primary-btn" type="button">
              Pakviesti naudotoją
            </button>
          </div>*/}
        </header>

        {/*<section className="stats-grid">
          <div className="stat-card">
            <span className="stat-label">Visi naudotojai</span>
            <h3>{users.length}</h3>
            <p>Sistemoje užregistruotos paskyros</p>
          </div>

          <div className="stat-card">
            <span className="stat-label">Aktyvūs</span>
            <h3>{activeUsers}</h3>
            <p>Gali prisijungti prie platformos</p>
          </div>

          <div className="stat-card">
            <span className="stat-label">Laukia patvirtinimo</span>
            <h3>{pendingUsers}</h3>
            <p>Reikalingas administratoriaus veiksmas</p>
          </div>

          <div className="stat-card critical">
            <span className="stat-label">Neaktyvūs</span>
            <h3>{users.length - activeUsers - pendingUsers}</h3>
            <p>Prieiga šiuo metu apribota</p>
          </div>
        </section>*/}

        {/*<section className="email-layout users-layout">
          <div className="email-table-card users-table-card">
            <div className="panel-header">
              <h2>Naudotojų sąrašas</h2>
            </div>

            <div className="users-table-wrap">
              <table className="email-table users-table">
                <thead>
                  <tr>
                    <th>Vardas</th>
                    <th>El. paštas</th>
                    <th>Rolė</th>
                    <th>Būsena</th>
                    <th>Paskutinis prisijungimas</th>
                    <th>Veiksmas</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((userItem) => (
                    <tr key={userItem.id}>
                      <td>{userItem.name}</td>
                      <td>{userItem.email}</td>
                      <td>{userItem.role}</td>
                      <td className="users-status-cell">
                        <span
                          className={`sensor-status users-status ${
                            userItem.status === "Aktyvus"
                              ? "ok"
                              : userItem.status === "Laukia patvirtinimo"
                              ? "warn"
                              : "off"
                          }`}
                        >
                          {userItem.status}
                        </span>
                      </td>
                      <td>{userItem.lastLogin}</td>
                      <td>
                        <button
                          type="button"
                          className="remove-recipient-btn"
                          disabled={userItem.role === "Administratorius"}
                          onClick={() => console.log("USER_DEACTIVATE:", userItem.email)}
                        >
                          {userItem.role === "Administratorius" ? "Apsaugotas" : "Išjungti"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="email-form-card users-form-card">
            <h2>Naujas naudotojas</h2>
            <form className="email-form" onSubmit={(event) => event.preventDefault()}>
              <div>
                <label htmlFor="userName">Vardas ir pavardė</label>
                <input id="userName" type="text" placeholder="Pvz. Vardenis Pavardenis" />
              </div>

              <div>
                <label htmlFor="userEmail">El. pašto adresas</label>
                <input id="userEmail" type="email" placeholder="pvz. vardas@imone.lt" />
              </div>

              <div>
                <label htmlFor="userRole">Rolė</label>
                <select id="userRole" defaultValue="">
                  <option value="" disabled>
                    Pasirinkite rolę
                  </option>
                  <option>Administratorius</option>
                  <option>Operatorius</option>
                  <option>Technikas</option>
                  <option>Stebėtojas</option>
                </select>
              </div>

              <div className="form-actions">
                <button type="submit" className="primary-btn">
                  Sukurti kvietimą
                </button>
              </div>
            </form>
          </div>
        </section>*/}

        <section className="email-layout users-bottom-layout">
          <article className="panel email-table-card">
            <div className="panel-header">
              <div>
                <h2>Profilio informacija</h2>
                <span>Pagrindiniai prisijungusio naudotojo duomenys</span>
              </div>
            </div>

            {profileLoading ? (
              <p>Kraunama paskyros informacija...</p>
            ) : (
              <div className="profile-summary">
                <div>
                  <span>Vardas ir pavardė</span>
                  <strong>{user ? `${user.vardas} ${user.pavarde}` : "Nėra duomenų"}</strong>
                </div>
                <div>
                  <span>El. paštas</span>
                  <strong>{user?.el_pastas || "Nėra duomenų"}</strong>
                </div>
                <div>
                  <span>Rolė</span>
                  <span
                    className="sensor-status ok"
                    style={{ display: "inline-block", marginTop: "5px" }}
                  >
                    {user?.role?.pavadinimas || "Naudotojas"}
                  </span>
                </div>
                <div>
                  <span>Vartotojo ID</span>
                  <p style={{ fontSize: "0.8rem", color: "#94a3b8" }}>
                    #{user?.vartotojoID || "N/A"}
                  </p>
                </div>
              </div>
            )}
          </article>

          <article className="panel email-table-card">
            <div className="panel-header">
              <div>
                <h2>El. pašto valdymas</h2>
                <span>Tvarkykite gavėjus, kurie gauna sistemos pranešimus</span>
              </div>

              <button type="button" className="primary-btn" onClick={handleSendTest}>
                Siųsti bandomąjį laišką
              </button>
            </div>

            {status && <p className="email-status">{status}</p>}

            <div className="email-layout">
              <div className="email-table-card">
                <h2>Esami gavėjai</h2>
                <table className="email-table">
                  <thead>
                    <tr>
                      <th>Vardas</th>
                      <th>El. paštas</th>
                      <th>Rolė</th>
                      <th>Veiksmas</th>
                    </tr>
                  </thead>
                  <tbody>
                    {Array.isArray(recipients) && recipients.length > 0 ? (
                      recipients.map((recipient) => (
                        <tr key={recipient.id}>
                          <td>{recipient.name}</td>
                          <td>{recipient.email}</td>
                          <td>{recipient.role}</td>
                          <td>
                            <button
                              type="button"
                              className="remove-recipient-btn"
                              onClick={() => handleRemoveRecipient(recipient.id)}
                            >
                              Pašalinti
                            </button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={4}>Gavėjų nerasta</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              <div className="email-form-card">
                <h2>Naujas gavėjas</h2>
                <form className="email-form" onSubmit={handleAddRecipient} noValidate>
                  <div>
                    <label htmlFor="recipientName">Vardas / grupė</label>
                    <input
                      id="recipientName"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className={errors.name ? "input-error" : ""}
                      placeholder="Pvz. Jonas Jonaitis"
                    />
                    {errors.name && <p className="field-error">{errors.name}</p>}
                  </div>

                  <div>
                    <label htmlFor="recipientEmail">El. pašto adresas</label>
                    <input
                      id="recipientEmail"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={errors.email ? "input-error" : ""}
                      placeholder="pvz. pavizdys@gmail.com"
                    />
                    {errors.email && <p className="field-error">{errors.email}</p>}
                  </div>

                  <div>
                    <label htmlFor="recipientRole">Rolė</label>
                    <select
                      id="recipientRole"
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      className={errors.role ? "input-error" : ""}
                    >
                      <option value="" disabled>
                        Pasirinkite rolę
                      </option>
                      <option value="Administratorius">Administratorius</option>
                      <option value="Stebėtojas">Stebėtojas</option>
                    </select>
                    {errors.role && <p className="field-error">{errors.role}</p>}
                  </div>

                  <div className="form-actions">
                    <button type="submit" className="primary-btn">
                      Išsaugoti gavėją
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </article>
        </section>
      </main>
    </div>
  );
}

export default Users;
