// src/infrastructure/repositories/CommentRepositoryImpl.ts
import type { CommentRepository, CommentsResponse } from "../../domain/repositories/CommentRepository";
import { Comment } from "../../domain/entities/Comment";
import { CommentApi } from "../api/CommentApi";

interface CommentData {
  id: number | string;
  body: string;
  postId: number | string;
  likes: number;
  user: {
    id: number | string;
    username: string;
    fullName: string;
  };
}

interface CommentApiResponse {
  comments: CommentData[];
  total: number;
  skip: number;
  limit: number;
}

export class CommentRepositoryImpl implements CommentRepository {
  async getComments(skip: number = 0, limit: number = 30): Promise<CommentsResponse> {
    try {
      const data: CommentApiResponse = await CommentApi.getComments(skip, limit);
      console.log("CommentRepositoryImpl getComments data:", data);

      const comments: Comment[] = data.comments.map((comment: CommentData) => 
        new Comment({
          id: Number.parseInt(comment.id as string, 10),
          body: comment.body,
          postId: Number.parseInt(comment.postId as string, 10),
          likes: comment.likes,
          user: {
            id: Number.parseInt(comment.user.id as string, 10),
            username: comment.user.username,
            fullName: comment.user.fullName,
          },
        })
      );

      return {
        comments,
        total: data.total,
        skip: data.skip,
        limit: data.limit,
      };
    } catch (error) {
      console.error("Error in CommentRepositoryImpl.getComments:", error);
      throw error;
    }
  }
}
