import { createContext, useState } from "react";
import { API_BASE_URL, TOKEN } from "../api/prefix";
const tokenAPI = TOKEN();

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const userData = localStorage.getItem("userData");
    return userData ? JSON.parse(userData) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem("token"));

  const login = async (userInfo) => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${tokenAPI}`,
        },
        body: JSON.stringify(userInfo),
      });
      if (!response.ok) {
        throw new Error("Error HTTP: ", response.status);
      }
      const data = await response.json();
      localStorage.setItem('userData', JSON.stringify(data.user));
      localStorage.setItem('token', data.token);
      setUser(data.user);
      setToken(data.token);
      return data
    } catch (error) {
      localStorage.removeItem('userData');
      localStorage.removeItem('token');
      setUser(null);
      setToken(null);
      throw error;
    }
  };

  const logOut = () => {
      localStorage.removeItem('userData');
      localStorage.removeItem('token');
      setUser(null);
      setToken(null);
  };

  const values = {
    user,
    token,
    login,
    logOut,
    isAuthenticated: !!token,
  };

  return (<AuthContext value={values}>{children}</AuthContext>);
};
