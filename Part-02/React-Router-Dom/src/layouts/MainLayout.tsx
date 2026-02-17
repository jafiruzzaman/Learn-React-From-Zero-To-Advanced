import { NavLink, Outlet } from "react-router-dom";

const MainLayout = () => {
  return (
    <>
      <header className="flex items-center justify-between">
        {/* Logo */}
        <div className="text-2xl font-bold text-gray-800">
          Jafiruzzaman <span className="text-teal-500">.</span>
        </div>
        <nav className="">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>
      </header>
      <Outlet />
      {/* Footer Goes here */}
      <p className="fixed bottom-0 left-0 right-0 py-3 bg-gray-700 text-white text-center font-medium capitalize">
        this is footer
      </p>
    </>
  );
};

export default MainLayout;
