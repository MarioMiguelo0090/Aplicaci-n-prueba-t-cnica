const STORAGE_KEY = 'nexusapp_users';
const SIMULATED_DELAY_MS = 800;

export class ApiError extends Error {
  constructor(message, status, data = null) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.data = data;
  }
}

/**
 * Simulates network delay for realistic UX.
 * @param {number} ms - Milliseconds to wait
 */
function delay(ms = SIMULATED_DELAY_MS) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Generates a pseudo-random JWT-like token.
 * @returns {string} A fake token string
 */
function generateToken() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  const segments = [32, 24, 16].map((len) =>
    Array.from({ length: len }, () => chars[Math.floor(Math.random() * chars.length)]).join('')
  );
  return segments.join('.');
}

/**
 * Retrieves the "database" of registered users from localStorage.
 * Pre-seeds a demo user on first access.
 * @returns {Array<{id: number, email: string, password: string, name: string}>}
 */
function getStoredUsers() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch {
    // Corrupted data — reset
  }

  
  const defaultUsers = [
    {
      id: 1,
      email: 'demo@nexusapp.com',
      password: 'demo123',
      name: 'Usuario Demo',
    },
  ];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultUsers));
  return defaultUsers;
}

/**
 * Persists the user "database" to localStorage.
 * @param {Array} users
 */
function saveUsers(users) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
}

/**
 * Register a new user.
 * Validates that the email is not already taken.
 * @param {object} credentials - { email, password, name? }
 * @returns {Promise<{id: number, token: string}>}
 * @throws {ApiError} 400 if email already exists or fields are missing
 */
export async function registerUser({ email, password, name }) {
  await delay();

  if (!email || !password) {
    throw new ApiError(
      'Email y contraseña son obligatorios.',
      400,
      { error: 'Missing email or password' }
    );
  }

  const users = getStoredUsers();
  const emailLower = email.toLowerCase().trim();

  
  const existing = users.find((u) => u.email.toLowerCase() === emailLower);
  if (existing) {
    throw new ApiError(
      'Este correo electrónico ya está registrado.',
      400,
      { error: 'Email already registered' }
    );
  }

  
  const newUser = {
    id: users.length + 1,
    email: emailLower,
    password, // In a real app this would be hashed
    name: name || emailLower.split('@')[0],
  };

  users.push(newUser);
  saveUsers(users);

  return {
    id: newUser.id,
    token: generateToken(),
  };
}

/**
 * Login a user.
 * Validates email exists and password matches.
 * @param {object} credentials - { email, password }
 * @returns {Promise<{token: string}>}
 * @throws {ApiError} 400 if credentials are invalid
 */
export async function loginUser({ email, password }) {
  await delay();

  if (!email || !password) {
    throw new ApiError(
      'Email y contraseña son obligatorios.',
      400,
      { error: 'Missing email or password' }
    );
  }

  const users = getStoredUsers();
  const emailLower = email.toLowerCase().trim();

  const user = users.find((u) => u.email.toLowerCase() === emailLower);

  if (!user) {
    throw new ApiError(
      'No existe una cuenta con este correo electrónico.',
      400,
      { error: 'User not found' }
    );
  }

  if (user.password !== password) {
    throw new ApiError(
      'La contraseña es incorrecta.',
      400,
      { error: 'Incorrect password' }
    );
  }

  return {
    token: generateToken(),
  };
}

/**
 * Get list of users (demonstrates authenticated API usage).
 * @param {number} page - Page number (unused in mock, kept for interface compatibility)
 * @returns {Promise<{data: Array, total: number}>}
 */
export async function getUsers(page = 1) {
  await delay(400);

  const users = getStoredUsers();
  return {
    page,
    per_page: 6,
    total: users.length,
    data: users.map(({ id, email, name }) => ({ id, email, name })),
  };
}
