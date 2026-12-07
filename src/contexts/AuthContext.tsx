// import { createContext, useState, useEffect } from "react";
// import type { ReactNode } from "react";
// import type { User } from "../types/auth.types";
// import authService from "../api/services/authService";

// interface AuthContextType {
//   user: User | null;
//   token: string | null;
//   isAuthenticated: boolean;
//   isLoading: boolean;
//   login: (email: string, password: string) => Promise<void>;
//   register: (
//     name: string,
//     email: string,
//     password: string,
//     password_confirmation: string,
//   ) => Promise<void>;
//   logout: () => Promise<void>;
//   updateUser: (user: User) => void;
// }

// export const AuthContext = createContext<AuthContextType>(
//   {} as AuthContextType,
// );

// export const AuthProvider = ({ children }: { children: ReactNode }) => {
//   const [user, setUser] = useState<User | null>(null);
//   const [token, setToken] = useState<string | null>(null);
//   const [isLoading, setIsLoading] = useState(true);

//   // useEffect(() => {
//   //   const savedToken = localStorage.getItem("token");
//   //   const savedUser = localStorage.getItem("user");

//   //   if (savedToken && savedUser) {
//   //     setToken(savedToken);
//   //     setUser(JSON.parse(savedUser));
//   //   }
//   //   setIsLoading(false);
//   // }, []);
//   useEffect(() => {
//     const initAuth = async () => {
//       const savedToken = localStorage.getItem("token");
//       const savedUser = localStorage.getItem("user");

//       if (!savedToken || !savedUser) {
//         setIsLoading(false);
//         return; // 👈 bail early, no API call
//       }

//       setToken(savedToken);
//       setUser(JSON.parse(savedUser));

//       // Optionally verify token is still valid
//       try {
//         const response = await authService.getMe();
//         setUser(response.data);
//         localStorage.setItem("user", JSON.stringify(response.data));
//       } catch {
//         // Token expired or invalid
//         localStorage.removeItem("token");
//         localStorage.removeItem("user");
//         setToken(null);
//         setUser(null);
//       }

//       setIsLoading(false);
//     };
//     initAuth();
//   }, []);

//   // ---------- LOGIN ----------

//   const login = async (email: string, password: string) => {
//     const response = await authService.login({ email, password });
//     const { token: newToken, user: newUser } = response.data;
//     setToken(newToken);
//     setUser(newUser);
//     localStorage.setItem("token", newToken);
//     localStorage.setItem("user", JSON.stringify(newUser));
//   };

//   // ---------- REGISTER ----------

//   const register = async (
//     name: string,
//     email: string,
//     password: string,
//     password_confirmation: string,
//   ) => {
//     const response = await authService.register({
//       name,
//       email,
//       password,
//       password_confirmation,
//     });
//     const { token: newToken, user: newUser } = response.data;

//     setToken(newToken);
//     setUser(newUser);
//     localStorage.setItem("token", newToken);
//     localStorage.setItem("user", JSON.stringify(newUser));
//   };

//   // ---------- LOGOUT ----------
//   const logout = async () => {
//     try {
//       await authService.logout();
//     } catch {
//       // Even if API fails, clear local state
//     } finally {
//       setToken(null);
//       setUser(null);
//       localStorage.removeItem("token");
//       localStorage.removeItem("user");
//     }
//   };

//   // ---------- UPDATE USER ----------
//   const updateUser = (updatedUser: User) => {
//     setUser(updatedUser);
//     localStorage.setItem("user", JSON.stringify(updatedUser));
//   };

//   return (
//     <AuthContext.Provider
//       value={{
//         user,
//         token,
//         isAuthenticated: !!token,
//         isLoading,
//         login,
//         register,
//         logout,
//         updateUser,
//       }}
//     >
//       {children}
//     </AuthContext.Provider>
//   );
// };

import { createContext, useState, useEffect, useCallback } from "react";
import type { ReactNode } from "react";
import type { User } from "../types/auth.types";
import API from "../api/axios";
import toast from "react-hot-toast";

const ADMIN_PREFIX = import.meta.env.VITE_ADMIN_PREFIX_PATH;

// console.log(import.meta.env.VITE_ADMIN_PREFIX_PATH);

interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  isAdmin: boolean;
  adminLogin: (email: string, password: string) => Promise<void>;
  customerLogin: (email: string, password: string) => Promise<void>;
  customerRegister: (data: {
    name: string;
    email: string;
    password: string;
    password_confirmation: string;
  }) => Promise<void>;
  logout: () => Promise<void>;
  updateUser: (user: User) => void;
}

export const AuthContext = createContext<AuthContextType>(
  {} as AuthContextType,
);

const ADMIN_ROLES = ["super_admin", "admin1", "admin2"];

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // ─── Restore session on mount ───────────────────────────
  useEffect(() => {
    const initAuth = async () => {
      const savedToken = localStorage.getItem("token");
      const savedUser = localStorage.getItem("user");

      if (!savedToken || !savedUser) {
        setIsLoading(false);
        return;
      }

      setToken(savedToken);
      setUser(JSON.parse(savedUser));

      try {
        // Verify token — call the right "me" endpoint based on role
        const parsedUser = JSON.parse(savedUser);
        const meEndpoint = ADMIN_ROLES.includes(parsedUser.role)
          ? `${ADMIN_PREFIX}/me`
          : `/customers/me`;
        const res = await API.get(meEndpoint);
        const freshUser = res.data?.data ?? res.data;
        setUser(freshUser);
        localStorage.setItem("user", JSON.stringify(freshUser));
      } catch {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setToken(null);
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };
    initAuth();
  }, []);

  // ─── Admin login ────────────────────────────────────────
  const adminLogin = useCallback(async (email: string, password: string) => {
    try {
      const res = await API.post(`${ADMIN_PREFIX}/login`, { email, password });
      const payload = res.data?.data ?? res.data;
      const { token: newToken, user: newUser } = payload;

      if (!ADMIN_ROLES.includes(newUser.role)) {
        throw new Error("You do not have admin access.");
      }

      setToken(newToken);
      setUser(newUser);
      localStorage.setItem("token", newToken);
      localStorage.setItem("user", JSON.stringify(newUser));
    } catch (err: any) {
      const msg = err?.message ?? "Login failed.";
      toast.error(msg);
      throw err;
    }
  }, []);

  // ─── Customer login ────────────────────────────────────
  const customerLogin = useCallback(async (email: string, password: string) => {
    try {
      const res = await API.post(`/customers/login`, { email, password });
      const payload = res.data?.data ?? res.data;
      const { token: newToken, user: newUser } = payload;

      setToken(newToken);
      setUser(newUser);
      localStorage.setItem("token", newToken);
      localStorage.setItem("user", JSON.stringify(newUser));
    } catch (err: any) {
      const msg = err?.message ?? "Login failed.";
      toast.error(msg);
      throw err;
    }
  }, []);

  // ─── Customer register ─────────────────────────────────
  const customerRegister = useCallback(
    async (data: {
      name: string;
      email: string;
      password: string;
      password_confirmation: string;
    }) => {
      try {
        const res = await API.post(`/customers/register`, data);
        const payload = res.data?.data ?? res.data;
        const { token: newToken, user: newUser } = payload;
        setToken(newToken);
        setUser(newUser);
        localStorage.setItem("token", newToken);
        localStorage.setItem("user", JSON.stringify(newUser));
      } catch (err: any) {
        toast.error(err?.message ?? "Registration failed.");
        throw err;
      }
    },
    [],
  );

  // ─── Logout ────────────────────────────────────────────
  const logout = useCallback(async () => {
    const isAdmin = user && ADMIN_ROLES.includes(user.role);
    const endpoint = isAdmin ? `${ADMIN_PREFIX}/logout` : `/customers/logout`;
    try {
      await API.post(endpoint);
    } catch {
      // silent
    } finally {
      setToken(null);
      setUser(null);
      localStorage.removeItem("token");
      localStorage.removeItem("user");
    }
  }, [user]);

  const updateUser = useCallback((updatedUser: User) => {
    setUser(updatedUser);
    localStorage.setItem("user", JSON.stringify(updatedUser));
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!token,
        isLoading,
        isAdmin: !!user && ADMIN_ROLES.includes(user.role),
        adminLogin,
        customerLogin,
        customerRegister,
        logout,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
