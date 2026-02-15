import { createContext } from "react";

/* Define Types for AuthContext  */
export interface User {
  email: string;
  password: string;
}
export type AuthContextType = {
  user: User | null;
  loggedIn: (email: string, password: string) => void;
  loggedOut: () => void;
};
export const AuthContext = createContext<AuthContextType | undefined>(
  undefined,
);
