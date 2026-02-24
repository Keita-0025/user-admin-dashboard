import { useState, useCallback } from "react";
import axios from "axios";
import type { JsonPlaceholderUser, UseLoginReturn } from "../types";
import { useAuth } from "../../../shared/hooks/useAuth";

export const useLogin = (
  setIsLoading: (loading: boolean) => void
): UseLoginReturn => {
  const { setCurrentUser } = useAuth();
  const [error, setError] = useState<string | null>(null);

  const resetError = useCallback(() => {
    setError(null);
  }, []);

  const login = useCallback(
    async (id: string, email: string): Promise<boolean> => {
      setIsLoading(true);
      setError(null);

      if (!id.trim() && !email.trim()) {
        await new Promise((resolve) => setTimeout(resolve, 500));
        setIsLoading(false);
        setError("ユーザーIDとメールアドレスを入力してください");
        return false;
      }
      if (!id.trim()) {
        await new Promise((resolve) => setTimeout(resolve, 500));
        setIsLoading(false);
        setError("ユーザーIDを入力してください");
        return false;
      }
      if (!email.trim()) {
        await new Promise((resolve) => setTimeout(resolve, 500));
        setIsLoading(false);
        setError("メールアドレスを入力してください");
        return false;
      }

      const numId = parseInt(id, 10);
      if (isNaN(numId)) {
        await new Promise((resolve) => setTimeout(resolve, 500));
        setIsLoading(false);
        setError("ユーザーIDは数値で入力してください");
        return false;
      }

      try {
        const response = await axios.get<JsonPlaceholderUser>(
          `https://jsonplaceholder.typicode.com/users/${numId}`
        );
        const user = response.data;

        if (user.email.trim().toLowerCase() === email.trim().toLowerCase()) {
          setCurrentUser(user);
          return true;
        } else {
          await new Promise((resolve) => setTimeout(resolve, 500));
          setIsLoading(false);
          setError("ユーザーIDとメールアドレスが一致しません");
          return false;
        }
      } catch (err) {
        await new Promise((resolve) => setTimeout(resolve, 500));
        setIsLoading(false);
        if (axios.isAxiosError(err) && err.response?.status === 404) {
          setError("ユーザーが見つかりません");
        } else {
          setError("通信に失敗しました。再度お試しください");
        }
        return false;
      }
    },
    [setIsLoading, setCurrentUser]
  );

  return { login, error, resetError };
};
