import { Button } from "./components/ui/button";
import { Input } from "./components/ui/input";

const App = () => {
  return (
    <div>
      <Input type="text" placeholder="Enter your Email" />
      <Button className="cursor-pointer active:scale-95">submit</Button>
    </div>
  );
};

export default App;
