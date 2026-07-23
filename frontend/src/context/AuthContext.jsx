import { createContext, useEffect, useState } from "react";
import api from "../services/api";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function loadUser() {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          if (isMounted) setLoading(false);
          return;
        }

        const { data } = await api.get("/auth/me");

        if (isMounted) setUser(data.user);
      } catch (error) {
        console.error(error);

        localStorage.removeItem("token");
        localStorage.removeItem("refreshToken");

        if (isMounted) setUser(null);
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    loadUser();

    return () => {
      isMounted = false;
    };
  }, []);

  // Login
  async function login(email, password) {
    const { data } = await api.post("/auth/login", {
      email,
      password,
    });

    localStorage.setItem("token", data.token);
    localStorage.setItem("refreshToken", data.refreshToken);

    setUser(data.user);

    return data;
  }

  // Register
  async function register(userData) {
    const { data } = await api.post("/auth/register", userData);

    localStorage.setItem("token", data.token);
    localStorage.setItem("refreshToken", data.refreshToken);

    setUser(data.user);

    return data;
  }

  // Logout
  async function logout() {
    try {
      const refreshToken = localStorage.getItem("refreshToken");

      if (refreshToken) {
        await api.post("/auth/logout", {
          refreshToken,
        });
      }
    } catch (error) {
      console.error(error);
    }

    localStorage.removeItem("token");
    localStorage.removeItem("refreshToken");

    setUser(null);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export default AuthContext;