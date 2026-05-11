// src/presentation/hooks/useComments.tsx
import { useState, useEffect, useCallback } from "react";
import { Comment } from "../../domain/entities/Comment";
import { CommentRepositoryImpl } from "../../infrastructure/repositories/CommentRepositoryImpl";
import { GetCommentsUseCase } from "../../application/useCases/GetCommentsUseCase";

export const useComments = () => {
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [total, setTotal] = useState(0);
  const [skip, setSkip] = useState(0);
  const [limit, setLimit] = useState(30);

  const fetchComments = useCallback(async () => {
    try {
      setLoading(true);
      const commentRepository = new CommentRepositoryImpl();
      const getCommentsUseCase = new GetCommentsUseCase(commentRepository);
      const result = await getCommentsUseCase.execute(skip, limit);
      
      setComments(result.comments);
      setTotal(result.total);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch comments");
      console.error("Error fetching comments:", err);
    } finally {
      setLoading(false);
    }
  }, [skip, limit]);

  useEffect(() => {
    fetchComments();
  }, [fetchComments]);

  return {
    comments,
    loading,
    error,
    total,
    skip,
    setSkip,
    limit,
    setLimit,
  };
};
