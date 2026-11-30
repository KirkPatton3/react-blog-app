import { useEffect, useState } from 'react';
import { AuthContext, DEMO_ACCOUNTS } from './AuthContext.js';
import { getUsers } from '../api/blogAPI.js';

const STORAGE_KEY = 'blogUser';

function getSavedUser() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved);
    } else {
      return null;
    }
  } catch {
    return null;
  }
}

function AuthProvider({ children }) {
  const [user, setUser] = useState(getSavedUser);

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch {}
  }, [user]);

  async function login(username, password) {

    const account = DEMO_ACCOUNTS.find(
        (demo) => demo.username.toLowerCase() === username.toLowerCase(),
    );

    if (!account || password !== account.password) {
      return { success: false, message: 'Incorrect username or password.' };
    }

    const users = await getUsers();
    const match = users.find(
        (apiUser) => apiUser.username === account.username
    );

    if (!match){
        return { success: false, message: 'Incorrect username or password.' };
    }

    
    if(match){
    setUser({
      id: match.id,
      name: match.name,
      username: match.username,
      email: match.email,
    });
    } else {
    setUser({
      id: account.username,
      name: account.name ?? account.username,
      username: account.username,
      email: account.email ?? '',
    });
    }
    return { success: true };
  }

  function logout() {
    setUser(null);
  }

  return (
    <AuthContext value={{ user, isAuthenticated: user !== null, login, logout }}>
      {children}
    </AuthContext>
  );
}

export default AuthProvider;
