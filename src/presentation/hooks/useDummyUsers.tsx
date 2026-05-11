// src/presentation/hooks/useDummyUsers.tsx
import { useState, useEffect, useCallback } from "react";
import { DummyUser } from "../../domain/entities/DummyUser";
import { DummyUserRepositoryImpl } from "../../infrastructure/repositories/UserRepositoryImpl";
import { GetDummyUsersUseCase } from "../../application/useCases/GetDummyUsersUseCase";

export const useDummyUsers = () => {
  const [users, setUsers] = useState<DummyUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [total, setTotal] = useState(0);
  const [skip, setSkip] = useState(0);
  const [limit, setLimit] = useState(30);
  const [searchQuery, setSearchQuery] = useState("");

  const fetchUsers = useCallback(async () => {
    try {
      setLoading(true);
      const userRepository = new DummyUserRepositoryImpl();
      const getDummyUsersUseCase = new GetDummyUsersUseCase(userRepository);
      const result = await getDummyUsersUseCase.execute(skip, limit, searchQuery);
      
      setUsers(result.users);
      setTotal(result.total);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch users");
      console.error("Error fetching users:", err);
    } finally {
      setLoading(false);
    }
  }, [skip, limit, searchQuery]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  return {
    users,
    loading,
    error,
    total,
    skip,
    setSkip,
    limit,
    setLimit,
    searchQuery,
    setSearchQuery,
  };
};
