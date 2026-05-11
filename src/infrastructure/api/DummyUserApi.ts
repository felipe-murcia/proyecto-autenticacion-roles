// src/infrastructure/api/DummyUserApi.ts

import { HttpClient } from "../http/HttpClient ";

export const DummyUserApi = {
  getUsers: async (skip: number = 0, limit: number = 30) => {
    try {
      const response = await HttpClient.get(`/users?skip=${skip}&limit=${limit}`)
        .then(res => res.data)
        .catch(console.error);

      console.log("DummyUserApi getUsers response:", response);
      return response;
    } catch (error) {
      console.error("Error fetching users:", error);
      throw error;
    }
  },

  searchUsers: async (query: string, skip: number = 0, limit: number = 30) => {
    try {
      const response = await HttpClient.get(`/users/search?q=${encodeURIComponent(query)}&skip=${skip}&limit=${limit}`)
        .then(res => res.data)
        .catch(console.error);

      console.log("DummyUserApi searchUsers response:", response);
      return response;
    } catch (error) {
      console.error("Error searching users:", error);
      throw error;
    }
  },
};
