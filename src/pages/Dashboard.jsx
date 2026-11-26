import React from "react";

import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import TripCard from "../components/TripCard";

import {
  Plus,
  Sparkles,
  ArrowRight
} from "lucide-react";

function Dashboard() {

  // Navigation function
  const navigate = useNavigate();

  return (

    <div className="main-container">

      {/* Sidebar */}

      <Sidebar />

      <div className="dashboard">

        {/* Navbar */}

        <Navbar />

        {/* Welcome Section */}

        <section className="welcome">

          <div>

            <p className="welcome-small">
              YOUR NEXT ADVENTURE STARTS HERE
            </p>

            <h1>
              Explore the world,
              <br />
              one trip at a time!
            </h1>

            <p>
              Plan unforgettable journeys with your friends.
            </p>

          </div>

          {/* Create Trip Button */}

          <button
            className="create-btn"
            onClick={() => navigate("/create-trip")}
          >

            <Plus size={18} />

            Create New Trip

          </button>

        </section>

        {/* AI Concierge Section */}

        <section className="ai-section">

          <div>

            <h2>
              <Sparkles size={22} />
              Meet your AI Travel Concierge
            </h2>

            <p>
              Let AI create your perfect travel itinerary
              based on your budget and interests.
            </p>

          </div>

          <button className="ai-btn">

            Plan with AI

            <ArrowRight size={18} />

          </button>

        </section>

        {/* Upcoming Trips */}

        <section className="section">

          <div className="section-heading">

            <h2>Upcoming Trips</h2>

            <button className="view-btn">
              View All
            </button>

          </div>

          <div className="trip-list">

            <TripCard
              image="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600"
              destination="Bali, Indonesia"
              date="12 Dec - 18 Dec 2026"
              members="4"
            />

            <TripCard
              image="https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=600"
              destination="New York, USA"
              date="20 Jan - 25 Jan 2027"
              members="3"
            />

            <TripCard
              image="https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=600"
              destination="Italy"
              date="15 Feb - 22 Feb 2027"
              members="5"
            />

          </div>

        </section>

        {/* Popular Destinations */}

        <section className="section">

          <div className="section-heading">

            <h2>Popular Destinations</h2>

          </div>

          <div className="destination-list">

            <div className="destination-card">

              <img
                src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=600"
                alt="Switzerland"
              />

              <h3>Switzerland</h3>

            </div>

            <div className="destination-card">

              <img
                src="https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600"
                alt="Bali"
              />

              <h3>Bali</h3>

            </div>

            <div className="destination-card">

              <img
                src="https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=600"
                alt="Japan"
              />

              <h3>Japan</h3>

            </div>

          </div>

        </section>

      </div>

    </div>

  );

}

export default Dashboard;