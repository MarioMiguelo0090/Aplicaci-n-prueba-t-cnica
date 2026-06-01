import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { loginUser, ApiError } from '../../services/api';
import { validators, validateForm } from '../../utils/validators';
import AuthLayout from '../../components/AuthLayout';
import FormInput from '../../components/FormInput';
import Alert from '../../components/Alert';

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const validationRules = {
    email: (value) => validators.email(value),
    password: (value) => validators.required(value, 'La contraseña'),
  };

  const handleChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (apiError) setApiError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validateForm(formData, validationRules);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsLoading(true);
    setApiError('');

    try {
      const response = await loginUser({
        email: formData.email.trim(),
        password: formData.password,
      });

      login(response.token, { email: formData.email.trim() });
      navigate('/welcome', { replace: true });
    } catch (error) {
      if (error instanceof ApiError) {
        setApiError(error.message);
      } else {
        setApiError('Ha ocurrido un error inesperado. Intenta de nuevo.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthLayout
      sideTitle="¡Bienvenido de vuelta!"
      sideDescription="Inicia sesión para acceder a tu panel, revisar tus proyectos y continuar donde lo dejaste."
    >
      <div className="auth-card">
        {/* Logo */}
        <div className="auth-card__logo">
          <div className="auth-card__logo-icon" aria-hidden="true">🔐</div>
          <span className="auth-card__logo-text">NexusApp</span>
        </div>

        {/* Header */}
        <header className="auth-card__header">
          <h1 className="auth-card__title">Iniciar Sesión</h1>
          <p className="auth-card__subtitle">
            ¿No tienes cuenta?{' '}
            <Link to="/register">Regístrate aquí</Link>
          </p>
        </header>

        {/* API Error Alert */}
        {apiError && (
          <Alert
            type="error"
            title="Error de autenticación"
            message={apiError}
            onDismiss={() => setApiError('')}
          />
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} noValidate>
          <FormInput
            id="login-email"
            label="Correo electrónico"
            type="email"
            placeholder="tu@correo.com"
            value={formData.email}
            onChange={handleChange('email')}
            error={errors.email}
            icon="📧"
            autoComplete="email"
            required
          />

          <FormInput
            id="login-password"
            label="Contraseña"
            type="password"
            placeholder="Ingresa tu contraseña"
            value={formData.password}
            onChange={handleChange('password')}
            error={errors.password}
            icon="🔒"
            autoComplete="current-password"
            required
          />

          <button
            type="submit"
            className="btn btn--primary"
            disabled={isLoading}
            id="login-submit-btn"
            style={{ marginTop: 'var(--space-4)' }}
          >
            {isLoading ? (
              <>
                <span className="spinner" />
                Iniciando sesión...
              </>
            ) : (
              'Iniciar Sesión'
            )}
          </button>
        </form>

        {/* Demo hint */}
        <div className="divider">Credenciales de prueba</div>
        <div
          style={{
            background: 'var(--color-bg-input)',
            borderRadius: 'var(--radius-lg)',
            padding: 'var(--space-4)',
            fontSize: 'var(--font-size-sm)',
            color: 'var(--color-text-secondary)',
            lineHeight: 1.7,
          }}
        >
          <div><strong style={{ color: 'var(--color-text-primary)' }}>Email:</strong> demo@nexusapp.com</div>
          <div><strong style={{ color: 'var(--color-text-primary)' }}>Contraseña:</strong> demo123</div>
        </div>
      </div>
    </AuthLayout>
  );
}
