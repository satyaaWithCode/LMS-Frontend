// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// const LoginPage = () => {
//   const [phone, setPhone] = useState("");
//   const [countryCode, setCountryCode] = useState("+91");
//   const navigate = useNavigate();

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log("Logging in with:", countryCode, phone);
//     navigate("/dashboard");
//   };

//   return (
//     <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-gray-900">
//       {/* Background Image */}
//       <div
//         className="absolute inset-0 bg-cover bg-center opacity-40"
//         style={{
//           backgroundImage:
//             "url(https://images.unsplash.com/photo-1549921296-3a6b59c263d6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wzNjA0fDB8MHxzZWFyY2h8Nnx8dGVjaHxlbnwwfHwwfHw%3D&ixlib=rb-4.0.3&q=80&w=1920)"
//         }}
//       ></div>

//       {/* Glass Overlay */}
//       <div className="absolute inset-0 bg-gradient-to-tr from-gray-900/70 to-gray-800/70 backdrop-blur-sm"></div>

//       {/* Login Card */}
//       <div className="relative z-10 w-full max-w-md bg-white/10 border border-white/20 backdrop-blur-md rounded-xl shadow-2xl p-10">
//         <h2 className="text-4xl font-bold text-white text-center mb-6">
//           Welcome Back
//         </h2>
//         <p className="text-gray-300 text-center mb-8">
//           Sign in with your mobile number
//         </p>

//         <form onSubmit={handleSubmit} className="space-y-6">
//           <div className="flex gap-3">
//             <select
//               value={countryCode}
//               onChange={(e) => setCountryCode(e.target.value)}
//               className="w-28 bg-gray-800/50 border border-gray-600 text-gray-200 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-500 transition duration-300"
//             >
//               <option value="+91">IN +91</option>
//               <option value="+1">US +1</option>
//               <option value="+44">UK +44</option>
//             </select>
//             <input
//               type="tel"
//               placeholder="Phone number"
//               value={phone}
//               onChange={(e) => setPhone(e.target.value)}
//               className="flex-1 bg-gray-800/50 border border-gray-600 text-gray-200 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-500 transition duration-300"
//               required
//             />
//           </div>

//           <button
//             type="submit"
//             className="w-full py-3 rounded bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold hover:from-purple-600 hover:to-pink-500 transform hover:-translate-y-0.5 hover:scale-105 transition duration-300 shadow-lg"
//           >
//             Log In
//           </button>

//           <p className="text-center text-gray-400">
//             Don&apos;t have an account?{" "}
//             <span
//               onClick={() => navigate("/register")}
//               className="text-pink-400 font-semibold cursor-pointer hover:underline"
//             >
//               Register
//             </span>
//           </p>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default LoginPage;





import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const LoginPage = () => {
  const [phone, setPhone] = useState("");
  const [countryCode, setCountryCode] = useState("+91");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Logging in:", countryCode, phone);
    navigate("/dashboard");
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gray-900 overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1590490360188-2c8b77b0cdb3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80)"
        }}
      ></div>
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-gray-900/70 to-black/80 backdrop-blur-sm"></div>

      {/* Card */}
      <div className="relative z-10 w-full max-w-md bg-gradient-to-br from-white/10 via-white/5 to-white/10 border border-white/20 backdrop-blur-md rounded-2xl shadow-2xl p-10">
        <h2 className="text-4xl font-bold text-white text-center mb-4">
          Sign In
        </h2>
        <p className="text-gray-300 text-center mb-8">
          Enter your phone number to continue
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="flex gap-3">
            <select
              value={countryCode}
              onChange={(e) => setCountryCode(e.target.value)}
              className="
                w-28 bg-white/10 border border-white/20
                text-gray-200 rounded px-3 py-2 
                focus:outline-none focus:ring-2 focus:ring-pink-500
                transition duration-300
              "
            >
              <option value="+91">IN +91</option>
              <option value="+1">US +1</option>
              <option value="+44">UK +44</option>
            </select>
            <input
              type="tel"
              placeholder="Phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="
                flex-1 bg-white/10 border border-white/20
                text-gray-200 rounded px-3 py-2
                focus:outline-none focus:ring-2 focus:ring-pink-500
                transition duration-300
              "
              required
            />
          </div>

          <button
            type="submit"
            className="
              w-full py-3 rounded
              bg-gradient-to-r from-pink-500 to-purple-600
              text-white font-semibold
              hover:from-purple-600 hover:to-pink-500
              transform hover:-translate-y-0.5 hover:scale-105
              transition duration-300
              shadow-lg shadow-pink-500/30
            "
          >
            Log In
          </button>

          <p className="text-center text-gray-400">
            Don&apos;t have an account?{" "}
            <span
              onClick={() => navigate("/register")}
              className="text-pink-400 font-semibold cursor-pointer hover:underline"
            >
              Register
            </span>
          </p>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
