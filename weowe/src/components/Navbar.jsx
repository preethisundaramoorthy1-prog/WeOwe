import { Link } from "react-router-dom";
import { FaUserCircle, FaCog, FaBell } from "react-icons/fa";

function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">WeOwe</h2>

      <div className="nav-icons">
        <Link to="/profile">
          <FaUserCircle />
        </Link>

        <Link to="/settings">
          <FaCog />
        </Link>

        <Link to="/notifications">
          <FaBell />
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;