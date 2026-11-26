
import React from "react";

import {
  LayoutDashboard,
  Map,
  Compass,
  Wallet,
  Users,
  MessageCircle,
  Settings,
  Sparkles
} from "lucide-react";

import { useNavigate, useLocation } from "react-router-dom";

function Sidebar() {

  const navigate = useNavigate();
  const location = useLocation();

  return (

    <div className="sidebar">

      <h2 className="logo">✈ AirBnB</h2>

      <p className="menu-title">MENU</p>

      {/* Dashboard */}
      <div
        className={`menu-item ${location.pathname === "/" ? "active" : ""}`}
        onClick={() => navigate("/")}
      >
        <LayoutDashboard size={20} />
        <span>Dashboard</span>
      </div>

      {/* My Trips */}
      <div
        className={`menu-item ${location.pathname === "/my-trips" ? "active" : ""}`}
        onClick={() => navigate("/my-trips")}
      >
        <Map size={20} />
        <span>My Trips</span>
      </div>

      {/* Explore */}
      <div
        className={`menu-item ${location.pathname === "/explore" ? "active" : ""}`}
        onClick={() => navigate("/explore")}
      >
        <Compass size={20} />
        <span>Explore</span>
      </div>

      {/* AI Travel Planner */}
      <div
        className={`menu-item ${location.pathname === "/ai-planner" ? "active" : ""}`}
        onClick={() => navigate("/ai-planner")}
      >
        <Sparkles size={20} />
        <span>AI Travel Planner</span>
      </div>

      {/* Budget */}
      <div
        className={`menu-item ${location.pathname === "/budget" ? "active" : ""}`}
        onClick={() => navigate("/budget")}
      >
        <Wallet size={20} />
        <span>Budget</span>
      </div>

      {/* Groups */}
      <div
        className={`menu-item ${location.pathname === "/groups" ? "active" : ""}`}
        onClick={() => navigate("/groups")}
      >
        <Users size={20} />
        <span>Groups</span>
      </div>

      {/* Messages */}
      <div
        className={`menu-item ${location.pathname === "/messages" ? "active" : ""}`}
        onClick={() => navigate("/messages")}
      >
        <MessageCircle size={20} />
        <span>Messages</span>
      </div>

      {/* Settings */}
      <div
        className={`menu-item ${location.pathname === "/settings" ? "active" : ""}`}
        onClick={() => navigate("/settings")}
      >
        <Settings size={20} />
        <span>Settings</span>
      </div>

      {/* Bottom Section */}
      <div className="sidebar-bottom">

        <h4>Plan your next adventure!</h4>

        <p>Discover new places and create memories.</p>

      </div>

    </div>
  );
}

export default Sidebar;
