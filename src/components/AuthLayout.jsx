
export default function AuthLayout({ children, sideTitle, sideDescription }) {
  return (
    <div className="auth-layout">
      {/* Decorative Side Panel — visible on desktop */}
      <aside className="auth-layout__side-panel" aria-hidden="true">
        <div className="auth-layout__side-decorations">
          <div className="orb" />
          <div className="orb" />
          <div className="orb" />
        </div>
        <div className="auth-layout__side-content">
          <h2>{sideTitle || 'Bienvenido a NexusApp'}</h2>
          <p>{sideDescription || 'Tu plataforma segura para gestionar proyectos, conectar equipos y potenciar resultados.'}</p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="auth-layout__main">
        {children}
      </main>
    </div>
  );
}
