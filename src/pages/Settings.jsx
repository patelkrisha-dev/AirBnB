
import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import {
  UserRound,
  Bell,
  Plane,
  Save
} from "lucide-react";

function Settings() {

  // Get saved settings from localStorage
  const savedSettings = JSON.parse(
    localStorage.getItem("userSettings") || "{}"
  );

  // Profile details
  const [name, setName] = useState(savedSettings.name || "Krisha Patel");
  const [email, setEmail] = useState(savedSettings.email || "");
  const [phone, setPhone] = useState(savedSettings.phone || "");

  // Travel preferences
  const [travelStyle, setTravelStyle] = useState(
    savedSettings.travelStyle || "Adventure"
  );

  const [budget, setBudget] = useState(
    savedSettings.budget || "Moderate"
  );

  // Notification settings
  const [emailNotifications, setEmailNotifications] = useState(
    savedSettings.emailNotifications ?? true
  );

  const [tripNotifications, setTripNotifications] = useState(
    savedSettings.tripNotifications ?? true
  );

  // Save all settings
  function handleSave(event) {
    event.preventDefault();

    const settings = {
      name: name,
      email: email,
      phone: phone,
      travelStyle: travelStyle,
      budget: budget,
      emailNotifications: emailNotifications,
      tripNotifications: tripNotifications
    };

    localStorage.setItem(
      "userSettings",
      JSON.stringify(settings)
    );

    alert("Settings saved successfully!");
  }

  return (
    <div className="main-container">

      <Sidebar />

      <div className="dashboard">

        <Navbar />

        <div className="settings-page">

          <div className="settings-heading">
            <h1>Settings</h1>
            <p>Manage your profile and travel preferences.</p>
          </div>

          <form onSubmit={handleSave}>

            {/* Personal Information */}
            <div className="settings-card">

              <div className="settings-card-heading">
                <UserRound size={22} />
                <div>
                  <h2>Personal Information</h2>
                  <p>Update your personal details.</p>
                </div>
              </div>

              <div className="settings-form-grid">

                <div className="settings-field">
                  <label>Full Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    required
                  />
                </div>

                <div className="settings-field">
                  <label>Email Address</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                  />
                </div>

                <div className="settings-field">
                  <label>Phone Number</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Enter your phone number"
                  />
                </div>

              </div>
            </div>

            {/* Travel Preferences */}
            <div className="settings-card">

              <div className="settings-card-heading">
                <Plane size={22} />
                <div>
                  <h2>Travel Preferences</h2>
                  <p>Choose your preferred travel style.</p>
                </div>
              </div>

              <div className="settings-form-grid">

                <div className="settings-field">
                  <label>Travel Style</label>

                  <select
                    value={travelStyle}
                    onChange={(e) => setTravelStyle(e.target.value)}
                  >
                    <option value="Adventure">Adventure</option>
                    <option value="Relaxation">Relaxation</option>
                    <option value="Luxury">Luxury</option>
                    <option value="Cultural">Cultural</option>
                    <option value="Family">Family</option>
                  </select>
                </div>

                <div className="settings-field">
                  <label>Preferred Budget</label>

                  <select
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                  >
                    <option value="Budget">Budget</option>
                    <option value="Moderate">Moderate</option>
                    <option value="Luxury">Luxury</option>
                  </select>
                </div>

              </div>
            </div>

            {/* Notifications */}
            <div className="settings-card">

              <div className="settings-card-heading">
                <Bell size={22} />
                <div>
                  <h2>Notifications</h2>
                  <p>Manage the notifications you receive.</p>
                </div>
              </div>

              <div className="settings-toggle-row">
                <div>
                  <h3>Email Notifications</h3>
                  <p>Receive updates through email.</p>
                </div>

                <input
                  type="checkbox"
                  checked={emailNotifications}
                  onChange={(e) =>
                    setEmailNotifications(e.target.checked)
                  }
                />
              </div>

              <div className="settings-toggle-row">
                <div>
                  <h3>Trip Notifications</h3>
                  <p>Receive updates about your trips.</p>
                </div>

                <input
                  type="checkbox"
                  checked={tripNotifications}
                  onChange={(e) =>
                    setTripNotifications(e.target.checked)
                  }
                />
              </div>

            </div>

            {/* Save Button */}
            <button type="submit" className="settings-save-btn">
              <Save size={18} />
              Save Changes
            </button>

          </form>

        </div>

      </div>

    </div>
  );
}

export default Settings;
