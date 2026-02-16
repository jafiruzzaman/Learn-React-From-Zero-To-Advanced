const App = () => {
  return (
    <div>
      <button className="btn btn-primary">click me</button>
      {/* theme Switch */}
      <input
        type="checkbox"
        value="synthwave"
        className="toggle theme-controller"
      />
    </div>
  );
};

export default App;
