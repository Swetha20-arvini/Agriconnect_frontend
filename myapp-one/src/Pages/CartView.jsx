import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

const CartView = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const cart = location.state?.cart || [];

  const total = cart.reduce((sum, item) => sum + item.product.price * item.qty, 0);

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <div className="max-w-4xl mx-auto p-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-extrabold text-green-700">🛒 Your Cart</h1>
          <button
            onClick={() => navigate(-1)}
            className="bg-green-600 hover:bg-gray-300 text-white px-4 py-2 rounded-xl font-medium transition"
          >
            ← Back to Dashboard
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="text-center text-gray-500 mt-20">
            <p className="text-xl font-medium">Your cart is empty.</p>
            <button
              onClick={() => navigate(-1)}
              className="mt-4 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
            >
              Go Back
            </button>
          </div>
        ) : (
          <>
            {/* Cart Items */}
            <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
              {cart.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between border-b border-gray-200 py-4 last:border-none"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={item.product.image}
                      alt={item.product.title}
                      className="w-20 h-20 object-cover rounded-lg border"
                    />
                    <div>
                      <h3 className="font-semibold text-lg text-gray-800">{item.product.title}</h3>
                      <p className="text-sm text-gray-500">₹{item.product.price} × {item.qty}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-green-700 text-lg">
                      ₹{(item.product.price * item.qty).toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Total + Checkout */}
            <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col md:flex-row justify-between items-center">
              <p className="text-xl font-bold text-gray-800">
                Total: <span className="text-green-700">₹{total.toFixed(2)}</span>
              </p>
              <button
                onClick={() => navigate("/payment", { state: { cart, total } })}
                className="mt-4 md:mt-0 bg-green-600 text-white px-6 py-2 rounded-xl font-semibold hover:bg-green-700 transition"
              >
                Proceed to Checkout →
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CartView;