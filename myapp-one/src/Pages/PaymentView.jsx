import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const PaymentView = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const cart = location.state?.cart || [];
  const total = location.state?.total || 0;

  const [paymentMethod, setPaymentMethod] = useState("card");
  const [loading, setLoading] = useState(false);

  const handlePayment = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      alert("✅ Payment Successful!");
      navigate("/farmer-dashboard"); // Redirect after payment
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <div className="max-w-4xl mx-auto p-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-extrabold text-green-700">💳 Checkout</h1>
          <button
            onClick={() => navigate(-1)}
            className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-4 py-2 rounded-xl font-medium transition"
          >
            ← Back to Cart
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Order Summary */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Order Summary</h2>
            {cart.length === 0 ? (
              <p className="text-gray-500">Your cart is empty.</p>
            ) : (
              <>
                {cart.map((item, index) => (
                  <div key={index} className="flex justify-between items-center border-b py-3">
                    <div>
                      <h3 className="font-semibold text-gray-800">{item.product.title}</h3>
                      <p className="text-sm text-gray-500">Qty: {item.qty}</p>
                    </div>
                    <p className="font-semibold text-green-700">
                      ₹{(item.product.price * item.qty).toFixed(2)}
                    </p>
                  </div>
                ))}
                <div className="flex justify-between items-center mt-4 text-lg font-bold">
                  <span>Total:</span>
                  <span className="text-green-700">₹{total.toFixed(2)}</span>
                </div>
              </>
            )}
          </div>

          {/* Payment Form */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Payment Details</h2>
            <form onSubmit={handlePayment} className="space-y-4">
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-green-500 focus:border-green-500"
              >
                <option value="card">Credit / Debit Card</option>
                <option value="upi">UPI / Google Pay / PhonePe</option>
                <option value="cod">Cash on Delivery</option>
              </select>

              {paymentMethod === "card" && (
                <>
                  <input type="text" placeholder="Cardholder Name" required className="w-full border px-4 py-2 rounded-lg" />
                  <input type="text" placeholder="Card Number" maxLength="16" required className="w-full border px-4 py-2 rounded-lg" />
                  <div className="flex gap-4">
                    <input type="text" placeholder="MM/YY" required className="flex-1 border px-4 py-2 rounded-lg" />
                    <input type="text" placeholder="CVV" maxLength="3" required className="flex-1 border px-4 py-2 rounded-lg" />
                  </div>
                </>
              )}

              {paymentMethod === "upi" && (
                <input type="text" placeholder="Enter UPI ID" required className="w-full border px-4 py-2 rounded-lg" />
              )}

              {paymentMethod === "cod" && (
                <p className="text-gray-600 text-sm">You can pay cash upon delivery of your items.</p>
              )}

              <button
                type="submit"
                disabled={loading}
                className={`w-full mt-4 py-2 rounded-lg text-white font-semibold ${loading ? "bg-gray-400 cursor-not-allowed" : "bg-green-600 hover:bg-green-700"}`}
              >
                {loading ? "Processing..." : "Confirm Payment"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentView;