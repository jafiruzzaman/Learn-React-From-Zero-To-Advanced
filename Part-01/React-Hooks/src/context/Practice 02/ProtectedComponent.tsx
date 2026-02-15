import { useAuth } from "./useAuth";

const ProtectedComponent = () => {
  const { user, loggedIn, loggedOut } = useAuth();

  return (
    <div>
      {user ? (
        <>
          <p>Logged in as: {user.email}</p>
          <button onClick={loggedOut}>Logout</button>
        </>
      ) : (
        <button onClick={() => loggedIn("test@gmail.com", "123456")}>
          Login
        </button>
      )}
    </div>
  );
};

export default ProtectedComponent;
