import { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // {username, role}

  // ✅ Load saved user from localStorage on page reload
  useEffect(() => {
    const savedUser = localStorage.getItem("auth");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);
  // ✅ Login function
  const login = (userData) => {
    setUser(userData); // save {username, role}
    localStorage.setItem("auth", JSON.stringify(userData)); // persist
  };
  // ✅ Logout function
  const logout = () => {
    setUser(null);
    localStorage.removeItem("auth"); // clear storage
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
