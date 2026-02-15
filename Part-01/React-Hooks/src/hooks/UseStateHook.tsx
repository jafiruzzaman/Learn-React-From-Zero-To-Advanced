/*
  What is State?
  State is a way to store and manage data
  that can change over time and trigger re-renders.

  What is Hook?
  Hooks are features introduced in React 16.8
  that let function components use state and
  other React features without classes.

  What is useState?
  useState is a Hook that allows function
  components to create and manage state.
*/

import { useState } from "react";

const UseStateHook = () => {
  const [count, setCount] = useState<number>(0);

  const handleIncrement = () => setCount((prev) => prev + 1);
  const handleDecrement = () => setCount((prev) => prev - 1);
  const handleReset = () => setCount(0);

  return (
    <main className="flex items-center justify-center mt-8 ">
      <section className="w-full max-w-sm rounded-3xl bg-white p-8 shadow-xl">
        {/* Header */}
        <header className="mb-6 text-center">
          <h1 className="text-2xl font-bold text-slate-800">Counter App</h1>
          <p className="text-sm text-slate-500">
            Simple state management using useState
          </p>
        </header>

        {/* Counter Display */}
        <div className="mb-8 rounded-2xl bg-slate-100 py-6 text-center p-3">
          <span className="text-6xl font-extrabold text-slate-800">
            {count}
          </span>
        </div>

        {/* Actions */}
        <div className="grid grid-cols-3 gap-4">
          <button
            onClick={handleDecrement}
            className="rounded-xl bg-rose-500 py-3 text-xl font-bold text-white transition hover:bg-rose-600 active:scale-95"
          >
            −
          </button>

          <button
            onClick={handleReset}
            className="rounded-xl bg-slate-300 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-400 active:scale-95"
          >
            Reset
          </button>

          <button
            onClick={handleIncrement}
            className="rounded-xl bg-emerald-500 py-3 text-xl font-bold text-white transition hover:bg-emerald-600 active:scale-95"
          >
            +
          </button>
        </div>
      </section>
    </main>
  );
};

export default UseStateHook;
