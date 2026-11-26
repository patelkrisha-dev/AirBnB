
import React, { useState, useEffect } from "react";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import {
  Users,
  MapPin,
  Calendar,
  Plus,
  Trash2,
  User
} from "lucide-react";

function Groups() {

  // Store group details
  const [groups, setGroups] = useState(() => {
    return JSON.parse(localStorage.getItem("groups") || "[]");
  });

  // Show or hide create group form
  const [showForm, setShowForm] = useState(false);

  // Form details
  const [groupName, setGroupName] = useState("");
  const [destination, setDestination] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [members, setMembers] = useState("");

  // Save groups in localStorage
  useEffect(() => {
    localStorage.setItem("groups", JSON.stringify(groups));
  }, [groups]);

  // Create a new group
  function createGroup(event) {

    event.preventDefault();

    const memberList = members
      .split(",")
      .map((name) => name.trim())
      .filter((name) => name !== "");

    const newGroup = {
      id: Date.now(),
      groupName: groupName,
      destination: destination,
      travelDate: travelDate,
      members: memberList,
      createdAt: new Date().toLocaleDateString("en-IN")
    };

    setGroups([...groups, newGroup]);

    // Clear form
    setGroupName("");
    setDestination("");
    setTravelDate("");
    setMembers("");

    setShowForm(false);
  }

  // Delete a group
  function deleteGroup(id) {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this group?"
    );

    if (confirmDelete) {
      const updatedGroups = groups.filter((group) => {
        return group.id !== id;
      });

      setGroups(updatedGroups);
    }
  }

  return (

    <div className="main-container">

      <Sidebar />

      <div className="groups-page">

        <Navbar />

        {/* Page Heading */}
        <div className="groups-heading">

          <div>
            <h1>Group Trips 👥</h1>
            <p>Plan amazing trips together with your friends.</p>
          </div>

          <button
            className="create-group-btn"
            onClick={() => setShowForm(!showForm)}
          >
            <Plus size={18} />
            Create Group
          </button>

        </div>

        {/* Create Group Form */}
        {showForm && (

          <div className="group-form-section">

            <h3>Create New Group</h3>

            <form onSubmit={createGroup}>

              <label>Group Name</label>

              <input
                type="text"
                placeholder="Example: Goa Trip with Friends"
                value={groupName}
                onChange={(e) => setGroupName(e.target.value)}
                required
              />

              <label>Destination</label>

              <input
                type="text"
                placeholder="Enter destination"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                required
              />

              <label>Travel Date</label>

              <input
                type="date"
                value={travelDate}
                onChange={(e) => setTravelDate(e.target.value)}
                min={new Date().toISOString().split("T")[0]}
                required
              />

              <label>Group Members</label>

              <input
                type="text"
                placeholder="Enter names separated by commas"
                value={members}
                onChange={(e) => setMembers(e.target.value)}
                required
              />

              <p className="member-hint">
                Example: Rahul, Priya, Amit
              </p>

              <div className="group-form-buttons">

                <button type="submit">
                  Create Group
                </button>

                <button
                  type="button"
                  className="cancel-group-btn"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>

              </div>

            </form>

          </div>

        )}

        {/* Group List Heading */}
        <div className="group-list-heading">

          <h2>Your Groups</h2>

          <span>{groups.length} Groups</span>

        </div>

        {/* Group Cards */}
        {groups.length > 0 ? (

          <div className="groups-grid">

            {groups.map((group) => (

              <div className="group-card" key={group.id}>

                <div className="group-card-top">

                  <div className="group-icon">
                    <Users size={25} />
                  </div>

                  <button
                    className="delete-group-btn"
                    onClick={() => deleteGroup(group.id)}
                  >
                    <Trash2 size={18} />
                  </button>

                </div>

                <h3>{group.groupName}</h3>

                <p className="group-destination">
                  <MapPin size={16} />
                  {group.destination}
                </p>

                <p className="group-date">
                  <Calendar size={16} />
                  {new Date(group.travelDate + "T00:00:00").toLocaleDateString("en-IN")}
                </p>

                <div className="group-members-heading">

                  <h4>
                    <Users size={16} />
                    Members ({group.members.length})
                  </h4>

                </div>

                <div className="group-member-list">

                  {group.members.map((member, index) => (

                    <div className="group-member" key={index}>

                      <div className="member-avatar">
                        {member.charAt(0).toUpperCase()}
                      </div>

                      <span>{member}</span>

                    </div>

                  ))}

                </div>

                <div className="group-created">
                  Created on {group.createdAt}
                </div>

              </div>

            ))}

          </div>

        ) : (

          <div className="empty-groups">

            <Users size={50} />

            <h3>No Groups Created Yet</h3>

            <p>Create your first group and plan a trip with friends.</p>

            <button
              onClick={() => setShowForm(true)}
            >
              <Plus size={18} />
              Create Your First Group
            </button>

          </div>

        )}

      </div>

    </div>
  );
}

export default Groups;
