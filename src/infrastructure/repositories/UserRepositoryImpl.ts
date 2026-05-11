// src/infrastructure/repositories/DummyUserRepositoryImpl.ts
import type { DummyUserRepository, DummyUsersResponse } from "../../domain/repositories/DummyUserRepository";
import { DummyUser, type Address, type Bank, type Company, type Crypto, type Hair } from "../../domain/entities/DummyUser";
import { DummyUserApi } from "../api/DummyUserApi";

interface UserData {
  id: number;
  firstName: string;
  lastName: string;
  maidenName: string;
  age: number;
  gender: string;
  email: string;
  phone: string;
  username: string;
  password: string;
  birthDate: string;
  image: string;
  bloodGroup: string;
  height: number;
  weight: number;
  eyeColor: string;
  hair: Hair;
  ip: string;
  address: Address;
  macAddress: string;
  university: string;
  bank: Bank;
  company: Company;
  ein: string;
  ssn: string;
  userAgent: string;
  crypto: Crypto;
  role: string;
}

interface ApiResponse {
  users: UserData[];
  total: number;
  skip: number;
  limit: number;
}

export class DummyUserRepositoryImpl implements DummyUserRepository {
  private mapUserData(user: UserData): DummyUser {
    return new DummyUser({
      id: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
      maidenName: user.maidenName,
      age: user.age,
      gender: user.gender,
      email: user.email,
      phone: user.phone,
      username: user.username,
      password: user.password,
      birthDate: user.birthDate,
      image: user.image,
      bloodGroup: user.bloodGroup,
      height: user.height,
      weight: user.weight,
      eyeColor: user.eyeColor,
      hair: user.hair,
      ip: user.ip,
      address: user.address,
      macAddress: user.macAddress,
      university: user.university,
      bank: user.bank,
      company: user.company,
      ein: user.ein,
      ssn: user.ssn,
      userAgent: user.userAgent,
      crypto: user.crypto,
      role: user.role,
    });
  }

  async getUsers(skip: number = 0, limit: number = 30): Promise<DummyUsersResponse> {
    try {
      const data: ApiResponse = await DummyUserApi.getUsers(skip, limit);
      console.log("DummyUserRepositoryImpl getUsers data:", data);

      const users: DummyUser[] = data.users.map((user: UserData) => this.mapUserData(user));

      return {
        users,
        total: data.total,
        skip: data.skip,
        limit: data.limit,
      };
    } catch (error) {
      console.error("Error in DummyUserRepositoryImpl.getUsers:", error);
      throw error;
    }
  }

  async searchUsers(query: string, skip: number = 0, limit: number = 30): Promise<DummyUsersResponse> {
    try {
      const data: ApiResponse = await DummyUserApi.searchUsers(query, skip, limit);
      console.log("DummyUserRepositoryImpl searchUsers data:", data);

      const users: DummyUser[] = data.users.map((user: UserData) => this.mapUserData(user));

      return {
        users,
        total: data.total,
        skip: data.skip,
        limit: data.limit,
      };
    } catch (error) {
      console.error("Error in DummyUserRepositoryImpl.searchUsers:", error);
      throw error;
    }
  }
}
