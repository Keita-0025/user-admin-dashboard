export type { JsonPlaceholderUser } from "../../../shared/types";

// --- useLogin フックの戻り値の型 ---

export type UseLoginReturn = {
  login: (id: string, email: string) => Promise<boolean>;
  error: string | null;
  resetError: () => void;
};
