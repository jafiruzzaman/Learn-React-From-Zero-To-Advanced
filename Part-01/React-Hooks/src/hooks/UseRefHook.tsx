import { useEffect, useRef } from "react";

const UseRefHook = () => {
  const inputRef = useRef<HTMLInputElement | null>(null);
  useEffect(() => {
    console.log(`input ref`, inputRef.current);
  }, []);

  return (
    <div className="flex items-center justify-center bg-slate-200 min-h-screen">
      <div className="bg-white min-w-2/5 min-h-40 rounded-xl flex items-center justify-center">
        <input
          type="text"
          className="w-fit px-2 py-2"
          placeholder="Enter Your Name"
          ref={inputRef}
          name="name"
          autoComplete="false"
        />
      </div>
    </div>
  );
};

export default UseRefHook;
