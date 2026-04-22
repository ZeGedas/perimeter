import "./Dashboard.css";
import "./EmailManagement.css";
import "./Users.css";

function Users() {
  const users = [
    {
      id: 1,
      name: "Jonas Jonaitis",
      email: "jonas.jonaitis@imone.lt",
      role: "Administratorius",
      status: "Aktyvus",
      lastLogin: "Šiandien, 10:24",
    },
    {
      id: 2,
      name: "Petras Petrauskas",
      email: "petras.petrauskas@imone.lt",
      role: "Operatorius",
      status: "Aktyvus",
      lastLogin: "Vakar, 18:12",
    },
    {
      id: 3,
      name: "Aistė Kazlauskaitė",
      email: "aiste.kazlauskaite@imone.lt",
      role: "Stebėtojas",
      status: "Laukia patvirtinimo",
      lastLogin: "Dar neprisijungė",
    },
    {
      id: 4,
      name: "Mantas Paulauskas",
      email: "mantas.paulauskas@imone.lt",
      role: "Technikas",
      status: "Neaktyvus",
      lastLogin: "2026-04-18, 09:05",
    },
  ];

  const activeUsers = users.filter((user) => user.status === "Aktyvus").length;
  const pendingUsers = users.filter((user) => user.status === "Laukia patvirtinimo").length;

  return (
    <div className="dashboard-page">
      <main className="dashboard-content">
        <header className="topbar">
          <div>
            <h1>Naudotojai</h1>
            <p>Prototipinis naudotojų valdymo puslapis paskyroms, rolėms ir prieigoms peržiūrėti.</p>
          </div>

          <div className="topbar-actions">
            <button className="secondary-btn" type="button">
              Eksportuoti sąrašą
            </button>
            <button className="primary-btn" type="button">
              Pakviesti naudotoją
            </button>
          </div>
        </header>

        <section className="stats-grid">
          <div className="stat-card">
            <span className="stat-label">Visi naudotojai</span>
            <h3>{users.length}</h3>
            <p>Sistemoje užregistruotos paskyros</p>
          </div>

          <div className="stat-card">
            <span className="stat-label">Aktyvūs</span>
            <h3>{activeUsers}</h3>
            <p>Gali prisijungti prie platformos</p>
          </div>

          <div className="stat-card">
            <span className="stat-label">Laukia patvirtinimo</span>
            <h3>{pendingUsers}</h3>
            <p>Reikalingas administratoriaus veiksmas</p>
          </div>

          <div className="stat-card critical">
            <span className="stat-label">Neaktyvūs</span>
            <h3>{users.length - activeUsers - pendingUsers}</h3>
            <p>Prieiga šiuo metu apribota</p>
          </div>
        </section>

        <section className="email-layout users-layout">
          <div className="email-table-card users-table-card">
            <div className="panel-header">
              <h2>Naudotojų sąrašas</h2>
            </div>

            <div className="users-table-wrap">
              <table className="email-table users-table">
                <thead>
                  <tr>
                    <th>Vardas</th>
                    <th>El. paštas</th>
                    <th>Rolė</th>
                    <th>Būsena</th>
                    <th>Paskutinis prisijungimas</th>
                    <th>Veiksmas</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user.id}>
                      <td>{user.name}</td>
                      <td>{user.email}</td>
                      <td>{user.role}</td>
                      <td className="users-status-cell">
                        <span
                          className={`sensor-status users-status ${
                            user.status === "Aktyvus"
                              ? "ok"
                              : user.status === "Laukia patvirtinimo"
                              ? "warn"
                              : "off"
                          }`}
                        >
                          {user.status}
                        </span>
                      </td>
                      <td>{user.lastLogin}</td>
                      <td>
                        <button
                          type="button"
                          className="remove-recipient-btn"
                          disabled={user.role === "Administratorius"}
                          onClick={() => console.log("USER_DEACTIVATE:", user.email)}
                        >
                          {user.role === "Administratorius" ? "Apsaugotas" : "Išjungti"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="email-form-card users-form-card">
            <h2>Naujas naudotojas</h2>
            <form className="email-form" onSubmit={(event) => event.preventDefault()}>
              <div>
                <label htmlFor="userName">Vardas ir pavardė</label>
                <input id="userName" type="text" placeholder="Pvz. Vardenis Pavardenis" />
              </div>

              <div>
                <label htmlFor="userEmail">El. pašto adresas</label>
                <input id="userEmail" type="email" placeholder="pvz. vardas@imone.lt" />
              </div>

              <div>
                <label htmlFor="userRole">Rolė</label>
                <select id="userRole" defaultValue="">
                  <option value="" disabled>
                    Pasirinkite rolę
                  </option>
                  <option>Administratorius</option>
                  <option>Operatorius</option>
                  <option>Technikas</option>
                  <option>Stebėtojas</option>
                </select>
              </div>

              <div className="form-actions">
                <button type="submit" className="primary-btn">
                  Sukurti kvietimą
                </button>
              </div>
            </form>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Users;
