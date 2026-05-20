// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// const Login = () => {
//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");
//   const navigate = useNavigate();

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     // Simple validation logic
//     if (username.trim() && password.trim()) {
//       console.log("Logged in as:", username);

//       // Save username for Home page display
//       localStorage.setItem("username", username);

//       // Set a flag to show welcome message once
//       localStorage.setItem("justLoggedIn", "true");

//       // Redirect to Home page ("/")
//       navigate("/");
//     } else {
//       alert("Please enter both username and password!");
//     }
//   };

//   const backgroundImageUrl =
//     "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80";

//   return (
//     <div className="min-h-screen w-full relative flex items-center justify-center font-sans p-4 bg-gray-200">
//       {/* Background */}
//       <img
//         src={backgroundImageUrl}
//         alt="Farm field background"
//         onError={(e) => {
//           e.target.onerror = null;
//           e.target.src =
//             "https://placehold.co/1920x1080/a1deb3/4d7c5b?text=AgriConnect";
//         }}
//         className="absolute inset-0 w-full h-full object-cover"
//         style={{ filter: "blur(2px)" }}
//       />
//       <div className="absolute inset-0 bg-black/30"></div>

//       {/* Login Card */}
//       <div className="relative z-10 w-full max-w-sm p-8 bg-white/80 backdrop-blur-md rounded-3xl shadow-2xl">
//         <div className="text-center mb-8">
//           <h1 className="text-xl text-green-700">Welcome to</h1>
//           <h2 className="text-4xl font-bold text-gray-800">AgriConnect</h2>
//           <p className="text-lg text-gray-600">Grow smarter, trade better.</p>
//         </div>

//         <form onSubmit={handleSubmit} className="space-y-6">
//           {/* Username */}
//           <input
//             type="text"
//             placeholder="Username"
//             value={username}
//             onChange={(e) => setUsername(e.target.value)}
//             required
//             className="w-full p-4 bg-white/80 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 transition-shadow"
//           />

//           {/* Password */}
//           <input
//             type="password"
//             placeholder="Password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             required
//             className="w-full p-4 bg-white/80 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 transition-shadow"
//           />

//           {/* Login Button */}
//           <button
//             type="submit"
//             className="w-full p-4 bg-green-700 text-white font-bold rounded-xl hover:bg-green-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-700 transition-all duration-300 ease-in-out transform hover:scale-105"
//           >
//             Log In
//           </button>
//         </form>

//         {/* Sign-up Link */}
//         <p className="mt-6 text-center text-gray-600">
//           Don’t have an account?{" "}
//           <a
//             href="/register"
//             className="text-green-800 font-bold hover:underline"
//           >
//             Sign up
//           </a>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default Login;


import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    // Simple validation logic
    if (username.trim() && password.trim()) {
      console.log("Logged in as:", username);

      // Save username for Home page display
      localStorage.setItem("username", username);

      // Set a flag to show welcome message once
      localStorage.setItem("justLoggedIn", "true");

      // Redirect to Home page ("/")
      navigate("/");
    } else {
      alert("Please enter both username and password!");
    }
  };

  const backgroundImageUrl =
    "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80";

  return (
    <div className="min-h-screen w-full relative flex items-center justify-center font-sans p-4 bg-gray-200">
      {/* Background */}
      <img
        src={backgroundImageUrl}
        alt="Farm field background"
        onError={(e) => {
          e.target.onerror = null;
          e.target.src =
            "https://placehold.co/1920x1080/a1deb3/4d7c5b?text=AgriConnect";
        }}
        className="absolute inset-0 w-full h-full object-cover"
        style={{ filter: "blur(2px)" }}
      />
      <div className="absolute inset-0 bg-black/30"></div>

      {/* Login Card */}
      <div className="relative z-10 w-full max-w-sm p-8 bg-white/80 backdrop-blur-md rounded-3xl shadow-2xl">
        <div className="text-center mb-8">
          <h1 className="text-xl text-green-700">Welcome to</h1>
          <h2 className="text-4xl font-bold text-gray-800">AgriConnect</h2>
          <p className="text-lg text-gray-600">Grow smarter, trade better.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Username */}
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            className="w-full p-4 bg-white/80 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 transition-shadow"
          />

          {/* Password */}
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full p-4 bg-white/80 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 transition-shadow"
          />

          {/* Login Button */}
          <button
            type="submit"
            className="w-full p-4 bg-green-700 text-white font-bold rounded-xl hover:bg-green-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-700 transition-all duration-300 ease-in-out transform hover:scale-105"
          >
            Log In
          </button>
        </form>

        {/* Sign-up Link */}
        <p className="mt-6 text-center text-gray-600">
          Don’t have an account?{" "}
          <a
            href="/register"
            className="text-green-800 font-bold hover:underline"
          >
            Sign up
          </a>
        </p>
      </div>
    </div>
  );
};

export default Login;