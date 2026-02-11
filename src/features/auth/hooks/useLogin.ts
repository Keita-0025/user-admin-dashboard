import { useState, useCallback } from "react";
import axios from "axios";
import type { JsonPlaceholderUser, UseLoginReturn } from "../types";

export const useLogin = (
  setIsLoading: (loading: boolean) => void
): UseLoginReturn => {
  const [error, setError] = useState<string | null>(null);

  const resetError = useCallback(() => {
    setError(null);
  }, []);

  const login = useCallback(
    async (id: string, email: string): Promise<boolean> => {
      const numId = parseInt(id, 10);
      if (isNaN(numId)) {
        setError("ユーザーIDは数値で入力してください");
        return false;
      }

      setIsLoading(true);
      setError(null);

      try {
        const response = await axios.get<JsonPlaceholderUser>(
          `https://jsonplaceholder.typicode.com/users/${numId}`
        );
        const user = response.data;

        if (user.email.trim().toLowerCase() === email.trim().toLowerCase()) {
          return true;
        } else {
          setIsLoading(false);
          setError("ユーザーIDとメールアドレスが一致しません");
          return false;
        }
      } catch (err) {
        setIsLoading(false);
        if (axios.isAxiosError(err) && err.response?.status === 404) {
          setError("ユーザーが見つかりません");
        } else {
          setError("通信に失敗しました。再度お試しください");
        }
        return false;
      }
    },
    [setIsLoading]
  );

  return { login, error, resetError };
};
