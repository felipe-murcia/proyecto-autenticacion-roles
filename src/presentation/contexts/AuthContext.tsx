// src/presentation/context/AuthContext.tsx
import { createContext } from "react";
import { User } from "../../domain/entities/User";

export interface AuthContextProps {
  user: User | null;
  login: (usuario: string, password: string) => Promise<void>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextProps | undefined>(
  undefined
);
