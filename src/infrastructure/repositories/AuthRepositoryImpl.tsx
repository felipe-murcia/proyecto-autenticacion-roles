// src/infrastructure/repositories/AuthRepositoryImpl.ts
import type { AuthRepository } from "../../domain/repositories/AuthRepository";
import { User } from "../../domain/entities/User";
import { AuthApi } from "../api/auth/AuthApi";

export class AuthRepositoryImpl implements AuthRepository {
  async login(usuario: string, password: string): Promise<User> {
    const data: any = await AuthApi.login(usuario, password);
    console.log("AuthRepositoryImpl login data:", data);
    const resData: any = await AuthApi.getUser(data.accessToken); 
    return new User({  role: resData.role, ...resData });
  }

  async getCurrentUser(accessToken: string): Promise<User | null> {   
    const resData: any = await AuthApi.getUser(accessToken); 
    return new User({  role: resData.role, ...resData });
  }
}
