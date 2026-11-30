import { createContext } from 'react';

export const DEMO_PASSWORD = 'password123';

export const AuthContext = createContext({
  user: null,
  isAuthenticated: false,
  login: async () => ({ success: false, message: '' }),
  logout: () => {},
});
