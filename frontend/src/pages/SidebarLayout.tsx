import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import "./SidebarLayout.css";

interface Props {
  children: React.ReactNode;
}

function SidebarLayout({ children }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const toggleSidebar = () => setIsOpen(!isOpen);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div className="layout-container">
      {/* (Hamburger) */}
      <button className="mobile-toggle" onClick={toggleSidebar}>
        {isOpen ? "✕" : "☰"}
      </button>

      {isOpen && <div className="sidebar-overlay" onClick={toggleSidebar}></div>}

      <aside className={`sidebar ${isOpen ? "open" : ""}`}>
        <div className="sidebar-brand">
          <div className="brand-badge">P</div>
          <div>
            <h2>PERIMETER</h2>
            <span>Security Platform</span>
          </div>
        </div>

        <nav className="sidebar-nav">
          <Link 
            className={location.pathname === "/Dashboard" ? "active" : ""} 
            to="/Dashboard" 
            onClick={() => setIsOpen(false)}
          >
            Pagrindinis
          </Link>
          <Link 
            className={location.pathname === "/perimeter-map" ? "active" : ""} 
            to="/perimeter-map"
            onClick={() => setIsOpen(false)}
          >
            Perimetro žemėlapis
          </Link>

          <Link
            className={location.pathname === "/create-perimeter" ? "active" : ""}
            to="/create-perimeter"
            onClick={() => setIsOpen(false)}
          >
            Kurti naują perimetrą
          </Link>
          
          <Link 
            className={location.pathname === "/drone-mode" ? "active" : ""} 
            to="/drone-mode"
            onClick={() => setIsOpen(false)}
          >
            Drono režimas
          </Link>

          <Link to="/events" onClick={() => setIsOpen(false)}>Įvykiai</Link>

          <Link
            className={location.pathname === "/users" ? "active" : ""}
            to="/users"
            onClick={() => setIsOpen(false)}
          >
            Naudotojai
          </Link>
          
          <Link 
            className={location.pathname === "/settings" ? "active" : ""} 
            to="/settings"
            onClick={() => setIsOpen(false)}
          >
            Nustatymai
          </Link>
          
          <button
            type="button"
            className="sidebar-logout-btn"
            onClick={handleLogout}
          >
            Atsijungti
          </button>
        </nav>

        <div
          className="sidebar-footer"
          onClick={() => {
            const confirmed = window.confirm("Jutiklis buvo sužądintas, ar norite sužądinti droną?");
            if (confirmed) {
              window.dispatchEvent(new Event("SECRET_FLY_TRIGGER"));
            }
          }}
          style={{ cursor: "pointer" }}
        >
          <div className="system-status online"></div>
          <span>Sistema aktyvi</span>
        </div>
      </aside>

      <main className="main-content">
        {children}
      </main>
    </div>
  );
}

export default SidebarLayout;