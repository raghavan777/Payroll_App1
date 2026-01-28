import { createContext, useContext, useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode"; // <-- FIXED HERE

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const login = (token) => {
    localStorage.setItem("token", token);
    const decoded = jwtDecode(token);

    setUser({
      token,
      name: decoded.name,
      role: decoded.role,
      permissions: decoded.permissions || []
    });

    setLoading(false);
  };

  const loadUser = () => {
    const token = localStorage.getItem("token");
    if (!token) {
      setLoading(false);
      return;
    }

    const decoded = jwtDecode(token);

    setUser({
      token,
      name: decoded.name,
      role: decoded.role,
      permissions: decoded.permissions || []
    });

    setLoading(false);
  };

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
    window.location.href = "/login";
  };

  const hasPermission = (perm) => {
    return Array.isArray(user?.permissions) && user.permissions.includes(perm);
  };

  useEffect(() => {
    loadUser();
  }, []);

  return (
    <AuthContext.Provider value={{ user, role: user?.role, login, logout, hasPermission, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
