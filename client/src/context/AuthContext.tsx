import React, {createContext, useContext, useState} from 'react';

interface User {
  name?: string;
  email: string;
  password: string;
}

const userDemo = {name: 'Artur', email: 'test@ok.pl', password: 'pass'};

const AuthContext = createContext<{
  user: User | null;
  isLogged: boolean;
  error: string;
  login: (userData: User) => boolean;
  logout: () => void;
} | null>(null);

export const AuthProvider: React.FC<{children: React.ReactNode}> = ({
  children,
}) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLogged, setIsLogged] = useState(false);
  const [error, setError] = useState('');

  const login = (userData: User) => {
    if (
      userData.email === userDemo.email &&
      userData.password === userDemo.password
    ) {
      setUser({...userData, name: userDemo.name});
      setIsLogged(true);
      return true;
    } else {
      setError('Zły email lub hasło');
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    setIsLogged(false);
  };

  return (
    <AuthContext.Provider value={{user, isLogged, error, login, logout}}>
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}
