import { Link } from "react-router-dom";

function Landing() {
  return (
    <div className="landing">
      <h1>WeOwe</h1>
      <p>Split Expenses, Not Friendships</p>

      <Link to="/login">
        <button>Get Started</button>
      </Link>
    </div>
  );
}

export default Landing;