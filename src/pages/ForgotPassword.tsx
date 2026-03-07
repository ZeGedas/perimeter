import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("PASSWORD_RESET_REQUEST:", email);
    navigate("/reset-password", { state: { email } });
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

          <button type="submit" className="primary-btn">
            Tęsti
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
