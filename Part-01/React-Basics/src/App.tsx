import CardProps from "./components/Props";
import ReactJSX from "./components/ReactJSX";
import UserComponent from "./components/UserComponent";

const App = () => {
  return (
    <div>
      {/* JSX */}
      <ReactJSX />
      {/* Components */}
      <UserComponent />
      {/* Props */}
      <CardProps
        title="Iphone 17 Pro Max"
        description="iPhone 17 Pro Max features a 6.9-inch 120Hz ProMotion OLED display with up to 3,000 nits brightness and a durable aluminum unibody. Powered by the 3nm A19 Pro chip with 12GB RAM, it offers 256GB–2TB storage"
        price={1200}
        isAvailable={false}
        quantity={84}
      />
    </div>
  );
};

export default App;
