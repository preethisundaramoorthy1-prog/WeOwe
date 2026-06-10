import { useState } from "react";
import Navbar from "../components/Navbar";

function Settings() {
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [currency, setCurrency] = useState("INR");

  return (
    <>
      <Navbar />

      <div className="settings-container">
        <div className="settings-card">

          <h2>Settings</h2>

          <div className="setting-item">
            <span>🌙 Dark Mode</span>
            <input
              type="checkbox"
              checked={darkMode}
              onChange={() => setDarkMode(!darkMode)}
            />
          </div>

          <div className="setting-item">
            <span>🔔 Notifications</span>
            <input
              type="checkbox"
              checked={notifications}
              onChange={() =>
                setNotifications(!notifications)
              }
            />
          </div>

          <div className="setting-item">
            <span>💱 Currency</span>

            <select
              value={currency}
              onChange={(e) =>
                setCurrency(e.target.value)
              }
            >
              <option>INR</option>
              <option>USD</option>
              <option>EUR</option>
            </select>
          </div>

          <button className="save-btn">
            Save Settings
          </button>

        </div>
      </div>
    </>
  );
}

export default Settings;