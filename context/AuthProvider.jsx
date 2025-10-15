"use client";

import { createContext, useEffect, useState } from "react";
import { getLocalStorage, setLocalStorage } from "@/utils/LocalStorage";

export const AuthContext = createContext();

export default function AuthProvider({ children }) {
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    // Initialize or update local storage
    setLocalStorage();

    // Fetch data from local storage
    const storedData = getLocalStorage();
    if (storedData?.employees) {
      setUserData(storedData.employees);
    }
  }, []);

  return (
    <AuthContext.Provider value={[ userData, setUserData ]}>
      {children}
    </AuthContext.Provider>
  );
}
