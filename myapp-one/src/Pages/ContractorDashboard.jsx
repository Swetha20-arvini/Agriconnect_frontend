import React, { useState } from "react";
const ContractorDashboard = () => {
  const [modal, setModal] = useState({ open: false, title: "", message: "" });
  const handleContact = (action) => {
    setModal({
      open: true,
      title: `${action} Feature`,
      message: `The direct ${action} feature is currently unavailable. Please contact customer support to proceed with this action.`,
    });
  };

  return (
    <div className="min-h-screen bg-[#f7f9fb] font-['Inter',sans-serif]">

      {/* Main Content */}
      <main className="max-w-5xl mx-auto p-4 sm:p-6 lg:p-8">
        {/* Contractor Profile Header */}
        <div className="bg-indigo-600 rounded-xl p-6 text-white shadow-xl flex flex-col md:flex-row items-center gap-6 mb-8">
          <div className="w-28 h-28 rounded-xl bg-white/10 p-2 flex-shrink-0 flex items-center justify-center relative shadow-inner">
            <img
              src="https://placehold.co/128x128/22c55e/ffffff?text=RK"
              alt="Ravi Kumar"
              className="w-full h-full object-cover rounded-xl border-4 border-white shadow-md"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src =
                  "https://placehold.co/128x128/15803d/ffffff?text=RK";
              }}
            />
            <div className="absolute top-0 right-0 bg-yellow-400 text-gray-900 rounded-bl-xl rounded-tr-xl px-2 py-1 text-xs font-extrabold shadow-md">
              CONTRACTOR
            </div>
          </div>

          <div className="flex-1 text-center md:text-left">
            <h2 className="text-3xl sm:text-4xl font-extrabold drop-shadow-lg tracking-tight">
              Ravi Kumar
            </h2>
            <div className="flex flex-wrap justify-center md:justify-start items-center gap-x-4 gap-y-2 mt-2">
              <div className="flex items-center gap-1">
                <span>📍</span>
                <span className="text-sm font-light">
                  Nellore, Andhra Pradesh
                </span>
              </div>
              <div className="flex items-center gap-1 bg-white/20 px-2 py-0.5 rounded-full">
                <span>⭐</span>
                <span className="ml-1 font-semibold">4.8</span>
                <span className="text-xs opacity-80">(10+ Years Experience)</span>
              </div>
            </div>
          </div>

          <div className="mt-4 md:mt-0 flex flex-wrap justify-center md:justify-end gap-3 flex-shrink-0 items-center">
            <div className="flex gap-3">
              <button
                onClick={() => handleContact("Call")}
                className="p-3 bg-white text-green-600 rounded-full shadow-lg hover:bg-gray-100 transition transform hover:scale-105"
                title="Call Ravi Kumar"
              >
                📞
              </button>
              <button
                onClick={() => handleContact("Chat")}
                className="p-3 bg-white text-indigo-600 rounded-full shadow-lg hover:bg-gray-100 transition transform hover:scale-105"
                title="Message Ravi Kumar"
              >
                💬
              </button>
            </div>

            <div className="hidden sm:block text-sm font-medium">
              <div className="text-right">
                <div className="font-extrabold text-lg">+91 98765 43210</div>
                <div className="opacity-80">ravi.contractor@example.com</div>
              </div>
            </div>
          </div>
        </div>

        {/* About and Services Section */}
        <div className="bg-white rounded-xl shadow-xl p-6 grid md:grid-cols-3 gap-6">
          {/* About Section */}
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold text-gray-800 mb-3 border-b pb-2">
              About Ravi Kumar
            </h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              Ravi Kumar is an experienced agricultural contractor providing
              complete solutions for modern farming. He ensures timely work and
              cost-effective methods for sustainable crop growth.
            </p>
            <div className="mt-4 p-4 bg-green-50 rounded-xl border border-green-200">
              <p className="font-semibold text-green-700">Why choose Ravi?</p>
              <ul className="list-disc list-inside text-gray-600 ml-2 mt-1 text-sm">
                <li>Dedicated to cost-effective, sustainable farming.</li>
                <li>Certified in advanced irrigation techniques.</li>
                <li>Specializes in large-scale crop management.</li>
              </ul>
            </div>
          </div>

          {/* Services */}
          <div className="md:col-span-1">
            <h3 className="text-2xl font-bold text-gray-800 mb-3 border-b pb-2">
              Contractor Services
            </h3>
            <ul className="space-y-3">
              <li className="flex items-center bg-gray-50 p-3 rounded-lg border-l-4 border-green-500 shadow-sm">
                <span className="mr-3 text-green-600">🌿</span>Soil Preparation
              </li>
              <li className="flex items-center bg-gray-50 p-3 rounded-lg border-l-4 border-green-500 shadow-sm">
                <span className="mr-3 text-green-600">💧</span>Irrigation Setup
              </li>
              <li className="flex items-center bg-gray-50 p-3 rounded-lg border-l-4 border-green-500 shadow-sm">
                <span className="mr-3 text-green-600">🧑‍🌾</span>Crop Maintenance
              </li>
              <li className="flex items-center bg-gray-50 p-3 rounded-lg border-l-4 border-green-500 shadow-sm">
                <span className="mr-3 text-green-600">🧪</span>Fertilizer Spraying
              </li>
              <li className="flex items-center bg-gray-50 p-3 rounded-lg border-l-4 border-green-500 shadow-sm">
                <span className="mr-3 text-green-600">🚜</span>Harvest Assistance
              </li>
            </ul>
          </div>
        </div>

        {/* Footer CTA */}
        <div className="mt-8 p-6 bg-indigo-600 rounded-xl text-white shadow-2xl flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xl font-semibold">Ready to book a service?</p>
          <button
            onClick={() => handleContact("Booking")}
            className="bg-yellow-400 text-indigo-900 font-bold px-6 py-3 rounded-xl shadow-lg hover:bg-yellow-300 transition transform hover:scale-105"
          >
            Request a Quote
          </button>
        </div>
      </main>

      {/* Modal */}
      {modal.open && (
        <div
          className="fixed inset-0 bg-gray-900 bg-opacity-75 flex items-center justify-center p-4 z-50 transition-opacity duration-300"
          onClick={() => setModal({ ...modal, open: false })}
        >
          <div
            className="bg-white p-6 rounded-xl shadow-2xl max-w-sm w-full transform transition-all duration-300 scale-100"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              {modal.title}
            </h3>
            <p className="text-gray-700 mb-4">{modal.message}</p>
            <button
              onClick={() => setModal({ ...modal, open: false })}
              className="w-full bg-green-600 text-white py-2 rounded-lg font-semibold hover:bg-green-700 transition"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ContractorDashboard;


