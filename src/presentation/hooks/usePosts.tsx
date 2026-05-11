// src/presentation/hooks/usePosts.tsx
import { useState, useEffect } from "react";
import { Post } from "../../domain/entities/Post";
import { PostRepositoryImpl } from "../../infrastructure/repositories/PostRepositoryImpl";
import { GetPostsUseCase } from "../../application/useCases/GetPostsUseCase";

export const usePosts = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [total, setTotal] = useState(0);
  const [skip, setSkip] = useState(0);
  const [limit, setLimit] = useState(30);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        const postRepository = new PostRepositoryImpl();
        const getPostsUseCase = new GetPostsUseCase(postRepository);
        const result = await getPostsUseCase.execute(skip, limit);
        
        setPosts(result.posts);
        setTotal(result.total);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to fetch posts");
        console.error("Error fetching posts:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, [skip, limit]);

  return {
    posts,
    loading,
    error,
    total,
    skip,
    setSkip,
    limit,
    setLimit,
  };
};
