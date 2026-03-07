import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

function Register() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    console.log("REGISTER:", fullName, email, password);

    navigate("/");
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

          <button type="submit" className="primary-btn">
            Registruotis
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