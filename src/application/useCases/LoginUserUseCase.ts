// src/application/useCases/loginUser/LoginUserUseCase.ts
import type { AuthRepository } from "../../domain/repositories/AuthRepository";
import { User } from "../../domain/entities/User";

export class LoginUserUseCase {

  private authRepository: AuthRepository;

  constructor(authRepository: AuthRepository) {
    this.authRepository = authRepository;
  }
  async execute(usuario: string, password: string): Promise<User> {
    console.log("Executing LoginUserUseCase with", usuario, password);
    const res = await this.authRepository.login(usuario, password);
    console.log("LoginUserUseCase result:", res);
    return res;
  }
}
