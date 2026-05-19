import Card from "./Card";

function AuthLayout({ title, subtitle, children }) {
  return (
    <main className="auth-screen">
      <Card className="auth-card">
        <section className="auth-panel">
          <div>
            <p className="eyebrow">Ricaldone</p>
            <h1>{title}</h1>
            <p>{subtitle}</p>
          </div>
            <img src="https://core.ricaldone.edu.sv/logo.png" alt="Logo del rical" className="Imagen" />
        </section>

        <section className="auth-form">{children}</section>
      </Card>
    </main>
  );
}

export default AuthLayout;
