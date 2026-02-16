import UseEffectHook from "./hooks/UseEffectHook";
import UseStateHook from "./hooks/UseStateHook";
import DataFetcher from "./hooks/DataFetcher";
import ThemeProvider from "./context/ThemeProvider";
import UseContextHook from "./hooks/UseContextHook";
import CounterProvider from "./context/Practice 01/CounterProvider";
import Counter from "./context/Practice 01/Counter";
import AuthProvider from "./context/Practice 02/AuthProvider";
import ProtectedComponent from "./context/Practice 02/ProtectedComponent";
import UseRefHook from "./hooks/UseRefHook";

const App = () => {
  return (
    <ThemeProvider>
      <CounterProvider>
        <AuthProvider>
          <div className="bg-linear-to-br from-slate-100 to-slate-200 min-h-screen">
            <h1 className="text-6xl font-extrabold text-gray-700 text-center pt-5">
              Learn About Hooks 🪝
            </h1>
            {/* useState Hook */}
            <UseStateHook />
            {/* useEffect Hook */}
            <UseEffectHook />
            <DataFetcher />

            {/* Context-Api with useContext */}
            <UseContextHook />
            <Counter />
            <ProtectedComponent />
            {/* UseRef Hook */}
            <UseRefHook />
          </div>
        </AuthProvider>
      </CounterProvider>
    </ThemeProvider>
  );
};

export default App;
