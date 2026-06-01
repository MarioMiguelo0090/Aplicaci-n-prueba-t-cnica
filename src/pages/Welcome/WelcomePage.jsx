import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';


export default function WelcomePage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  const avatarLetter = user?.email?.charAt(0).toUpperCase() || '?';

  const currentDate = new Date().toLocaleDateString('es-MX', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="app-layout">
      <div className="welcome">
        {/* Navigation Bar */}
        <nav className="welcome__navbar" id="welcome-navbar">
          <div className="welcome__navbar-brand">
            <div className="welcome__navbar-logo" aria-hidden="true">🚀</div>
            <span className="welcome__navbar-title">NexusApp</span>
          </div>

          <div className="welcome__navbar-user">
            <span className="welcome__navbar-email">{user?.email}</span>
            <button
              className="btn btn--danger"
              onClick={handleLogout}
              id="logout-btn"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <polyline points="16 17 21 12 16 7" />
                <line x1="21" y1="12" x2="9" y2="12" />
              </svg>
              Cerrar Sesión
            </button>
          </div>
        </nav>

        {/* Main Content */}
        <div className="welcome__content">
          <div className="welcome__hero">
            {/* Avatar */}
            <div className="welcome__avatar" aria-hidden="true">
              {avatarLetter}
            </div>

            {/* Greeting */}
            <h1 className="welcome__greeting">
              ¡Hola, <span>{user?.email?.split('@')[0] || 'Usuario'}</span>!
            </h1>

            <p className="welcome__message">
              Tu sesión está activa. Hoy es <strong>{currentDate}</strong>. 
              Aquí tienes un resumen rápido de tu actividad.
            </p>

            {/* Stats Cards */}
            <div className="welcome__stats">
              <div className="welcome__stat-card">
                <div className="welcome__stat-icon">📊</div>
                <div className="welcome__stat-value">12</div>
                <div className="welcome__stat-label">Proyectos Activos</div>
              </div>

              <div className="welcome__stat-card">
                <div className="welcome__stat-icon">✅</div>
                <div className="welcome__stat-value">47</div>
                <div className="welcome__stat-label">Tareas Completadas</div>
              </div>

              <div className="welcome__stat-card">
                <div className="welcome__stat-icon">👥</div>
                <div className="welcome__stat-value">8</div>
                <div className="welcome__stat-label">Colaboradores</div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="welcome__actions">
              <button className="btn btn--primary" style={{ width: 'auto' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
                Nuevo Proyecto
              </button>
              <button className="btn btn--secondary">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                Explorar
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
