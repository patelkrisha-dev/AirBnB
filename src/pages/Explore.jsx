
import React, { useState } from "react";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import {
  MapPin,
  Search,
  Star
} from "lucide-react";

function Explore() {

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  // Destination details
  const destinations = [
    {
      id: 1,
      name: "Bali",
      country: "Indonesia",
      category: "Beach",
      rating: "4.9",
      image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600"
    },
    {
      id: 2,
      name: "Manali",
      country: "India",
      category: "Mountain",
      rating: "4.8",
      image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=600"
    },
    {
      id: 3,
      name: "Paris",
      country: "France",
      category: "City",
      rating: "4.9",
      image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600"
    },
    {
      id: 4,
      name: "Maldives",
      country: "Maldives",
      category: "Beach",
      rating: "5.0",
      image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=600"
    },
    {
      id: 5,
      name: "Swiss Alps",
      country: "Switzerland",
      category: "Mountain",
      rating: "4.9",
      image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=600"
    },
    {
      id: 6,
      name: "Dubai",
      country: "UAE",
      category: "City",
      rating: "4.8",
      image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600"
    }
  ];

  // Search and category filter
  const filteredDestinations = destinations.filter((place) => {

    const matchesSearch =
      place.name.toLowerCase().includes(search.toLowerCase()) ||
      place.country.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || place.category === category;

    return matchesSearch && matchesCategory;

  });

  return (

    <div className="main-container">

      <Sidebar />

      <div className="explore-page">

        <Navbar />

        {/* Heading */}
        <div className="explore-heading">

          <h1>Explore Destinations 🌍</h1>

          <p>Discover amazing places for your next adventure.</p>

        </div>

        {/* Search */}
        <div className="explore-search">

          <Search size={20} />

          <input
            type="text"
            placeholder="Search destination or country..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

        </div>

        {/* Categories */}
        <div className="category-buttons">

          {["All", "Beach", "Mountain", "City"].map((item) => (

            <button
              key={item}
              className={category === item ? "selected-category" : ""}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>

          ))}

        </div>

        {/* Destination Cards */}
        <div className="explore-grid">

          {filteredDestinations.length > 0 ? (

            filteredDestinations.map((place) => (

              <div className="explore-card" key={place.id}>

                <img
                  src={place.image}
                  alt={place.name}
                />

                <div className="explore-card-content">

                  <div className="explore-card-title">

                    <h3>{place.name}</h3>

                    <span>
                      <Star
                        size={15}
                        fill="#ffb400"
                        color="#ffb400"
                      />
                      {place.rating}
                    </span>

                  </div>

                  <p>
                    <MapPin size={15} />
                    {place.country}
                  </p>

                  <span className="destination-category">
                    {place.category}
                  </span>

                </div>

              </div>

            ))

          ) : (

            <p className="no-destinations">
              No destinations found. Try another search.
            </p>

          )}

        </div>

      </div>

    </div>

  );
}

export default Explore;
