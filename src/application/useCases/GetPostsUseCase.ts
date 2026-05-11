// src/application/useCases/GetPostsUseCase.ts
import type { PostRepository, PostsResponse } from "../../domain/repositories/PostRepository";

export class GetPostsUseCase {
  private postRepository: PostRepository;

  constructor(postRepository: PostRepository) {
    this.postRepository = postRepository;
  }

  async execute(skip: number = 0, limit: number = 30): Promise<PostsResponse> {
    console.log("Executing GetPostsUseCase with skip:", skip, "limit:", limit);
    const result = await this.postRepository.getPosts(skip, limit);
    console.log("GetPostsUseCase result:", result);
    return result;
  }
}
