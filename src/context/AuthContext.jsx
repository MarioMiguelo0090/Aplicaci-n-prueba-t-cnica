import { createContext, useContext, useState, useCallback, useMemo } from 'react';

const AuthContext = createContext(null);


const STORAGE_KEYS = {
  TOKEN: 'auth_token',
  USER: 'auth_user',
};

/**
 * Reads initial auth state from localStorage.
 */
function getInitialState() {
  try {
    const token = localStorage.getItem(STORAGE_KEYS.TOKEN);
    const userRaw = localStorage.getItem(STORAGE_KEYS.USER);
    const user = userRaw ? JSON.parse(userRaw) : null;

    if (token && user) {
      return { token, user, isAuthenticated: true };
    }
  } catch {
    // Corrupted storage — clear it
    localStorage.removeItem(STORAGE_KEYS.TOKEN);
    localStorage.removeItem(STORAGE_KEYS.USER);
  }

  return { token: null, user: null, isAuthenticated: false };
}

/**
 * AuthProvider wraps the app and provides authentication state and actions.
 */
export function AuthProvider({ children }) {
  const [authState, setAuthState] = useState(getInitialState);

  const login = useCallback((token, user) => {
    localStorage.setItem(STORAGE_KEYS.TOKEN, token);
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
    setAuthState({ token, user, isAuthenticated: true });
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(STORAGE_KEYS.TOKEN);
    localStorage.removeItem(STORAGE_KEYS.USER);
    setAuthState({ token: null, user: null, isAuthenticated: false });
  }, []);

  const value = useMemo(
    () => ({
      ...authState,
      login,
      logout,
    }),
    [authState, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

/**
 * Hook to access auth context.
 * @returns {{ token, user, isAuthenticated, login, logout }}
 */
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe utilizarse dentro de un AuthProvider.');
  }
  return context;
}
