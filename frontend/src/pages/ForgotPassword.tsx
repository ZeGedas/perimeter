import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

const API_URL = "http://localhost:3000";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("");
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/auth/forgot-password`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          el_pastas: email,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Nepavyko išsiųsti atkūrimo užklausos");
      }

      // Development shortcut: backend returns resetUrl
      /*if (data.resetUrl) {
        const url = new URL(data.resetUrl);
        const token = url.searchParams.get("token");

        if (token) {
          navigate(`/reset-password?token=${encodeURIComponent(token)}`);
          return;
        }
      }*/

      setStatus(data.message || "Patikrinkite savo el. paštą.");
    } catch (err) {
      setStatus(err instanceof Error ? err.message : "Įvyko klaida");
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
          <h1>Slaptažodžio atstatymas</h1>
          <p>Įveskite savo el. paštą. Toliau galėsite nustatyti naują slaptažodį.</p>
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

          {status && <p className="auth-status-message">{status}</p>}

          <button type="submit" className="primary-btn" disabled={loading}>
            {loading ? "Siunčiama..." : "Tęsti"}
          </button>
        </form>

        <div className="auth-footer auth-footer-stack">
          <span>Prisiminėte slaptažodį?</span>
          <Link to="/" className="register-link">
            Grįžti į prisijungimą
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;
