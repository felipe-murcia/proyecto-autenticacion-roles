// src/domain/repositories/PostRepository.ts
import { Post } from "../entities/Post";

export interface PostsResponse {
  posts: Post[];
  total: number;
  skip: number;
  limit: number;
}

export interface PostRepository {
  getPosts(skip?: number, limit?: number): Promise<PostsResponse>;
}
