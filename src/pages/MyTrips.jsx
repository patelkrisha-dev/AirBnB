import React, { useState } from "react";

import { useNavigate } from "react-router-dom";

import Sidebar from "../components/Sidebar";

import {
  MapPin,
  Calendar,
  Users,
  Wallet,
  Eye,
  Pencil,
  Trash2,
  ArrowLeft,
  X,
  Plane
} from "lucide-react";

function MyTrips() {

  const navigate = useNavigate();

  // Get saved trips from localStorage
  const [trips, setTrips] = useState(() => {
    return JSON.parse(localStorage.getItem("myTrips") || "[]");
  });

  // Store selected trip for details
  const [selectedTrip, setSelectedTrip] = useState(null);

  // Store trip being edited
  const [editTrip, setEditTrip] = useState(null);

  // Delete trip function
  function deleteTrip(id) {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this trip?"
    );

    if (confirmDelete) {

      const updatedTrips = trips.filter(
        (trip) => trip.id !== id
      );

      setTrips(updatedTrips);

      localStorage.setItem(
        "myTrips",
        JSON.stringify(updatedTrips)
      );

      setSelectedTrip(null);
      setEditTrip(null);

    }

  }

  // Open edit form
  function openEdit(trip) {

    setEditTrip({ ...trip });

    setSelectedTrip(null);

  }

  // Update input values
  function handleEditChange(event) {

    const { name, value } = event.target;

    setEditTrip({
      ...editTrip,
      [name]: value
    });

  }

  // Save edited trip
  function saveEdit(event) {

    event.preventDefault();

    if (editTrip.endDate < editTrip.startDate) {
      alert("End date must be after start date!");
      return;
    }

    const updatedTrips = trips.map((trip) => {

      if (trip.id === editTrip.id) {

        return {
          ...editTrip,
          travelers: Number(editTrip.travelers),
          budget: Number(editTrip.budget)
        };

      }

      return trip;

    });

    setTrips(updatedTrips);

    localStorage.setItem(
      "myTrips",
      JSON.stringify(updatedTrips)
    );

    setEditTrip(null);

    alert("Trip updated successfully!");

  }

  // Format date
  function formatDate(date) {

    if (!date) return "";

    return new Date(date + "T00:00:00").toLocaleDateString(
      "en-IN",
      {
        day: "numeric",
        month: "short",
        year: "numeric"
      }
    );

  }

  return (

    <div className="main-container">

      <Sidebar />

      <div className="my-trips-page">

        {/* Header */}

        <button
          className="back-btn"
          onClick={() => navigate("/")}
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </button>

        <div className="my-trips-heading">

          <div>

            <p>YOUR TRAVEL COLLECTION</p>

            <h1>My Trips ✈️</h1>

            <span>
              All your adventures in one place.
            </span>

          </div>

          <button
            className="create-btn"
            onClick={() => navigate("/create-trip")}
          >
            <Plane size={18} />
            Create New Trip
          </button>

        </div>

        {/* Trip Count */}

        <div className="trip-count">

          <h3>{trips.length} Trips</h3>

          <p>Your saved travel plans</p>

        </div>

        {/* Empty Message */}

        {trips.length === 0 ? (

          <div className="empty-trips">

            <Plane size={55} />

            <h2>No trips yet!</h2>

            <p>
              Start planning your next adventure.
            </p>

            <button
              className="create-btn"
              onClick={() => navigate("/create-trip")}
            >
              Create Your First Trip
            </button>

          </div>

        ) : (

          <div className="my-trip-list">

            {trips.map((trip) => (

              <div className="my-trip-card" key={trip.id}>

                <div className="my-trip-image">

                  <img
                    src={
                      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=700"
                    }
                    alt={trip.destination}
                  />

                </div>

                <div className="my-trip-content">

                  <h2>{trip.tripName}</h2>

                  <p className="trip-destination">
                    <MapPin size={16} />
                    {trip.destination}
                  </p>

                  <div className="my-trip-info">

                    <p>
                      <Calendar size={16} />
                      {formatDate(trip.startDate)}
                      {" - "}
                      {formatDate(trip.endDate)}
                    </p>

                    <p>
                      <Users size={16} />
                      {trip.travelers} Travelers
                    </p>

                    <p>
                      <Wallet size={16} />
                      ₹{Number(trip.budget).toLocaleString("en-IN")}
                    </p>

                  </div>

                  <span className="travel-style">
                    {trip.travelStyle}
                  </span>

                  {/* Action Buttons */}

                  <div className="trip-actions">

                    <button
                      className="view-trip-btn"
                      onClick={() => setSelectedTrip(trip)}
                    >
                      <Eye size={16} />
                      View Details
                    </button>

                    <button
                      className="edit-trip-btn"
                      onClick={() => openEdit(trip)}
                    >
                      <Pencil size={16} />
                      Edit
                    </button>

                    <button
                      className="delete-trip-btn"
                      onClick={() => deleteTrip(trip.id)}
                    >
                      <Trash2 size={16} />
                      Delete
                    </button>

                  </div>

                </div>

              </div>

            ))}

          </div>

        )}

        {/* Trip Details Popup */}

        {selectedTrip && (

          <div className="trip-modal">

            <div className="trip-modal-content">

              <button
                className="close-modal"
                onClick={() => setSelectedTrip(null)}
              >
                <X size={22} />
              </button>

              <h2>{selectedTrip.tripName}</h2>

              <p>
                <MapPin size={17} />
                {selectedTrip.destination}
              </p>

              <p>
                <Calendar size={17} />
                {formatDate(selectedTrip.startDate)}
                {" - "}
                {formatDate(selectedTrip.endDate)}
              </p>

              <p>
                <Users size={17} />
                {selectedTrip.travelers} Travelers
              </p>

              <p>
                <Wallet size={17} />
                Budget: ₹{Number(selectedTrip.budget).toLocaleString("en-IN")}
              </p>

              <p>
                Travel Style: {selectedTrip.travelStyle}
              </p>

              <h3>Additional Notes</h3>

              <p>
                {selectedTrip.notes || "No additional notes."}
              </p>

              <button
                className="edit-trip-btn"
                onClick={() => openEdit(selectedTrip)}
              >
                <Pencil size={16} />
                Edit Trip
              </button>

            </div>

          </div>

        )}

        {/* Edit Trip Popup */}

        {editTrip && (

          <div className="trip-modal">

            <form
              className="trip-modal-content edit-form"
              onSubmit={saveEdit}
            >

              <button
                type="button"
                className="close-modal"
                onClick={() => setEditTrip(null)}
              >
                <X size={22} />
              </button>

              <h2>Edit Trip</h2>

              <div className="form-group">

                <label>Trip Name</label>

                <input
                  type="text"
                  name="tripName"
                  value={editTrip.tripName}
                  onChange={handleEditChange}
                  required
                />

              </div>

              <div className="form-group">

                <label>Destination</label>

                <input
                  type="text"
                  name="destination"
                  value={editTrip.destination}
                  onChange={handleEditChange}
                  required
                />

              </div>

              <div className="form-group">

                <label>Start Date</label>

                <input
                  type="date"
                  name="startDate"
                  value={editTrip.startDate}
                  onChange={handleEditChange}
                  required
                />

              </div>

              <div className="form-group">

                <label>End Date</label>

                <input
                  type="date"
                  name="endDate"
                  value={editTrip.endDate}
                  onChange={handleEditChange}
                  required
                />

              </div>

              <div className="form-group">

                <label>Travelers</label>

                <input
                  type="number"
                  name="travelers"
                  min="1"
                  max="50"
                  value={editTrip.travelers}
                  onChange={handleEditChange}
                  required
                />

              </div>

              <div className="form-group">

                <label>Budget (₹)</label>

                <input
                  type="number"
                  name="budget"
                  min="1"
                  value={editTrip.budget}
                  onChange={handleEditChange}
                  required
                />

              </div>

              <div className="form-group">

                <label>Travel Style</label>

                <select
                  name="travelStyle"
                  value={editTrip.travelStyle}
                  onChange={handleEditChange}
                >

                  <option value="Adventure">Adventure</option>
                  <option value="Relaxation">Relaxation</option>
                  <option value="Family">Family Vacation</option>
                  <option value="Luxury">Luxury</option>
                  <option value="Budget">Budget Travel</option>

                </select>

              </div>

              <div className="form-group">

                <label>Additional Notes</label>

                <textarea
                  name="notes"
                  value={editTrip.notes || ""}
                  onChange={handleEditChange}
                  rows="3"
                />

              </div>

              <button
                type="submit"
                className="submit-trip-btn"
              >
                Save Changes
              </button>

            </form>

          </div>

        )}

      </div>

    </div>

  );

}

export default MyTrips;