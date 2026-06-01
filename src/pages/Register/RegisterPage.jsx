import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { registerUser, ApiError } from '../../services/api';
import { validators, validateForm } from '../../utils/validators';
import AuthLayout from '../../components/AuthLayout';
import FormInput from '../../components/FormInput';
import Alert from '../../components/Alert';

export default function RegisterPage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const validationRules = {
    name: (value) => validators.name(value),
    email: (value) => validators.email(value),
    password: (value) => validators.password(value),
    confirmPassword: (value, fields) =>
      validators.confirmPassword(value, fields.password),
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
    setSuccessMsg('');

    try {
      await registerUser({
        email: formData.email.trim(),
        password: formData.password,
        name: formData.name.trim(),
      });

      setSuccessMsg('¡Cuenta creada exitosamente! Redirigiendo al inicio de sesión...');

      setTimeout(() => {
        navigate('/login', { replace: true });
      }, 2000);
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
      sideTitle="Únete a NexusApp"
      sideDescription="Crea tu cuenta gratuita y comienza a gestionar tus proyectos de manera inteligente y colaborativa."
    >
      <div className="auth-card">
        {/* Logo */}
        <div className="auth-card__logo">
          <div className="auth-card__logo-icon" aria-hidden="true">🚀</div>
          <span className="auth-card__logo-text">NexusApp</span>
        </div>

        {/* Header */}
        <header className="auth-card__header">
          <h1 className="auth-card__title">Crear Cuenta</h1>
          <p className="auth-card__subtitle">
            ¿Ya tienes cuenta?{' '}
            <Link to="/login">Inicia sesión</Link>
          </p>
        </header>

        {/* Alerts */}
        {apiError && (
          <Alert
            type="error"
            title="Error de registro"
            message={apiError}
            onDismiss={() => setApiError('')}
          />
        )}
        {successMsg && (
          <Alert type="success" title="¡Registro exitoso!" message={successMsg} />
        )}

        {/* Registration Form */}
        <form onSubmit={handleSubmit} noValidate>
          <FormInput
            id="register-name"
            label="Nombre completo"
            type="text"
            placeholder="Tu nombre"
            value={formData.name}
            onChange={handleChange('name')}
            error={errors.name}
            icon="👤"
            autoComplete="name"
            required
          />

          <FormInput
            id="register-email"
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
            id="register-password"
            label="Contraseña"
            type="password"
            placeholder="Mínimo 6 caracteres"
            value={formData.password}
            onChange={handleChange('password')}
            error={errors.password}
            icon="🔒"
            autoComplete="new-password"
            required
          />

          <FormInput
            id="register-confirm-password"
            label="Confirmar contraseña"
            type="password"
            placeholder="Repite tu contraseña"
            value={formData.confirmPassword}
            onChange={handleChange('confirmPassword')}
            error={errors.confirmPassword}
            icon="🔐"
            autoComplete="new-password"
            required
          />

          <button
            type="submit"
            className="btn btn--primary"
            disabled={isLoading || !!successMsg}
            id="register-submit-btn"
            style={{ marginTop: 'var(--space-4)' }}
          >
            {isLoading ? (
              <>
                <span className="spinner" />
                Creando cuenta...
              </>
            ) : (
              'Crear Cuenta'
            )}
          </button>
        </form>

        {/* Demo hint */}
        <div className="divider">Nota</div>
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
          Puedes registrarte con <strong style={{ color: 'var(--color-accent-secondary)' }}>cualquier correo electrónico</strong>.
          Ya existe un usuario de prueba: <strong style={{ color: 'var(--color-text-primary)' }}>demo@nexusapp.com</strong> / <strong style={{ color: 'var(--color-text-primary)' }}>demo123</strong>
        </div>
      </div>
    </AuthLayout>
  );
}
