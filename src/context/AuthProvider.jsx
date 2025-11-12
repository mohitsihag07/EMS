import React, { createContext, useEffect, useState } from "react";
import { getLocalStorage, setLocalStorage } from "../utils/localStorage";

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {

  // localStorage.clear();

  const [userData, setUserData] = useState({});

  useEffect(() => {
    setLocalStorage();
    const { admin, employees } = getLocalStorage();
    setUserData({ admin, employees });
  }, []);

  return (
    <AuthContext.Provider value={userData}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
