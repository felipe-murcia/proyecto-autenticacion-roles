// src/domain/repositories/DummyUserRepository.ts
import { DummyUser } from "../entities/DummyUser";

export interface DummyUsersResponse {
  users: DummyUser[];
  total: number;
  skip: number;
  limit: number;
}

export interface DummyUserRepository {
  getUsers(skip?: number, limit?: number): Promise<DummyUsersResponse>;
  searchUsers(query: string, skip?: number, limit?: number): Promise<DummyUsersResponse>;
}
