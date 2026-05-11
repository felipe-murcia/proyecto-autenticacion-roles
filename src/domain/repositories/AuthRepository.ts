// src/domain/repositories/AuthRepository.ts
import { User } from "../entities/User";

export interface AuthRepository {
  login(email: string, password: string): Promise<User>;
  getCurrentUser(accessToken: string): Promise<User | null>;
}
