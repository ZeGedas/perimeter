import { Link } from "react-router-dom";
import "./Dashboard.css";
import "./EmailManagement.css";

function EmailRecipients() {
  const recipients = [
    { name: "Jonas Jonaitis", email: "jonas.jonaitis@imone.lt", role: "Administratorius", status: "Aktyvus" },
    { name: "Petras Petrauskas", email: "petras@jonas.lt", role: "Stebėtojas", status: "Aktyvus" },
    { name: "Petras Jonaitis", email: "jonas@jonaitis.lt", role: "Stebėtojas", status: "Aktyvus" },
    { name: "Jonas Petrauskas", email: "jonaitis@jonas.lt", role: "Stebėtojas", status: "Neaktyvus" },
  ];

  return (
    <div className="email-page">
      <main className="email-content">
        <header className="topbar">
          <div>
            <h1>El. pašto gavėjų valdymas</h1>
            <p>Tvarkykite kontaktus, kurie gauna sistemos pranešimus ir suvestines.</p>
          </div>
          <div className="topbar-actions">
            <Link to="/settings" className="secondary-btn action-link">Atgal</Link>
          </div>
        </header>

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
                {recipients.map((recipient) => (
                  <tr key={recipient.email}>
                    <td>{recipient.name}</td>
                    <td>{recipient.email}</td>
                    <td>{recipient.role}</td>
                    <td>
                      <button
                        type="button"
                        className="remove-recipient-btn"
                        disabled={recipient.role === "Administratorius"}
                        onClick={() => console.log("Pašalinti gavėją:", recipient.email)}
                      >
                        {recipient.role === "Administratorius" ? "Apsaugotas" : "Pašalinti"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="email-form-card">
            <h2>Naujas gavėjas</h2>
            <form className="email-form">
              <div>
                <label htmlFor="recipientName">Vardas / grupė</label>
                <input id="recipientName" type="text" placeholder="Pvz. Jonas Jonaitis" />
              </div>
              <div>
                <label htmlFor="recipientEmail">El. pašto adresas</label>
                <input id="recipientEmail" type="email" placeholder="pvz. pavizdys@gmail.com" />
              </div>
              <div>
                <label htmlFor="recipientRole">Rolė</label>
                <select id="recipientRole" defaultValue="">
                  <option value="" disabled>Pasirinkite rolę</option>
                  <option>Administratorius</option>
                  <option>Stebėtojas</option>
                </select>
              </div>
              <div className="form-actions">
                <button type="submit" className="primary-btn">Išsaugoti gavėją</button>
              </div>
            </form>
          </div>
        </section>
      </main>
    </div>
  );
}

export default EmailRecipients;
