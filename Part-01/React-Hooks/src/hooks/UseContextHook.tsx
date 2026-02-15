import { useContext } from "react";
import { themeContext } from "../context/ThemeContext";

const UseContextHook = () => {
  const context = useContext(themeContext);

  if (!context) return null; // safety check
  const { theme, toggleTheme } = context;

  return (
    <div
      className={`${
        theme === "light" ? "bg-gray-200 text-black" : "bg-gray-800 text-white"
      } min-h-screen flex items-center justify-center`}
    >
      <button
        onClick={toggleTheme}
        className="px-4 py-2 bg-yellow-500 rounded shadow"
      >
        Toggle Theme
      </button>
    </div>
  );
};

export default UseContextHook;
