import UseEffectHook from "./hooks/UseEffectHook";
import UseStateHook from "./hooks/UseStateHook";
import DataFetcher from "./hooks/DataFetcher";

const App = () => {
  return (
    <div className="bg-gradient-to-br from-slate-100 to-slate-200 min-h-screen">
      <h1 className="text-6xl font-extrabold text-gray-700 text-center pt-5">
        Learn About Hooks 🪝
      </h1>
      {/* useState Hook */}
      <UseStateHook />
      {/* useEffect Hook */}
      <UseEffectHook />
      <DataFetcher />
    </div>
  );
};

export default App;
