"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "@/database/firebase";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 🔐 Listen to Firebase session
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);     // user or null
      setLoading(false);        // session resolved
    });

    return () => unsubscribe(); // cleanup
  }, []);

  const logout = async () => {
    await signOut(auth);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// 🔹 Custom hook (clean usage)
export const useAuth = () => useContext(AuthContext);
