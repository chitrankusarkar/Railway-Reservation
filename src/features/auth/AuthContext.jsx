import React, { createContext, useContext, useState } from "react";
import { createFakeJWT, parseFakeJWT } from "../../lib/utils.js";
import { saveUser, findUserByCredentials } from "../../lib/storage.js";

const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const token = localStorage.getItem("rrs_token");
    return token ? parseFakeJWT(token) : null;
  });

  const register = (payload) => {
    if (!payload.name || !payload.email || !payload.password) {
      throw new Error("All fields are required");
    }

    const saved = saveUser(payload);
    const token = createFakeJWT(saved);
    localStorage.setItem("rrs_token", token);
    setUser(parseFakeJWT(token));
  };

  const login = (email, password) => {
    if (!email || !password) throw new Error("Enter email & password");
    const found = findUserByCredentials(email, password);
    if (!found) throw new Error("Invalid email or password");

    const token = createFakeJWT(found);
    localStorage.setItem("rrs_token", token);
    setUser(parseFakeJWT(token));
  };

  const logout = () => {
    localStorage.removeItem("rrs_token");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
