// src/infrastructure/repositories/PostRepositoryImpl.ts
import type { PostRepository, PostsResponse } from "../../domain/repositories/PostRepository";
import { Post } from "../../domain/entities/Post";
import { PostApi } from "../api/PostApi";

interface PostApiResponse {
  id: number;
  title: string;
  body: string;
  tags: string[];
  reactions: {
    likes: number;
    dislikes: number;
  };
  views: number;
  userId: number;
}

export class PostRepositoryImpl implements PostRepository {
  async getPosts(skip: number = 0, limit: number = 30): Promise<PostsResponse> {
    try {
      const data: { posts: PostApiResponse[]; total: number; skip: number; limit: number } = await PostApi.getPosts(skip, limit);
      console.log("PostRepositoryImpl getPosts data:", data);

      const posts: Post[] = data.posts.map((post: PostApiResponse) => 
        new Post({
          id: post.id,
          title: post.title,
          body: post.body,
          tags: post.tags,
          reactions: post.reactions,
          views: post.views,
          userId: post.userId,
        })
      );

      return {
        posts,
        total: data.total,
        skip: data.skip,
        limit: data.limit,
      };
    } catch (error) {
      console.error("Error in PostRepositoryImpl.getPosts:", error);
      throw error;
    }
  }
}
