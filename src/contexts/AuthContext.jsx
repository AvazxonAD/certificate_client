import { createContext, useContext, useState, useEffect } from "react";
import { STORAGE_KEYS } from "@/constants";
import { apiClient } from "@/utils/api";

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth AuthProvider ichida ishlatilishi kerak");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Sahifa yuklanganda authentication holatin tekshirish
    checkAuthStatus();
  }, []);

  // Tab o'rtasida authentication holatini sinxronlashtirish
  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === STORAGE_KEYS.AUTH_TOKEN) {
        checkAuthStatus();
      }
    };

    // localStorage o'zgarishlarini kuzatish
    window.addEventListener("storage", handleStorageChange);

    // Bir xil tab ichidagi o'zgarishlarni kuzatish uchun custom event
    window.addEventListener("auth-change", checkAuthStatus);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("auth-change", checkAuthStatus);
    };
  }, []);

  const checkAuthStatus = () => {
    try {
      // sessionStorage dan tokenni olish
      const token = sessionStorage.getItem(STORAGE_KEYS.AUTH_TOKEN) || localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
      const userData = localStorage.getItem(STORAGE_KEYS.USER_DATA);

      if (token) {
        // API client ga tokenni o'rnatish
        apiClient.setToken(token);
        setIsAuthenticated(true);
        if (userData) {
          setUser(JSON.parse(userData));
        }
      } else {
        apiClient.setToken(null);
        setIsAuthenticated(false);
        setUser(null);
      }
    } catch (error) {
      console.error("Auth status tekshirishda xatolik:", error);
      apiClient.setToken(null);
      setIsAuthenticated(false);
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (username, password) => {
    try {
      // Backend ga POST sorov jo'natish
      const data = await apiClient.post("/auth/login", {
        username,
        password,
      });

      if (data.success) {
        const userData = {
          id: data?.user?.id,
          username: data?.user?.username,
          name: data?.user?.name,
          role: data?.user?.role,
        };

        // Token sessionStorage da saqlash
        sessionStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, data.token);
        localStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(userData));

        // API client ga tokenni o'rnatish
        apiClient.setToken(data.token);

        setIsAuthenticated(true);
        setUser(userData);

        // Boshqa tablarga signal berish
        window.dispatchEvent(new Event("auth-change"));

        return { success: true };
      } else {
        return { success: false, error: data.message || "Kirish xatoligi" };
      }
    } catch (error) {
      console.error("Login xatolik:", error);
      return {
        success: false,
        error: error.message || "Server bilan bog'lanishda xatolik",
      };
    }
  };

  const logout = () => {
    try {
      // Barcha tokenlarni o'chirish
      sessionStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
      localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
      localStorage.removeItem(STORAGE_KEYS.USER_DATA);

      // API client dan tokenni o'chirish
      apiClient.setToken(null);

      setIsAuthenticated(false);
      setUser(null);

      // Boshqa tablarga signal berish
      window.dispatchEvent(new Event("auth-change"));
    } catch (error) {
      console.error("Logout xatolik:", error);
    }
  };

  const value = {
    isAuthenticated,
    isLoading,
    user,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
