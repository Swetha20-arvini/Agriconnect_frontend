import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./Pages/Home";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import Explore from "./Pages/Explore";
import FarmerDashboard from "./Pages/FarmerDashboard";
import ContractorDashboard from "./Pages/ContractorDashboard";
import CartView from "./Pages/CartView";
import PaymentView from "./Pages/PaymentView";
import SuccessPage from "./Pages/SuccessPage";

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/success" element={<SuccessPage />} /> {/* updated */}

            <Route path="/explore" element={<Explore />} />
            <Route path="/farmer-dashboard" element={<FarmerDashboard />} />
            <Route path="/contractor-dashboard" element={<ContractorDashboard />} />
            <Route path="/viewcart" element={<CartView />} />
            <Route path="/payment" element={<PaymentView />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  );
}

export default App;






