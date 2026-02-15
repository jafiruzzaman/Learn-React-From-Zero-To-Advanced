/*
    What is useEffect Hook
    useEffect is a React Hook that allows to perform some side-effect on functional component like data-fetching,subscription,manual DOM
  */

import { useEffect, useState } from "react";

const UseEffectHook = () => {
  const [count, setCount] = useState<number>(0);

  useEffect(() => {
    document.title = `Count: ${count}`;
  }, [count]);

  return (
    <div className="flex items-center justify-center mt-8">
      <div className="bg-white bg-opacity-90 rounded-3xl shadow-2xl py-12 px-8 flex flex-col items-center gap-2 max-w-sm w-full">
        <h1 className="text-2xl font-bold text-gray-800">useEffect Counter</h1>
        <p className="text-slate-500 text-sm">use simple useEffect hook</p>
        <div className="bg-slate-100 w-full text-center py-6 rounded-2xl">
        <p className="text-6xl font-bold text-gray-900">{count}</p>
        </div>

        <div className="flex gap-6 mt-8">
          <button
            onClick={() => setCount((prev) => prev - 1)}
            className="px-8 py-3 text-xl w-36 cursor-pointer font-bold text-white bg-rose-500 rounded-xl shadow-md hover:bg-rose-600 active:scale-95 transition-transform"
          >
            -
          </button>
          <button
            onClick={() => setCount((prev) => prev + 1)}
            className="px-6 py-3 text-3xl w-36 cursor-pointer font-bold text-white bg-green-500 rounded-xl shadow-md hover:bg-green-600 active:scale-95 transition-transform"
          >
            +
          </button>
        </div>
      </div>
    </div>
  );
};

export default UseEffectHook;
