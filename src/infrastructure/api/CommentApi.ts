// src/infrastructure/api/CommentApi.ts

import { HttpClient } from "../http/HttpClient ";

export const CommentApi = {
  getComments: async (skip: number = 0, limit: number = 30) => {
    try {
      const response = await HttpClient.get(`/comments?skip=${skip}&limit=${limit}`)
        .then(res => res.data)
        .catch(console.error);

      console.log("CommentApi getComments response:", response);
      return response;
    } catch (error) {
      console.error("Error fetching comments:", error);
      throw error;
    }
  },
};
