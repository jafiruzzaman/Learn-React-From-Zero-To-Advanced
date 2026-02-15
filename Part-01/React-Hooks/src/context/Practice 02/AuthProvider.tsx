import { useState, type ReactNode } from "react";
import { AuthContext, type User } from "./AuthContext";
interface AuthProviderProps {
  children: ReactNode;
}
const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<User | null>({
    email: "",
    password: "",
  });
  const loggedIn = (email: string, password: string) =>
    setUser({ email, password });
  const loggedOut = () => setUser(null);
  return (
    <AuthContext.Provider value={{ user, loggedIn, loggedOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
