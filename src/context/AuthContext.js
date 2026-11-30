import { createContext } from 'react';

export const DEMO_ACCOUNTS = [
    {username: 'Bret', password: 'password123'},
    {username: 'Kirk', password: 'helloworld'}
]

export const AuthContext = createContext({
  user: null,
  isAuthenticated: false,
  login: async () => ({ success: false, message: '' }),
  logout: () => {},
});
