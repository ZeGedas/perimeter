import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import "./Login.css";

const API_URL = "http://localhost:3000";

function ResetPassword() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("");

    if (!token) {
      setStatus("Nerastas slaptažodžio atkūrimo žetonas.");
      return;
    }

    if (password !== confirmPassword) {
      setStatus("Slaptažodžiai nesutampa.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/auth/reset-password`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          token,
          newPassword: password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Nepavyko atnaujinti slaptažodžio");
      }

      setStatus("Slaptažodis sėkmingai pakeistas. Nukreipiama...");

      setTimeout(() => {
        navigate("/");
      }, 1500);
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
          <h1>Naujas slaptažodis</h1>
          <p>Nustatykite naują slaptažodį savo paskyrai.</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="input-group">
            <label htmlFor="password">Naujas slaptažodis</label>
            <input
              id="password"
              type="password"
              placeholder="Įveskite naują slaptažodį"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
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

          {status && <p className="auth-status-message">{status}</p>}

          <button type="submit" className="primary-btn" disabled={loading}>
            {loading ? "Saugoma..." : "Išsaugoti naują slaptažodį"}
          </button>
        </form>

        <div className="auth-footer auth-footer-stack">
          <span>Nenorite tęsti?</span>
          <Link to="/" className="register-link">
            Grįžti į prisijungimą
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ResetPassword;
