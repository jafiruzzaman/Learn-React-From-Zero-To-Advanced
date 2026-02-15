import { createContext } from "react";

/* Define Interfaces for Cont */
export type CounterContextType = {
  count: number;
  increment: () => void;
  decrement: () => void;
};

export const CounterContext = createContext<CounterContextType | undefined>(
  undefined,
);
