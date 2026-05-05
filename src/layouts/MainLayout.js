import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function MainLayout({ children }) {
  const { user, logout } = useAuth();

  return (
    <div>
      <nav>
        <Link to="/home">Home</Link> |{" "}
        <Link to="/tasks">Tasks</Link> |{" "}
        <Link to="/about">About</Link> |{" "}
        {user && <button onClick={logout}>Logout</button>}
      </nav>

      <hr />
      {children}
    </div>
  );
}

export default MainLayout;