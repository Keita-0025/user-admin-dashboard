import { useState, useEffect } from "react";
import axios from "axios";
import type { JsonPlaceholderUser } from "../../../shared/types";

export const useUsers = () => {
  const [users, setUsers] = useState<JsonPlaceholderUser[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;

    const fetchUsers = async () => {
      try {
        const response = await axios.get<JsonPlaceholderUser[]>(
          "https://jsonplaceholder.typicode.com/users"
        );
        if (!ignore) {
          setUsers(response.data);
        }
      } catch {
        if (!ignore) {
          setError("ユーザー一覧の取得に失敗しました");
        }
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    };

    fetchUsers();

    return () => {
      ignore = true;
    };
  }, []);

  return { users, isLoading, error };
};
