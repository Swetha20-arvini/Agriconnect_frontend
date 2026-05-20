import React, { useState, useMemo, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const FARMER_PROFILE = {
  name: "Rajesh Kumar",
  role: "Farmer",
  location: "Vikrampur, Telangana",
  rating: 4.8,
  reviews: 120,
  avatarUrl: "https://th.bing.com/th/id/OIP.9OPN5E7w_NbA_AKdzgmMqAHaE8?o=7&cb=12rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
  stats: { crops: 12, years: 6 },
};

const SAMPLE_PRODUCTS = [
  { id: 1, title: "Tomato (1 kg)", price: 30, image: "https://th.bing.com/th/id/OIP.Jpg6WNGj3vpF_ZIiAHno5AHaEo?w=294&h=183&c=7&r=0&o=7&cb=12&dpr=1.3&pid=1.7&rm=3", category: "Vegetable", stock: 40 },
  { id: 2, title: "Rice (25 kg)", price: 1500, image: "https://th.bing.com/th/id/OIP.0f7YJAAwUeQ8GimojYOJLgHaEJ?w=285&h=180&c=7&r=0&o=7&cb=12&dpr=1.3&pid=1.7&rm=3", category: "Grain", stock: 6 },
  { id: 3, title: "Chili (500 g)", price: 60, image: "https://th.bing.com/th/id/OIP.wIPo-_WFhCFZTiptlbfxjgHaFj?w=257&h=192&c=7&r=0&o=7&cb=12&dpr=1.3&pid=1.7&rm=3", category: "Vegetable", stock: 22 },
  { id: 4, title: "Corn Seeds", price: 120, image: "https://i.etsystatic.com/23209409/r/il/9cc602/2625403468/il_1140xN.2625403468_sljj.jpg", category: "Input", stock: 35 },
  { id: 5, title: "Potato (5 kg)", price: 150, image: "https://th.bing.com/th/id/OIP.iNQGUgLH4TNPFLPWFLjwMAHaEJ?w=269&h=180&c=7&r=0&o=7&cb=12&dpr=1.3&pid=1.7&rm=3", category: "Vegetable", stock: 0 },
];

const ProductImage = ({ product }) => (
  <div className="h-32 bg-gray-100 rounded-lg mb-3 flex items-center justify-center overflow-hidden">
    {product.image ? (
      <img
        src={product.image}
        alt={product.title}
        className="object-cover w-full h-full"
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = `https://placehold.co/128x128/eeeeee/333333?text=${product.category.substring(0, 8)}`;
        }}
      />
    ) : (
      <div className="text-sm text-gray-500 p-4 text-center">{product.title}</div>
    )}
  </div>
);

const Notification = ({ message, clearNotification }) => {
  useEffect(() => {
    if (message) {
      const timer = setTimeout(clearNotification, 3000);
      return () => clearTimeout(timer);
    }
  }, [message, clearNotification]);

  if (!message) return null;

  return (
    <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 bg-green-700 text-white px-6 py-3 rounded-xl shadow-2xl z-50 transition-all duration-300 ease-in-out">
      <p className="font-medium text-lg">{message}</p>
    </div>
  );
};

const CustomModal = ({ title, body, isOpen, onClose }) => {
  if (!isOpen) return null;
  return (
    <div
      className="fixed inset-0 bg-gray-900 bg-opacity-75 flex items-center justify-center p-4 z-50 transition-opacity duration-300"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl shadow-2xl p-6 w-full max-w-sm transform scale-100 transition-transform duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="text-xl font-bold mb-3 text-gray-900">{title}</h3>
        <p className="text-gray-700 mb-5">{body}</p>
        <button
          onClick={onClose}
          className="w-full bg-indigo-600 text-white py-2 rounded-lg font-semibold hover:bg-indigo-700 transition duration-150"
        >
          Close
        </button>
      </div>
    </div>
  );
};

function ProductExplorerView({
  products,
  profile,
  filtered,
  categories,
  query,
  setQuery,
  category,
  setCategory,
  addToCart,
  cartCount,
  handleContact,
  cart,
}) {
  const navigate = useNavigate();

  return (
    <>
      <div className="bg-green-600 rounded-xl p-6 text-white shadow-xl flex flex-col md:flex-row items-center gap-6">
        <div className="w-32 h-32 rounded-xl bg-white/10 p-2 flex-shrink-0 flex items-center justify-center relative shadow-inner">
          <img
            src={profile.avatarUrl}
            alt={profile.name}
            className="w-full h-full object-cover rounded-xl border-4 border-white shadow-md"
          />
          <div className="absolute top-0 right-0 bg-yellow-400 text-gray-900 rounded-bl-xl rounded-tr-xl px-2 py-1 text-xs font-extrabold shadow-md">
            {profile.role.toUpperCase()}
          </div>
        </div>

        <div className="flex-1 text-center md:text-left">
          <h2 className="text-4xl font-extrabold drop-shadow-lg tracking-tight">{profile.name}</h2>
          <div className="flex flex-wrap justify-center md:justify-start items-center gap-x-6 gap-y-2 mt-2">
            <div className="flex items-center gap-1">
              <span>📍</span>
              <span className="text-sm font-light">{profile.location}</span>
            </div>
            <div className="flex items-center gap-1 bg-white/20 px-2 py-0.5 rounded-full">
              <span>⭐</span>
              <span className="ml-1 font-semibold">{profile.rating.toFixed(1)}</span>
              <span className="text-xs opacity-80">({profile.reviews} reviews)</span>
            </div>
          </div>
        </div>

        <div className="mt-6 md:mt-0 flex flex-wrap justify-center md:justify-end gap-4 flex-shrink-0 items-center">
          <div className="flex gap-3">
            <button
              onClick={() => handleContact("Call")}
              className="p-3 bg-white text-green-600 rounded-full shadow-lg hover:bg-gray-100 transition transform hover:scale-105"
              title="Call Farmer"
            >
              📞
            </button>
            <button
              onClick={() => handleContact("Chat")}
              className="p-3 bg-white text-indigo-600 rounded-full shadow-lg hover:bg-gray-100 transition transform hover:scale-105"
              title="Message Farmer"
            >
              💬
            </button>
          </div>

          <div className="flex items-center gap-4 bg-white/20 p-3 rounded-xl text-sm font-medium shadow-inner">
            <div className="text-center">
              <div className="font-extrabold text-2xl">{profile.stats.crops}</div>
              <div className="opacity-80">Crops Managed</div>
            </div>
            <div className="w-px h-10 bg-white/50"></div>
            <div className="text-center">
              <div className="font-extrabold text-2xl">{profile.stats.years}</div>
              <div className="opacity-80">Years Farming</div>
            </div>
          </div>
        </div>
      </div>

      {/* Search, Back, and Cart section */}
      <div className="mt-6 bg-white rounded-xl shadow-xl p-6 flex flex-col md:flex-row md:items-center gap-3">
        

        {/* Search and Category */}
        <div className="flex-1 flex items-center gap-3 w-full">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products (e.g. tomato, fertilizer)..."
            className="flex-1 border border-gray-300 rounded-xl px-4 py-2 focus:ring-green-500 focus:border-green-500 transition duration-150 shadow-sm"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="border border-gray-300 rounded-xl px-4 py-2 bg-white appearance-none shadow-sm cursor-pointer"
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        {/* Cart Button */}
        <div className="flex-shrink-0">
          <button
            onClick={() => navigate("/viewcart", { state: { cart } })}
            className="bg-green-600 text-white px-4 py-2 rounded-xl flex items-center justify-center gap-2 font-semibold shadow-lg hover:bg-green-700 transition transform hover:scale-[1.02]"
          >
            🛒 Cart ({cartCount})
          </button>
        </div>
        {/* Back to Explore Button */}
        <button
          onClick={() => navigate("/explore")}
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-xl font-medium transition"
        >
          ← Back to Explore
        </button>
      </div>

      {/* Products Grid */}
      <div id="products-section" className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {filtered.length === 0 ? (
          <div className="col-span-full text-center py-12 text-gray-500 text-lg">No products found.</div>
        ) : (
          filtered.map((p) => (
            <div
              key={p.id}
              className="border border-gray-200 bg-white rounded-xl p-4 flex flex-col shadow-md hover:shadow-xl transition duration-300 ease-in-out transform hover:-translate-y-1"
            >
              <ProductImage product={p} />
              <div className="flex-1">
                <h3 className="font-bold text-base md:text-lg text-gray-800 line-clamp-2">{p.title}</h3>
                <div className="text-xs text-green-600 font-semibold mt-1 bg-green-50 px-2 py-0.5 rounded-full inline-block">
                  {p.category}
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <div className="text-xl font-extrabold text-green-700">₹{p.price}</div>
                  <div className={`text-sm ${p.stock > 0 ? "text-gray-500" : "text-red-500 font-bold"}`}>
                    Stock: <span className="font-semibold">{p.stock > 0 ? p.stock : "Out"}</span>
                  </div>
                </div>
              </div>
              <div className="mt-4">
                <button
                  className="w-full bg-green-600 text-white px-3 py-2 rounded-xl font-medium hover:bg-green-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
                  onClick={() => addToCart(p, 1)}
                  disabled={p.stock === 0}
                >
                  {p.stock === 0 ? "Out of Stock" : "Add to Cart"}
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </>
  );
}

export default function FarmerDashboard() {
  const [products] = useState(SAMPLE_PRODUCTS);
  const [profile] = useState(FARMER_PROFILE);
  const [cart, setCart] = useState([]);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [notification, setNotification] = useState(null);
  const [modal, setModal] = useState({ isOpen: false, title: "", body: "" });

  const clearNotification = () => setNotification(null);

  const categories = useMemo(() => ["All", ...Array.from(new Set(products.map((p) => p.category)))], [products]);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchesQuery = query.trim() === "" || p.title.toLowerCase().includes(query.toLowerCase());
      const matchesCat = category === "All" || p.category === category;
      return matchesQuery && matchesCat;
    });
  }, [products, query, category]);

  const cartCount = cart.reduce((s, c) => s + c.qty, 0);

  const handleContact = (action) => {
    setModal({
      isOpen: true,
      title: `${action} Feature`,
      body: `The direct ${action} feature is currently unavailable. Please contact customer support.`,
    });
  };

  const addToCart = (product, qty = 1) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.productId === product.id);
      if (existing) return prev.map((c) => (c.productId === product.id ? { ...c, qty: c.qty + qty } : c));
      return [...prev, { productId: product.id, qty, product }];
    });
    setNotification(`${qty}x ${product.title} added to cart!`);
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <div className="max-w-5xl mx-auto p-4 md:p-6">
        <ProductExplorerView
          products={products}
          profile={profile}
          filtered={filtered}
          categories={categories}
          query={query}
          setQuery={setQuery}
          category={category}
          setCategory={setCategory}
          addToCart={addToCart}
          cartCount={cartCount}
          handleContact={handleContact}
          cart={cart}
        />
      </div>

      <Notification message={notification} clearNotification={clearNotification} />
      <CustomModal
        title={modal.title}
        body={modal.body}
        isOpen={modal.isOpen}
        onClose={() => setModal({ ...modal, isOpen: false })}
      />
    </div>
  );
}