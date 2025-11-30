import React, { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

const ROLE_USERS = {
  citizen: { id: "1", name: "Citizen User", role: "citizen" },
  politician: { id: "2", name: "Politician User", role: "politician" },
  moderator: { id: "3", name: "Moderator User", role: "moderator" },
  admin: { id: "4", name: "Admin User", role: "admin" },
};

const ROLE_PASSWORDS = {
  citizen: "citizen123",
  politician: "politician123",
  moderator: "moderator123",
  admin: "admin123",
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const login = (role, password) => {
    if (!ROLE_PASSWORDS[role] || ROLE_PASSWORDS[role] != password) {
      throw new Error("Invalid password for this role");
    }
    const nextUser = ROLE_USERS[role];
    setUser(nextUser);
    return nextUser;
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
