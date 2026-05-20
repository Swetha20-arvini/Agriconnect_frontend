import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const SuccessPage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => navigate("/"), 3000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-green-50 p-6">
      <div className="bg-white p-8 rounded-xl shadow-md text-center max-w-sm w-full">
        {/* Success Icon */}
        <div className="mb-6">
          <span className="text-6xl">✅</span>
        </div>

        <h1 className="text-2xl font-bold text-green-700 mb-3">Registration Successful!</h1>
        <p className="text-gray-700 mb-6">
          Your account has been created. You will be redirected to the home page shortly.
        </p>
      </div>
    </div>
  );
};

export default SuccessPage;
