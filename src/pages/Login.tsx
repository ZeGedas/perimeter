import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    console.log("LOGIN:", email, password);

    navigate("/dashboard");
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

          <button type="submit" className="primary-btn">
            Prisijungti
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