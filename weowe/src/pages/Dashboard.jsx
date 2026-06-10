import Navbar from "../components/Navbar";

function Dashboard() {
  return (
    <>
      <Navbar />

      <div className="dashboard">

        <div className="welcome-card">
          <h2>Welcome Back 👋</h2>
          <p>Manage your expenses easily.</p>
        </div>

        <div className="balance-card">
          <h3>Total Balance</h3>
          <h1>₹35,100</h1>
        </div>

        <div className="stats">

          <div className="card owe">
            <h3>You Owe</h3>
            <h2>₹2,500</h2>
          </div>

          <div className="card owed">
            <h3>You Are Owed</h3>
            <h2>₹4,000</h2>
          </div>

          <div className="card net">
            <h3>Net Balance</h3>
            <h2>₹1,500</h2>
          </div>

        </div>

        <div className="card">
          <h3>Recent Activity</h3>
          <p>Goa Trip Expense Added</p>
          <p>Charlie Settled ₹300</p>
          <p>New Group Created</p>
        </div>

      </div>
    </>
  );
}

export default Dashboard;