import { createContext } from "react";
import type { JsonPlaceholderUser } from "../types";

export type AuthContextType = {
  currentUser: JsonPlaceholderUser | null;
  setCurrentUser: (user: JsonPlaceholderUser | null) => void;
  logout: () => void;
};

export const AuthContext = createContext<AuthContextType | null>(null);
