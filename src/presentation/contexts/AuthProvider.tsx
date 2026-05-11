// src/presentation/context/AuthProvider.tsx
import type { ReactNode }from "react";
import { useState } from "react";
import { AuthContext } from "./AuthContext";
import { User } from "../../domain/entities/User";

import { AuthRepositoryImpl } from "../../infrastructure/repositories/AuthRepositoryImpl";
import { LoginUserUseCase } from "../../application/useCases/LoginUserUseCase";
//import { LoginUserUseCase } from "../../../application/useCases/loginUser/LoginUserUseCase";

const authRepository = new AuthRepositoryImpl();
const loginUseCase = new LoginUserUseCase(authRepository);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  const login = async (email: string, password: string) => {
    const loggedUser = await loginUseCase.execute(email, password);
    setUser(loggedUser);
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
