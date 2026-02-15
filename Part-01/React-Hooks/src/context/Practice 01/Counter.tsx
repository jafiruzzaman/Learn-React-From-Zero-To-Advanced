import { useContext } from "react";
import { CounterContext, type CounterContextType } from "./CounterContext";

const Counter = () => {
  const { count, increment, decrement } = useContext<
    CounterContextType | undefined
  >(CounterContext);
  return (
    <div>
      <h1>{count}</h1>
      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
    </div>
  );
};

export default Counter;
