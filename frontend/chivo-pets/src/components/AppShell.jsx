function AppShell({ activeView, onChangeView, onLogout, children }) {
  const menu = [
    { id: "dashboard", label: "Dashboard", icon: "bi-grid-1x2-fill" },
    { id: "students", label: "Alumnos", icon: "bi-people-fill" },
    { id: "tasks", label: "Tareas", icon: "bi-journal-text" },
  ];

  return (
    <main className="app-shell">
      <aside className="sidebar">
          <img src="https://core.ricaldone.edu.sv/logo.png" alt="Logo del rical" className="Logo" />

        <nav className="nav flex-column gap-2">
          {menu.map((item) => (
            <button
              key={item.id}
              className={`nav-link sidebar-link ${activeView === item.id ? "active" : ""}`}
              type="button"
              onClick={() => onChangeView(item.id)}
            >
              <i className={`bi ${item.icon}`} />
              {item.label}
            </button>
          ))}
        </nav>

        <button className="btn btn-danger btn-sm mt-auto" type="button" onClick={onLogout}>
          <i className="bi bi-box-arrow-right me-2" />
          Cerrar Sesion
        </button>
      </aside>

      <section className="workspace">{children}</section>
    </main>
  );
}

export default AppShell;
