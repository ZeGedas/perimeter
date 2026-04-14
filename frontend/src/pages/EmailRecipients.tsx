import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Dashboard.css";
import "./EmailManagement.css";

const API_URL = "http://localhost:3000";

type Recipient = {
  id: number;
  name: string;
  email: string;
  role: string;
  isActive: boolean;
};

function EmailRecipients() {
  const navigate = useNavigate();

  const [recipients, setRecipients] = useState<Recipient[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("Stebėtojas");
  const [status, setStatus] = useState("");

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

  const loadRecipients = async () => {
    try {
      setStatus("");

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
      console.error("Klaida gaunant gavėjus:", err);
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

  useEffect(() => {
    loadRecipients();
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("");

    if (!validateForm()) {
      return;
    }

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

  const handleRemove = async (id: number) => {
    try {
      setStatus("");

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
      setStatus("");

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

  return (
    <div className="email-page">
      <main className="email-content">
        <header className="topbar">
          <div>
            <h1>El. pašto gavėjų valdymas</h1>
            <p>Tvarkykite kontaktus, kurie gauna sistemos pranešimus ir suvestines.</p>
          </div>
          <div className="topbar-actions">
            <button type="button" className="primary-btn" onClick={handleSendTest}>
              Siųsti bandomąjį laišką
            </button>
            <Link to="/settings" className="secondary-btn action-link">
              Atgal
            </Link>
          </div>
        </header>

        {status && <p className="email-status">{status}</p>}

        <section className="email-layout">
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
                          onClick={() => handleRemove(recipient.id)}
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
            <form className="email-form" onSubmit={handleAdd} noValidate>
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
        </section>
      </main>
    </div>
  );
}

export default EmailRecipients;