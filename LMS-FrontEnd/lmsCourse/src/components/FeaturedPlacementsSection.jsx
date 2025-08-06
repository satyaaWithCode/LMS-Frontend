

// import { placements } from "../data/appData";

// const cardGradients = [
//   "from-indigo-50 to-green-50",
//   "from-purple-50 to-pink-50",
//   "from-yellow-50 to-orange-50",
//   "from-green-50 to-emerald-50",
// ];

// const FeaturedPlacementsSection = () => {
//   return (
//     <section className="py-16 bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 text-center">
//       {/* Stylish Heading */}
//       <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-10 relative inline-block px-4">
//         <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-purple-500 to-green-400 font-extrabold drop-shadow">
//           Featured Placements
//         </span>

//         <span className="absolute bottom-0 left-1/2 w-24 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-green-400 transform -translate-x-1/2 rounded-full"></span>
//       </h2>

//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 px-4 max-w-6xl mx-auto">
//         {placements.map((p, i) => (
//           <div
//             key={i}
//             className={`bg-gradient-to-br ${cardGradients[i % cardGradients.length]} rounded-xl shadow-md p-6 hover:shadow-xl transform hover:-translate-y-2 transition duration-300`}
//           >
//             <h4 className="text-xl font-semibold text-indigo-700 mb-2">
//               {p.name}
//             </h4>
//             <p className="text-gray-800 font-medium mb-1">{p.role}</p>
//             <p className="text-gray-600 mb-3 italic">{p.course}</p>
//             <span className="inline-block px-3 py-1 text-xs font-bold rounded-full bg-gradient-to-r from-green-400 to-blue-500 text-white shadow">
//               {p.category}
//             </span>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default FeaturedPlacementsSection;





import React, { createContext, useContext, useEffect } from "react";
import { createSlice, configureStore } from "@reduxjs/toolkit";
import { Provider, useDispatch, useSelector } from "react-redux";

// ============ MOCK DATA (your original placements array) ============
const placementsData = [
  {
    name: "John Doe",
    role: "Software Engineer",
    course: "Full Stack Web Development",
    category: "Fullstack",
  },
  {
    name: "Jane Smith",
    role: "Data Analyst",
    course: "Data Analytics",
    category: "Data",
  },
  {
    name: "Alex Johnson",
    role: "Frontend Developer",
    course: "Frontend Development",
    category: "Frontend",
  },
  // Add your full list here as in appData.js
];

// ============ REDUX SLICE ============
const placementsSlice = createSlice({
  name: "placements",
  initialState: placementsData,
  reducers: {
    setPlacements: (state, action) => {
      return action.payload;
    },
  },
});

const { setPlacements } = placementsSlice.actions;

const store = configureStore({
  reducer: {
    placements: placementsSlice.reducer,
  },
});

// ============ CONTEXT API ============
const PlacementsContext = createContext([]);

export const PlacementsProvider = ({ children }) => {
  return (
    <PlacementsContext.Provider value={placementsData}>
      {children}
    </PlacementsContext.Provider>
  );
};

// ============ COMPONENT ============
const cardGradients = [
  "from-indigo-50 to-green-50",
  "from-purple-50 to-pink-50",
  "from-yellow-50 to-orange-50",
  "from-green-50 to-emerald-50",
];

const FeaturedPlacementsSection = () => {
  const reduxPlacements = useSelector((state) => state.placements);
  const contextPlacements = useContext(PlacementsContext);

  // Prefer Redux data if store is used
  const placements = reduxPlacements?.length > 0
    ? reduxPlacements
    : contextPlacements;

  return (
    <section className="py-16 bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 text-center">
      {/* Stylish Heading */}
      <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-10 relative inline-block px-4">
        <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-purple-500 to-green-400 font-extrabold drop-shadow">
          Featured Placements
        </span>

        <span className="absolute bottom-0 left-1/2 w-24 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-green-400 transform -translate-x-1/2 rounded-full"></span>
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 px-4 max-w-6xl mx-auto">
        {placements?.map((p, i) => (
          <div
            key={i}
            className={`bg-gradient-to-br ${cardGradients[i % cardGradients.length]} rounded-xl shadow-md p-6 hover:shadow-xl transform hover:-translate-y-2 transition duration-300`}
          >
            <h4 className="text-xl font-semibold text-indigo-700 mb-2">
              {p.name}
            </h4>
            <p className="text-gray-800 font-medium mb-1">{p.role}</p>
            <p className="text-gray-600 mb-3 italic">{p.course}</p>
            <span className="inline-block px-3 py-1 text-xs font-bold rounded-full bg-gradient-to-r from-green-400 to-blue-500 text-white shadow">
              {p.category}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default function WrappedFeaturedPlacementsSection() {
  return (
    <Provider store={store}>
      <PlacementsProvider>
        <FeaturedPlacementsSection />
      </PlacementsProvider>
    </Provider>
  );
}
