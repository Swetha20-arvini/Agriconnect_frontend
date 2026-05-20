import React, { useEffect, useState } from 'react';
import Illustration from "../assets/image.png";

const Home = () => {
  const [showWelcome, setShowWelcome] = useState(false);
  const [username, setUsername] = useState("");

  useEffect(() => {
    const storedUsername = localStorage.getItem("username");
    if (storedUsername) setUsername(storedUsername);

    if (localStorage.getItem("justLoggedIn") === "true") {
      setShowWelcome(true);
      localStorage.removeItem("justLoggedIn"); // Show only once
    }
  }, []);

  const features = [
    { icon: "⚡", title: "Real-Time Matching", description: "Instantly connect farmers with local, available contractors." },
    { icon: "⭐", title: "Transparent Reviews", description: "View contractor ratings and verified feedback before hiring." },
    { icon: "🔒", title: "Secure Contract & Pay", description: "Manage service agreements and secure payments directly within the platform." },
  ];

  const services = [
    { icon: "🌾", title: "Crop Management Portal", description: "Unified interface for Farmer Crop Declaration and Contractor Crop Purchase." },
    { icon: "💬", title: "Secure Communication Hub", description: "End-to-end encrypted chat system for farmers and contractors." },
    { icon: "📄", title: "Document & Media Center", description: "Centralized upload and access point for contracts and receipts." },
    { icon: "📊", title: "Live Market Dashboard", description: "Real-time commodity prices and regional market insights." },
    { icon: "💰", title: "Payment & Transaction Tracker", description: "Transparent payment history and dues linked to crop records." },
  ];
  const reviews = [
    {
      name: "Ravi Kumar",
      role: "Farmer - Andhra Pradesh",
      text: "Before AgriConnect, I struggled to find good contractors during harvest. Now, I can contact them directly and track work easily. It has made my farming much smoother!",
      rating: 5,
      avatar: "👨‍🌾",
    },
    {
      name: "Suresh Reddy",
      role: "Contractor - Telangana",
      text: "I started using AgriConnect to find clients, and it’s been a game-changer. Farmers trust the platform, and payments are clear and quick.",
      rating: 5,
      avatar: "🧑‍🔧",
    },
    {
      name: "Anita Sharma",
      role: "Farmer - Karnataka",
      text: "The live price dashboard and chat option make communication simple. I love how professional everything feels!",
      rating: 4,
      avatar: "👩‍🌾",
    },
  ];

  return (
    <div className="bg-gray-50 min-h-screen font-sans">

      {/* --- Welcome Message: Only after login --- */}
      {showWelcome && username && (
        <div className="w-full py-9 flex items-center justify-center">
          <span className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-green-600 text-center leading-tight 
                         max-w-4xl shadow-md p-6 rounded-3xl">
            Welcome Back, {username}! 👋
          </span>
        </div>
      )}

      {/* --- Hero, Features & Services always render --- */}
      <main className="max-w-6xl mx-auto p-4 md:p-8">

        {/* Hero Section */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 lg:p-16 flex flex-col lg:flex-row items-center justify-between min-h-[400px] border border-gray-100">
          <div className="lg:w-7/12 mb-10 lg:mb-0">
            <h2 className="text-3xl lg:text-5xl font-extrabold text-gray-900 leading-tight">
              Bridging <span className="text-green-600">Farmers</span> and <span className="text-blue-600">Contractors</span>
            </h2>
            <p className="mt-6 text-lg text-gray-600 max-w-md">
              <strong>AgriConnect</strong> is the digital hub for essential agricultural services.
            </p>
            <div className="mt-10 flex space-x-4">
              <button className="px-8 py-3 bg-green-600 text-white font-semibold rounded-full shadow-lg hover:bg-green-700 transition-colors duration-300">
                Get Started
              </button>
              <a href="#features" className="px-8 py-3 border-2 border-green-600 text-green-700 font-semibold rounded-full hover:bg-green-50 transition-colors duration-300">
                Discover Features
              </a>
            </div>
          </div>
          <div className="lg:w-5/12 w-full flex justify-center lg:justify-end">
            <img 
              src={Illustration} 
              alt="Digital Agri Network" 
              className="w-full h-auto max-w-xl object-contain rounded-2xl shadow-lg border-4 border-white" 
            />
          </div>
        </div>

        {/* Features Section */}
        <section id="features" className="py-24 px-4 md:px-8">
          <h2 className="text-4xl font-extrabold text-center text-gray-900 mb-4">Powerful Tools for Modern Agriculture</h2>
          <p className="text-xl text-center text-gray-600 mb-16 max-w-3xl mx-auto">
            We give both farmers and contractors the digital advantage to operate efficiently.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((f, i) => (
              <div key={i} className="bg-white p-10 rounded-2xl shadow-xl flex flex-col items-center text-center hover:shadow-2xl transition-all duration-300 border border-gray-100">
                <div className="text-5xl mb-4 p-4 bg-green-100 text-green-700 rounded-full">{f.icon}</div>
                <h3 className="text-2xl font-bold mb-3 text-gray-800">{f.title}</h3>
                <p className="text-gray-600">{f.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-24 px-4 md:px-8 bg-green-50 rounded-3xl">
          <h2 className="text-4xl font-extrabold text-center text-gray-900 mb-4">Our Comprehensive Agricultural Services</h2>
          <p className="text-xl text-center text-gray-600 mb-16 max-w-3xl mx-auto">
            Explore a wide range of professional agricultural services available on AgriConnect.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((s, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl shadow-xl flex flex-col items-start text-left hover:shadow-2xl transition-all duration-300">
                <div className="text-4xl mb-4 p-3 bg-green-200 text-green-800 rounded-lg">{s.icon}</div>
                <h3 className="text-xl font-bold mb-2 text-gray-800">{s.title}</h3>
                <p className="text-gray-600 text-sm">{s.description}</p>
              </div>
            ))}
          </div>
        </section>
  

  {/* Live Dashboard Section */}
<section id="dashboard" className="py-20 px-6 bg-white border-t border-gray-200">
  <h2 className="text-4xl font-extrabold text-center text-gray-900 mb-6">
    AgriConnect Live Dashboard
  </h2>
  <p className="text-lg text-center text-gray-600 mb-10 max-w-3xl mx-auto">
    Real-time insights from farmers and contractors using AgriConnect across regions.
  </p>

  {/* Dashboard Grid */}
  <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">

    {/* Active Users */}
    <div className="bg-green-50 p-8 rounded-2xl shadow-lg border border-green-100 hover:shadow-xl transition-all duration-300">
      <h3 className="text-xl font-bold text-green-700 mb-3">Active Users 👥</h3>
      <p className="text-5xl font-extrabold text-green-600">1,248</p>
      <p className="text-gray-600 mt-2 text-sm">Farmers and contractors active today</p>
    </div>

    {/* Completed Deals */}
    <div className="bg-blue-50 p-8 rounded-2xl shadow-lg border border-blue-100 hover:shadow-xl transition-all duration-300">
      <h3 className="text-xl font-bold text-blue-700 mb-3">Completed Deals ✅</h3>
      <p className="text-5xl font-extrabold text-blue-600">876</p>
      <p className="text-gray-600 mt-2 text-sm">Successful service agreements</p>
    </div>

    {/* Ongoing Projects */}
    <div className="bg-yellow-50 p-8 rounded-2xl shadow-lg border border-yellow-100 hover:shadow-xl transition-all duration-300">
      <h3 className="text-xl font-bold text-yellow-700 mb-3">Ongoing Projects 🌾</h3>
      <p className="text-5xl font-extrabold text-yellow-600">324</p>
      <p className="text-gray-600 mt-2 text-sm">Currently active between farmers and contractors</p>
    </div>
  </div>

 
</section>

       <section id="reviews" className="py-24 px-4 md:px-8">
  <h2 className="text-4xl font-extrabold text-center text-gray-900 mb-6">
    What People Say About AgriConnect
  </h2>
  <p className="text-lg text-center text-gray-600 mb-16 max-w-3xl mx-auto">
    Hear from farmers and contractors who have grown their work and trust using our platform.
  </p>

  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
    {[
      {
        name: "Ravi Kumar",
        role: "Farmer - Andhra Pradesh",
        avatar: "👨‍🌾",
        text: "I used to struggle finding reliable contractors. AgriConnect made it easy — I found trusted people and finished my harvest on time!",
        rating: 5,
      },
      {
        name: "Suresh Reddy",
        role: "Contractor - Telangana",
        avatar: "🧑‍🔧",
        text: "Great experience! I get regular projects and timely payments. The communication system is smooth and clear.",
        rating: 5,
      },
      {
        name: "Anita Sharma",
        role: "Farmer - Karnataka",
        avatar: "👩‍🌾",
        text: "The platform feels safe and transparent. I can talk directly with contractors and check prices easily.",
        rating: 4,
      },
    ].map((r, i) => (
      <div
        key={i}
        className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition duration-300 border border-gray-100"
      >
        <div className="flex items-center gap-4 mb-4">
          <div className="text-4xl bg-green-100 rounded-full p-3">{r.avatar}</div>
          <div>
            <h3 className="text-lg font-semibold text-gray-800">{r.name}</h3>
            <p className="text-sm text-green-700">{r.role}</p>
          </div>
        </div>
        <p className="text-gray-700 italic mb-4 leading-relaxed">“{r.text}”</p>
        <div className="flex text-yellow-400 text-lg">
          {"⭐".repeat(r.rating)}
          {"☆".repeat(5 - r.rating)}
        </div>
      </div>
    ))}
  </div>
</section>


      </main>

    </div>
  );
};

export default Home;