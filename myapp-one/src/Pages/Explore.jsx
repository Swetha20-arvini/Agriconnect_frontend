import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Explore = () => {
  const [filter, setFilter] = useState("all");
  const navigate = useNavigate();

  // --- Listings Data ---
  const listings = [
    {
      type: "farmer",
      name: "Rajesh Kumar",
      location: "Vikrampur, Telangana",
      expertise: "Vegetable & Grain Farming",
      stats: "12 crops managed, 6 years experience",
      color: "green",
      avatarUrl: "https://placehold.co/150x150/ffffff/000000?text=Rajesh",
      rating: 4.8,
      reviews: 120,
    },
    {
      type: "contractor",
      name: "Ravi Kumar",
      location: "Nellore, Andhra Pradesh",
      expertise: "Agricultural Contractor",
      stats: "10+ years experience",
      color: "blue",
      image: "https://placehold.co/800x800/22c55e/ffffff?text=Ravi+Kumar",
      phone: "+91 98765 43210",
      email: "ravi.contractor@example.com",
      services: [
        "Soil Preparation",
        "Irrigation Setup",
        "Crop Maintenance",
        "Fertilizer Spraying",
        "Harvest Assistance",
      ],
      about: "Ravi Kumar is an experienced agricultural contractor providing complete solutions for modern farming. He ensures timely work and cost-effective methods for sustainable crop growth.",
      rating: 4.8,
      profession: "Agricultural Contractor",
      experience: "10+ Years",
    },
  ];

  // --- Filtered Listings ---
  const filteredListings =
    filter === "all"
      ? listings
      : listings.filter((l) => l.type === filter);

  // --- Handle Dashboard Navigation ---
  const handleViewDashboard = (card) => {
    if (card.type === "farmer") {
      navigate("/farmer-dashboard", { state: { profile: card } });
    } else if (card.type === "contractor") {
      navigate("/contractor-dashboard", { state: { profile: card } });
    }
  };

  return (
    <div className="p-6">
      {/* Filter Buttons */}
      <div className="flex flex-wrap items-center gap-3 md:gap-4 mb-10">
        {["all", "farmer", "contractor"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-5 py-2 md:px-6 md:py-2.5 rounded-xl text-sm font-semibold transition duration-200 ${
              filter === f
                ? "bg-green-500 text-white border border-green-500 shadow"
                : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-100 shadow-sm"
            }`}
          >
            {f === "all"
              ? "All Listings"
              : f === "farmer"
              ? "Farmer Profiles"
              : "Contractor Profiles"}
          </button>
        ))}
      </div>

      {/* Listings Grid */}
      <h2 className="text-xl font-bold mb-4 text-gray-800">Current Listings</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredListings.map((card) => (
          <div
            key={card.name}
            className="bg-white p-6 rounded-xl shadow-lg border border-gray-200"
          >
            <h3 className="text-lg font-bold text-gray-800">
              {card.name}{" "}
              <span
                className={`text-xs font-normal ${
                  card.color === "green" ? "text-green-600" : "text-blue-600"
                }`}
              >
                ({card.type.charAt(0).toUpperCase() + card.type.slice(1)})
              </span>
            </h3>
            <p className="text-sm text-gray-500 mb-2">{card.location}</p>
            <p
              className={`font-medium ${
                card.color === "green" ? "text-green-600" : "text-blue-600"
              }`}
            >
              {card.expertise}
            </p>
            <p className="text-sm text-gray-700">{card.stats}</p>
            <button
              onClick={() => handleViewDashboard(card)}
              className={`mt-4 w-full py-2 font-semibold rounded-lg text-white transition ${
                card.color === "green"
                  ? "bg-green-600 hover:bg-green-700"
                  : "bg-blue-600 hover:bg-blue-700"
              }`}
            >
              View Dashboard
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Explore;