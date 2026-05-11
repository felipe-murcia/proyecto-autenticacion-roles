// src/infrastructure/api/PostApi.ts

import { HttpClient } from "../http/HttpClient ";

export const PostApi = {
  getPosts: async (skip: number = 0, limit: number = 30) => {
    try {
      const response = await HttpClient.get(`/posts?skip=${skip}&limit=${limit}`)
        .then(res => res.data)
        .catch(console.error);

      console.log("PostApi getPosts response:", response);
      return response;
    } catch (error) {
      console.error("Error fetching posts:", error);
      throw error;
    }
  },
};
