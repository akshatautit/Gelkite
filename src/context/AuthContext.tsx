import React, { createContext, useState, useEffect, ReactNode } from 'react';

interface AuthContextProps {
  userToken: string | null;
  isLoading: boolean;
  signIn: (token: string) => void;
  signOut: () => void;
}

export const AuthContext = createContext<AuthContextProps>({
  userToken: null,
  isLoading: true,
  signIn: () => {},
  signOut: () => {},
});

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [userToken, setUserToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    // Mock check token check
    setTimeout(() => {
      setIsLoading(false);
    }, 1000);
  }, []);

  const signIn = (token: string) => {
    setUserToken(token);
  };

  const signOut = () => {
    setUserToken(null);
  };

  return (
    <AuthContext.Provider value={{ userToken, isLoading, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};
