// src/domain/repositories/CommentRepository.ts
import { Comment } from "../entities/Comment";

export interface CommentsResponse {
  comments: Comment[];
  total: number;
  skip: number;
  limit: number;
}

export interface CommentRepository {
  getComments(skip?: number, limit?: number): Promise<CommentsResponse>;
}
