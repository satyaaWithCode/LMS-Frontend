

// import { stats, companies } from "../data/appData";

// const colors = [
//   "from-purple-500 to-indigo-600",
//   "from-pink-500 to-red-500",
//   "from-green-500 to-emerald-500",
//   "from-yellow-400 to-orange-500",
//   "from-indigo-500 to-blue-500",
//   "from-red-400 to-pink-500",
//   "from-teal-400 to-cyan-500",
//   "from-orange-500 to-amber-500",
// ];

// const StatsSection = () => {
//   return (
//     <section className="relative bg-gradient-to-r from-purple-200 via-pink-200 to-indigo-200 py-12 text-center overflow-hidden">
      
//       {/* Watermark Text */}
//       <div className="absolute inset-0 flex justify-center items-center pointer-events-none opacity-10 select-none">
//         <h1 className="text-8xl md:text-9xl font-extrabold text-gray-400 whitespace-nowrap">
//            C o d e B l o o m
//         </h1>
//       </div>

//       <div className="relative z-10">
//         {/* Stats Grid */}
//         <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12 px-4 max-w-6xl mx-auto">
//           {stats.map((s, i) => (
//             <div
//               key={i}
//               className={`bg-gradient-to-tr ${colors[i % colors.length]} text-white rounded-xl shadow-lg p-6 hover:scale-105 transform transition duration-300 ease-in-out`}
//             >
//               <h3 className="text-4xl font-bold">{s.label}</h3>
//               <p className="text-sm mt-2 opacity-90">{s.value}</p>
//             </div>
//           ))}
//         </div>

//         {/* Companies Header */}
//         <h4 className="text-2xl font-bold text-gray-800 mb-10 relative inline-block">
//           <span className="bg-gradient-to-r from-indigo-600 to-green-500 bg-clip-text text-transparent">
//             Trusted by Leading Companies
//           </span>
//           <span className="block h-1 w-16 bg-indigo-500 mt-2 mx-auto rounded-full"></span>
//         </h4>

//         {/* Companies Badges */}
//         <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
//           {companies.map((c, i) => (
//             <span
//               key={i}
//               className={`inline-block bg-gradient-to-tr ${
//                 colors[i % colors.length]
//               } text-white px-4 py-2 rounded-full shadow-lg text-sm font-bold tracking-wide hover:scale-110 hover:shadow-2xl hover:brightness-110 transform transition duration-300 cursor-pointer`}
//             >
//               <span className="drop-shadow-sm">{c}</span>
//             </span>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default StatsSection;




import React, { createContext, useContext } from "react";
import { stats, companies } from "../data/appData";

// Colors array moved into context
const colors = [
  "from-purple-500 to-indigo-600",
  "from-pink-500 to-red-500",
  "from-green-500 to-emerald-500",
  "from-yellow-400 to-orange-500",
  "from-indigo-500 to-blue-500",
  "from-red-400 to-pink-500",
  "from-teal-400 to-cyan-500",
  "from-orange-500 to-amber-500",
];

// Create Context
const StatsContext = createContext();

// Provider component
const StatsProvider = ({ children }) => {
  return (
    <StatsContext.Provider value={{ stats, companies, colors }}>
      {children}
    </StatsContext.Provider>
  );
};

// Component consuming the context
const StatsSection = () => {
  const { stats, companies, colors } = useContext(StatsContext);

  return (
    <section className="relative bg-gradient-to-r from-purple-200 via-pink-200 to-indigo-200 py-12 text-center overflow-hidden">
      {/* Watermark Text */}
      <div className="absolute inset-0 flex justify-center items-center pointer-events-none opacity-10 select-none">
        <h1 className="text-8xl md:text-9xl font-extrabold text-gray-400 whitespace-nowrap">
          C o d e B l o o m
        </h1>
      </div>

      <div className="relative z-10">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12 px-4 max-w-6xl mx-auto">
          {stats.map((s, i) => (
            <div
              key={i}
              className={`bg-gradient-to-tr ${colors[i % colors.length]} text-white rounded-xl shadow-lg p-6 hover:scale-105 transform transition duration-300 ease-in-out`}
            >
              <h3 className="text-4xl font-bold">{s.label}</h3>
              <p className="text-sm mt-2 opacity-90">{s.value}</p>
            </div>
          ))}
        </div>

        {/* Companies Header */}
        <h4 className="text-2xl font-bold text-gray-800 mb-10 relative inline-block">
          <span className="bg-gradient-to-r from-indigo-600 to-green-500 bg-clip-text text-transparent">
            Trusted by Leading Companies
          </span>
          <span className="block h-1 w-16 bg-indigo-500 mt-2 mx-auto rounded-full"></span>
        </h4>

        {/* Companies Badges */}
        <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
          {companies.map((c, i) => (
            <span
              key={i}
              className={`inline-block bg-gradient-to-tr ${
                colors[i % colors.length]
              } text-white px-4 py-2 rounded-full shadow-lg text-sm font-bold tracking-wide hover:scale-110 hover:shadow-2xl hover:brightness-110 transform transition duration-300 cursor-pointer`}
            >
              <span className="drop-shadow-sm">{c}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

// Export wrapped in provider
const StatsSectionWithProvider = () => (
  <StatsProvider>
    <StatsSection />
  </StatsProvider>
);

export default StatsSectionWithProvider;
