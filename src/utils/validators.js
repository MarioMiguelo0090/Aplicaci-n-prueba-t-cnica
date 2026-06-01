export const validators = {
  /**
   * Validates that a field is not empty.
   * @param {string} value
   * @param {string} fieldName - Human-readable name
   * @returns {string} Error message or empty string
   */
  required(value, fieldName = 'Este campo') {
    if (!value || !value.trim()) {
      return `${fieldName} es obligatorio.`;
    }
    return '';
  },

  /**
   * Validates email format.
   * @param {string} value
   * @returns {string} Error message or empty string
   */
  email(value) {
    if (!value || !value.trim()) {
      return 'El correo electrónico es obligatorio.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value.trim())) {
      return 'Ingresa un correo electrónico válido.';
    }
    return '';
  },

  /**
   * Validates password strength.
   * @param {string} value
   * @returns {string} Error message or empty string
   */
  password(value) {
    if (!value) {
      return 'La contraseña es obligatoria.';
    }
    if (value.length < 6) {
      return 'La contraseña debe tener al menos 6 caracteres.';
    }
    return '';
  },

  /**
   * Validates that confirm password matches password.
   * @param {string} value
   * @param {string} password
   * @returns {string} Error message or empty string
   */
  confirmPassword(value, password) {
    if (!value) {
      return 'Confirma tu contraseña.';
    }
    if (value !== password) {
      return 'Las contraseñas no coinciden.';
    }
    return '';
  },

  /**
   * Validates a name field.
   * @param {string} value
   * @returns {string} Error message or empty string
   */
  name(value) {
    if (!value || !value.trim()) {
      return 'El nombre es obligatorio.';
    }
    if (value.trim().length < 2) {
      return 'El nombre debe tener al menos 2 caracteres.';
    }
    return '';
  },
};

/**
 * Runs multiple validators on a set of fields.
 * @param {object} fields - { fieldName: value }
 * @param {object} rules - { fieldName: (value) => errorMsg }
 * @returns {object} - { fieldName: errorMsg } (only fields with errors)
 */
export function validateForm(fields, rules) {
  const errors = {};

  for (const [field, validate] of Object.entries(rules)) {
    const error = validate(fields[field], fields);
    if (error) {
      errors[field] = error;
    }
  }

  return errors;
}
