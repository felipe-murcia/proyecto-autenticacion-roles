// src/application/useCases/GetDummyUsersUseCase.ts
import type { DummyUserRepository, DummyUsersResponse } from "../../domain/repositories/DummyUserRepository";

export class GetDummyUsersUseCase {
  private userRepository: DummyUserRepository;

  constructor(userRepository: DummyUserRepository) {
    this.userRepository = userRepository;
  }

  async execute(skip: number = 0, limit: number = 30, searchQuery?: string): Promise<DummyUsersResponse> {
    if (searchQuery && searchQuery.trim()) {
      console.log("Executing GetDummyUsersUseCase (search) with query:", searchQuery, "skip:", skip, "limit:", limit);
      const result = await this.userRepository.searchUsers(searchQuery, skip, limit);
      console.log("GetDummyUsersUseCase search result:", result);
      return result;
    }
    
    console.log("Executing GetDummyUsersUseCase with skip:", skip, "limit:", limit);
    const result = await this.userRepository.getUsers(skip, limit);
    console.log("GetDummyUsersUseCase result:", result);
    return result;
  }
}
