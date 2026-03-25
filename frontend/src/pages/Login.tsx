import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

const API_URL = "http://localhost:3000";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          el_pastas: email,
          slaptazodis: password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Prisijungti nepavyko");
      }

      localStorage.setItem("token", data.access_token);
      localStorage.setItem("user", JSON.stringify(data.user));

      navigate("/dashboard");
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
          <h1>Prisijungimas</h1>
          <p>Prisijunkite prie sistemos naudodami savo el. paštą ir slaptažodį.</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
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
            <div className="label-row">
              <label htmlFor="password">Slaptažodis</label>
              <a href="/forgot-password" className="forgot-link">Pamiršote?</a>
            </div>
            <input
              id="password"
              type="password"
              placeholder="Įveskite slaptažodį"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {error && <p style={{ color: "red", margin: 0 }}>{error}</p>}

          <button type="submit" className="primary-btn" disabled={loading}>
            {loading ? "Jungiama..." : "Prisijungti"}
          </button>
        </form>

        <div className="auth-footer">
          <span>Neturite paskyros?</span>
          <Link to="/register" className="register-link">
            Registruotis
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Login;