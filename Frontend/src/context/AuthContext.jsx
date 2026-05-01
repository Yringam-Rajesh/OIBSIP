import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import {
  loginUser,
  registerUser,
} from "../services/authService";

export const AuthContext =
  createContext();
const googleLogin = (userData) => {
  setUser(userData);
  localStorage.setItem("user", JSON.stringify(userData));
};

export function AuthProvider({
  children,
}) {
  const [user, setUser] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    const savedUser =
      localStorage.getItem(
        "user"
      );

    try {
      if (
        savedUser &&
        savedUser !== "undefined"
      ) {
        setUser(
          JSON.parse(savedUser)
        );
      }
    } catch (error) {
      localStorage.removeItem(
        "user"
      );
    }

    setLoading(false);
  }, []);

  const login = async (
    email,
    password
  ) => {
    const { data } =
      await loginUser({
        email,
        password,
      });

    localStorage.setItem(
      "token",
      data.token
    );

    localStorage.setItem(
      "user",
      JSON.stringify(
        data.user
      )
    );

    setUser(data.user);
  };

  const register = async (
    name,
    email,
    password
  ) => {
    await registerUser({
      name,
      email,
      password,
    });
  };

  const logout = () => {
    localStorage.removeItem(
      "token"
    );
    localStorage.removeItem(
      "user"
    );
    setUser(null);
  };

  const isAuthenticated =
    !!localStorage.getItem(
      "token"
    );

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
        isAuthenticated,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () =>
  useContext(AuthContext);