import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">

      <h2>WeOwe</h2>

      <div>

        <Link to="/dashboard">
          Dashboard
        </Link>

        <Link to="/groups">
          Groups
        </Link>

        <Link to="/profile">
          Profile
        </Link>

      </div>

    </nav>
  );
}

export default Navbar;