
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import CreateTrip from "./pages/CreateTrip";
import MyTrips from "./pages/MyTrips";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Explore from "./pages/Explore";
import Budget from "./pages/Budget";
import Groups from "./pages/Groups";
import Messages from "./pages/Messages";
import Settings from "./pages/Settings";
import AIPlanner from "./pages/AIPlanner";

import "./App.css";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/" element={<Dashboard />} />
        <Route path="/create-trip" element={<CreateTrip />} />
        <Route path="/my-trips" element={<MyTrips />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/budget" element={<Budget />} />
        <Route path="/groups" element={<Groups />} />
        <Route path="/messages" element={<Messages />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/ai-planner" element={<AIPlanner />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;
