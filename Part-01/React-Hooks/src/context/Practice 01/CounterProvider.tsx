import { useState, type FC, type ReactNode } from "react";
import { CounterContext } from "./CounterContext";
interface CounterProviderTypes {
  children: ReactNode;
}
const CounterProvider: FC<CounterProviderTypes> = ({ children }) => {
  const [count, setCount] = useState<number>(0);
  const increment = () => setCount((prev) => prev + 1);
  const decrement = () => setCount((prev) => prev - 1);
  return (
    <CounterContext.Provider value={{ count, increment, decrement }}>
      {children}
    </CounterContext.Provider>
  );
};

export default CounterProvider;
