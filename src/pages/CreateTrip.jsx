import React, { useState } from "react";

import { useNavigate } from "react-router-dom";

import Sidebar from "../components/Sidebar";

import {
  ArrowLeft,
  MapPin,
  Calendar,
  Users,
  Wallet,
  Plane,
  CheckCircle
} from "lucide-react";

function CreateTrip() {

  // Navigation
  const navigate = useNavigate();

  // Form data
  const [tripName, setTripName] = useState("");
  const [destination, setDestination] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [travelers, setTravelers] = useState("1");
  const [budget, setBudget] = useState("");
  const [travelStyle, setTravelStyle] = useState("Adventure");
  const [notes, setNotes] = useState("");

  // Success message
  const [success, setSuccess] = useState("");

  // Today's date
  const today = new Date().toLocaleDateString("en-CA");

  // Form submit function
  function handleSubmit(event) {

    event.preventDefault();

    // Check date
    if (endDate < startDate) {

      alert("End date must be after start date!");

      return;

    }

    // Create new trip object
    const newTrip = {

      id: Date.now(),

      tripName: tripName,

      destination: destination,

      startDate: startDate,

      endDate: endDate,

      travelers: Number(travelers),

      budget: Number(budget),

      travelStyle: travelStyle,

      notes: notes

    };

    // Get old trips
    const oldTrips = JSON.parse(
      localStorage.getItem("myTrips") || "[]"
    );

    // Add new trip
    oldTrips.push(newTrip);

    // Save trips in local storage
    localStorage.setItem(
      "myTrips",
      JSON.stringify(oldTrips)
    );

    // Display success message
    setSuccess("Your trip has been created successfully!");

    // Show data in console
    console.log("New Trip:", newTrip);

  }

  return (

    <div className="main-container">

      {/* Sidebar */}

      <Sidebar />

      <div className="create-page">

        {/* Back Button */}

        <button
          className="back-btn"
          onClick={() => navigate("/")}
        >

          <ArrowLeft size={18} />

          Back to Dashboard

        </button>

        {/* Heading */}

        <div className="create-heading">

          <p>START YOUR JOURNEY</p>

          <h1>Create a New Trip ✈️</h1>

          <span>
            Plan your next adventure with your friends.
          </span>

        </div>

        {/* Create Trip Form */}

        <form
          className="trip-form"
          onSubmit={handleSubmit}
        >

          <h2>Trip Details</h2>

          {/* Trip Name */}

          <div className="form-group">

            <label>Trip Name</label>

            <input
              type="text"
              placeholder="Example: Summer Vacation"
              value={tripName}
              onChange={(e) => setTripName(e.target.value)}
              required
            />

          </div>

          {/* Destination */}

          <div className="form-group">

            <label>
              <MapPin size={16} />
              Destination
            </label>

            <input
              type="text"
              placeholder="Where do you want to go?"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              required
            />

          </div>

          {/* Travel Dates */}

          <div className="form-row">

            <div className="form-group">

              <label>
                <Calendar size={16} />
                Start Date
              </label>

              <input
                type="date"
                min={today}
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                required
              />

            </div>

            <div className="form-group">

              <label>
                <Calendar size={16} />
                End Date
              </label>

              <input
                type="date"
                min={startDate || today}
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                required
              />

            </div>

          </div>

          {/* Travelers and Budget */}

          <div className="form-row">

            <div className="form-group">

              <label>
                <Users size={16} />
                Number of Travelers
              </label>

              <input
                type="number"
                min="1"
                max="50"
                value={travelers}
                onChange={(e) => setTravelers(e.target.value)}
                required
              />

            </div>

            <div className="form-group">

              <label>
                <Wallet size={16} />
                Total Budget (₹)
              </label>

              <input
                type="number"
                min="1"
                placeholder="Example: 50000"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                required
              />

            </div>

          </div>

          {/* Travel Style */}

          <div className="form-group">

            <label>Travel Style</label>

            <select
              value={travelStyle}
              onChange={(e) => setTravelStyle(e.target.value)}
            >

              <option value="Adventure">
                Adventure
              </option>

              <option value="Relaxation">
                Relaxation
              </option>

              <option value="Family">
                Family Vacation
              </option>

              <option value="Luxury">
                Luxury
              </option>

              <option value="Budget">
                Budget Travel
              </option>

            </select>

          </div>

          {/* Additional Notes */}

          <div className="form-group">

            <label>Additional Notes</label>

            <textarea
              placeholder="Tell us more about your trip..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows="4"
            />

          </div>

          {/* Success Message */}

          {success && (

            <div className="success-message">

              <CheckCircle size={20} />

              {success}

            </div>

          )}

          {/* Submit Button */}

          <button
            type="submit"
            className="submit-trip-btn"
          >

            <Plane size={18} />

            Create My Trip

          </button>

        </form>

      </div>

    </div>

  );

}

export default CreateTrip;