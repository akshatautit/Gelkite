import React, { createContext, useState, useEffect, ReactNode } from 'react';

// 🎓 STEP 1: Define what "User" data looks like.
interface User {
  name: string;
  email?: string;
}

// 🎓 STEP 2: Define what data will be available GLOBALLLY in the app.
// We use "Context" so we don't have to pass "user" through every single component.
interface AuthContextProps {
  userToken: string | null;
  user: User | null; // The logged-in user's info
  isLoading: boolean;
  signIn: (token: string, userData?: User) => void;
  signOut: () => void;
}

// Create the Context with default empty values
export const AuthContext = createContext<AuthContextProps>({
  userToken: null,
  user: null,
  isLoading: true,
  signIn: () => {},
  signOut: () => {},
});

// 🎓 STEP 3: The Provider Component
// This component "wraps" our App and provides the data to all children.
export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [userToken, setUserToken] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // useEffect runs when the app first loads.
  useEffect(() => {
    // 🎓 MOCK MOCK: We simulate a 1-second check to see if we have a saved token.
    setTimeout(() => {
      setIsLoading(false);
    }, 1000);
  }, []);

  // 🎓 STEP 4: The Sign In Function
  const signIn = (token: string, userData?: User) => {
    setUserToken(token); // Save the session token
    setUser(userData || { name: 'Alex Carter' }); // Set the default name if none is provided
  };

  // 🎓 STEP 5: The Sign Out Function
  const signOut = () => {
    setUserToken(null);
    setUser(null);
  };

  return (
    // Wrap the app in the Provider and share the state/functions
    <AuthContext.Provider value={{ userToken, user, isLoading, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};


