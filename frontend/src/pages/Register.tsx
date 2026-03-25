import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

const API_URL = "http://localhost:3000";

function Register() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const parts = fullName.trim().split(" ");
    const vardas = parts[0] || "";
    const pavarde = parts.slice(1).join(" ") || "";

    try {
      const response = await fetch(`${API_URL}/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          vardas,
          pavarde,
          el_pastas: email,
          slaptazodis: password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Registracija nepavyko");
      }

      localStorage.setItem("token", data.access_token);
      localStorage.setItem("user", JSON.stringify(data.user));

      navigate("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Įvyko klaida");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-overlay"></div>

      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-badge">Perimetro apsaugos sistema</div>
          <h1>Registracija</h1>
          <p>Sukurkite naują paskyrą ir pradėkite naudotis sistema.</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="input-group">
            <label htmlFor="fullName">Vardas ir pavardė</label>
            <input
              id="fullName"
              type="text"
              placeholder="Įveskite vardą ir pavardę"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
            />
          </div>

          <div className="input-group">
            <label htmlFor="email">El. paštas</label>
            <input
              id="email"
              type="email"
              placeholder="pvz. vardas@imone.lt"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="input-group">
            <label htmlFor="password">Slaptažodis</label>
            <input
              id="password"
              type="password"
              placeholder="Sukurkite slaptažodį"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {error && <p style={{ color: "red", margin: 0 }}>{error}</p>}

          <button type="submit" className="primary-btn" disabled={loading}>
            {loading ? "Registruojama..." : "Registruotis"}
          </button>
        </form>

        <div className="auth-footer">
          <span>Jau turite paskyrą?</span>
          <Link to="/" className="register-link">
            Prisijungti
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Register;