
import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import {
  Sparkles,
  MapPin,
  Calendar,
  Users,
  Wallet,
  Plane,
  Clock
} from "lucide-react";

function AIPlanner() {

  // Store user input
  const [destination, setDestination] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [travelers, setTravelers] = useState("2");
  const [budget, setBudget] = useState("");
  const [travelStyle, setTravelStyle] = useState("Adventure");

  // Store generated plan
  const [tripPlan, setTripPlan] = useState([]);

  // Generate sample travel plan
  function generatePlan(event) {
    event.preventDefault();

    if (!destination || !startDate || !endDate || !budget) {
      alert("Please fill all required details!");
      return;
    }

    const plan = [
      {
        day: "Day 1",
        title: "Arrival and City Exploration",
        activities: [
          "Arrive at your destination",
          "Check in to your hotel",
          "Explore popular local attractions",
          "Enjoy dinner at a local restaurant"
        ]
      },
      {
        day: "Day 2",
        title: "Sightseeing and Adventure",
        activities: [
          "Visit famous tourist attractions",
          "Explore local markets",
          "Enjoy an outdoor activity",
          "Experience local food"
        ]
      },
      {
        day: "Day 3",
        title: "Relaxation and Departure",
        activities: [
          "Enjoy breakfast",
          "Visit a nearby attraction",
          "Shop for souvenirs",
          "Return home"
        ]
      }
    ];

    setTripPlan(plan);
  }

  return (
    <div className="main-container">

      <Sidebar />

      <div className="dashboard">

        <Navbar />

        <div className="ai-planner-page">

          {/* Heading */}
          <div className="ai-planner-heading">
            <div>
              <h1>AI Travel Planner</h1>
              <p>Plan your perfect journey with smart travel suggestions.</p>
            </div>

            <div className="ai-heading-icon">
              <Sparkles size={30} />
            </div>
          </div>

          {/* Planner Form */}
          <div className="ai-planner-card">

            <div className="ai-card-heading">
              <Sparkles size={22} />
              <div>
                <h2>Create Your Travel Plan</h2>
                <p>Enter your travel details below.</p>
              </div>
            </div>

            <form onSubmit={generatePlan}>

              <div className="ai-form-grid">

                <div className="ai-field">
                  <label>
                    <MapPin size={16} /> Destination
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Bali, Paris, Manali"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    required
                  />
                </div>

                <div className="ai-field">
                  <label>
                    <Calendar size={16} /> Start Date
                  </label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    required
                  />
                </div>

                <div className="ai-field">
                  <label>
                    <Calendar size={16} /> End Date
                  </label>
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    required
                  />
                </div>

                <div className="ai-field">
                  <label>
                    <Users size={16} /> Travelers
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={travelers}
                    onChange={(e) => setTravelers(e.target.value)}
                    required
                  />
                </div>

                <div className="ai-field">
                  <label>
                    <Wallet size={16} /> Total Budget (₹)
                  </label>
                  <input
                    type="number"
                    placeholder="Enter your budget"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    required
                  />
                </div>

                <div className="ai-field">
                  <label>
                    <Plane size={16} /> Travel Style
                  </label>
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

              </div>

              <button type="submit" className="ai-generate-btn">
                <Sparkles size={18} />
                Generate AI Plan
              </button>

            </form>
          </div>

          {/* Generated Plan */}
          {tripPlan.length > 0 && (
            <div className="ai-result-section">

              <h2>
                <Sparkles size={22} />
                Your Travel Itinerary
              </h2>

              <p className="ai-result-subtitle">
                Suggested plan for {destination}
              </p>

              <div className="ai-trip-summary">
                <span><MapPin size={16} /> {destination}</span>
                <span><Users size={16} /> {travelers} Travelers</span>
                <span><Wallet size={16} /> ₹{budget}</span>
                <span><Plane size={16} /> {travelStyle}</span>
              </div>

              {tripPlan.map((item, index) => (
                <div className="ai-day-card" key={index}>

                  <div className="ai-day-heading">
                    <span>{item.day}</span>
                    <h3>{item.title}</h3>
                  </div>

                  {item.activities.map((activity, i) => (
                    <div className="ai-activity" key={i}>
                      <Clock size={16} />
                      <p>{activity}</p>
                    </div>
                  ))}

                </div>
              ))}

            </div>
          )}

        </div>
      </div>
    </div>
  );
}

export default AIPlanner;
