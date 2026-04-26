export default function AuthLayout({ title, subtitle, children }) {
  return (
    <main className="auth-page">
      <section className="auth-hero" aria-label="IT support overview">
        <div className="auth-copy">
          <span>IT Helpdesk System</span>
          <h1>{title}</h1>
          <p>{subtitle}</p>
        </div>
      </section>
      <section className="auth-panel">{children}</section>
    </main>
  );
}
