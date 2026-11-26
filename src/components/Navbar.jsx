
import React, { useState } from "react";
import {
  Search,
  Bell,
  User,
  Settings,
  Map,
  LogOut,
  ChevronDown
} from "lucide-react";

import { useNavigate } from "react-router-dom";

function Navbar() {

  const navigate = useNavigate();

  // Show or hide profile menu
  const [showProfile, setShowProfile] = useState(false);

  // Temporary user details
  const userName = "Krisha";
  const userRole = "Traveler";

  // Logout function (backend authentication will come later)
  function handleLogout() {
    setShowProfile(false);
    navigate("/login");
  }

  return (
    <div className="navbar">

      {/* Search section */}
      <div className="search-box">
        <Search size={20} />
        <input
          type="text"
          placeholder="Search trips, destinations..."
        />
      </div>

      {/* Right section */}
      <div className="navbar-right">

        {/* Notification */}
        <button
          className="notification"
          onClick={() => alert("Notifications coming soon!")}
        >
          <Bell size={21} />
        </button>

        {/* Profile section */}
        <div className="profile-container">

          <button
            className="profile"
            onClick={() => setShowProfile(!showProfile)}
          >
            <div className="profile-avatar">
              {userName.charAt(0).toUpperCase()}
            </div>

            <div className="profile-info">
              <h4>{userName}</h4>
              <p>{userRole}</p>
            </div>

            <ChevronDown size={17} />
          </button>

          {/* Profile dropdown */}
          {showProfile && (
            <div className="profile-dropdown">

              <div className="dropdown-user">
                <div className="profile-avatar">
                  {userName.charAt(0).toUpperCase()}
                </div>

                <div>
                  <h4>{userName}</h4>
                  <p>{userRole}</p>
                </div>
              </div>

              <hr />

              <button
                onClick={() => {
                  setShowProfile(false);
                  alert("My Profile page coming soon!");
                }}
              >
                <User size={18} />
                My Profile
              </button>

              <button
                onClick={() => {
                  setShowProfile(false);
                  navigate("/my-trips");
                }}
              >
                <Map size={18} />
                My Trips
              </button>

              <button
                onClick={() => {
                  setShowProfile(false);
                  alert("Settings page coming soon!");
                }}
              >
                <Settings size={18} />
                Settings
              </button>

              <hr />

              <button
                className="logout-option"
                onClick={handleLogout}
              >
                <LogOut size={18} />
                Logout
              </button>

            </div>
          )}

        </div>

      </div>
    </div>
  );
}

export default Navbar;
