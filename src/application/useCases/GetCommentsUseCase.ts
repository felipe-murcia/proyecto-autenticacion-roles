// src/application/useCases/GetCommentsUseCase.ts
import type { CommentRepository, CommentsResponse } from "../../domain/repositories/CommentRepository";

export class GetCommentsUseCase {
  private commentRepository: CommentRepository;

  constructor(commentRepository: CommentRepository) {
    this.commentRepository = commentRepository;
  }

  async execute(skip: number = 0, limit: number = 30): Promise<CommentsResponse> {
    console.log("Executing GetCommentsUseCase with skip:", skip, "limit:", limit);
    const result = await this.commentRepository.getComments(skip, limit);
    console.log("GetCommentsUseCase result:", result);
    return result;
  }
}
