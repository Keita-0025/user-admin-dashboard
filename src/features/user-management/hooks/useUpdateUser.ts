import { useState, useCallback } from "react";
import axios from "axios";
import type { JsonPlaceholderUser } from "../../../shared/types";

export const useUpdateUser = () => {
  const [isUpdating, setIsUpdating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const updateUser = useCallback(
    async (user: JsonPlaceholderUser): Promise<JsonPlaceholderUser | null> => {
      setIsUpdating(true);
      setError(null);

      try {
        const response = await axios.put<JsonPlaceholderUser>(
          `https://jsonplaceholder.typicode.com/users/${user.id}`,
          user
        );
        return response.data;
      } catch {
        setError("ユーザー情報の更新に失敗しました");
        return null;
      } finally {
        setIsUpdating(false);
      }
    },
    []
  );

  return { updateUser, isUpdating, error };
};
