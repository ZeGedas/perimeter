import { useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import "./Login.css";

function ResetPassword() {
  const navigate = useNavigate();
  const location = useLocation();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const email = useMemo(() => {
    return (location.state as { email?: string } | null)?.email ?? "naudotojas@imone.lt";
  }, [location.state]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Slaptažodžiai nesutampa.");
      return;
    }

    console.log("PASSWORD_RESET_CONFIRM:", email, password);
    navigate("/");
  };

  return (
    <div className="auth-page">
      <div className="auth-overlay"></div>

      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-badge">Perimetro apsaugos sistema</div>
          <h1>Naujas slaptažodis</h1>
          <p>
            Paskyrai <strong>{email}</strong> nustatykite naują slaptažodį.
          </p>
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

          <button type="submit" className="primary-btn">
            Išsaugoti naują slaptažodį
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
