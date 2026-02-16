import Button from "./components/Button";
import Card from "./components/Card";
import Variant from "./components/Variant";

const App = () => {
  return (
    <div className=" bg-slate-700">
      <h1 className="text-5xl text-white text-center font-extrabold capitalize py-16">
        welcome to framer-motion{" "}
      </h1>
      <div className="flex items-center justify-center min-h-screen flex-col">
        <Button />
        <Card />
        <Variant />
      </div>
    </div>
  );
};

export default App;
