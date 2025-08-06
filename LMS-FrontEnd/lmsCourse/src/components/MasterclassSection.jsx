


// import React from 'react';
// import { Link } from 'react-router-dom';

// const MasterclassSection = () => {
//   return (
//     <section className="relative py-16 bg-gradient-to-r from-purple-700 via-pink-500 to-red-400 text-white text-center overflow-hidden">
//       {/* Decorative background shapes */}
//       <div className="absolute top-0 left-0 w-40 h-40 bg-pink-400 opacity-30 rounded-full blur-3xl animate-pulse"></div>
//       <div className="absolute bottom-0 right-0 w-60 h-60 bg-purple-500 opacity-20 rounded-full blur-3xl animate-ping"></div>

//       <div className="relative z-10 max-w-2xl mx-auto px-4">
//         <h2 className="text-4xl font-extrabold mb-4 drop-shadow-lg">
//           Masterclass
//         </h2>
//         <p className="mb-8 text-lg opacity-90 leading-relaxed">
//           Stuck in your career? Learn & grow with our masterclass led by industry
//           professionals.
//         </p>
//         <Link
//           to="/course"
//           className="inline-flex items-center gap-2 bg-white text-purple-700 font-semibold px-8 py-3 rounded-full shadow-lg hover:bg-gray-100 transform hover:scale-105 transition-all duration-300 group"
//         >
//           Explore Masterclass
//           <svg
//             className="w-5 h-5 text-purple-700 transform group-hover:translate-x-1 group-hover:scale-110 transition duration-300"
//             fill="none"
//             stroke="currentColor"
//             strokeWidth="2"
//             viewBox="0 0 24 24"
//           >
//             <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
//           </svg>
//         </Link>
//       </div>
//     </section>
//   );
// };

// export default MasterclassSection;




import React, { createContext, useContext } from 'react';
import { Link } from 'react-router-dom';

// Create Context
const MasterclassContext = createContext();

// Context Provider
const MasterclassProvider = ({ children }) => {
  const masterclassData = {
    title: "Masterclass",
    description:
      "Stuck in your career? Learn & grow with our masterclass led by industry professionals.",
    buttonLabel: "Explore Masterclass",
    buttonLink: "/course",
  };

  return (
    <MasterclassContext.Provider value={masterclassData}>
      {children}
    </MasterclassContext.Provider>
  );
};

// Component consuming the context
const MasterclassSection = () => {
  const { title, description, buttonLabel, buttonLink } = useContext(MasterclassContext);

  return (
    <section className="relative py-16 bg-gradient-to-r from-purple-700 via-pink-500 to-red-400 text-white text-center overflow-hidden">
      {/* Decorative background shapes */}
      <div className="absolute top-0 left-0 w-40 h-40 bg-pink-400 opacity-30 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-0 right-0 w-60 h-60 bg-purple-500 opacity-20 rounded-full blur-3xl animate-ping"></div>

      <div className="relative z-10 max-w-2xl mx-auto px-4">
        <h2 className="text-4xl font-extrabold mb-4 drop-shadow-lg">
          {title}
        </h2>
        <p className="mb-8 text-lg opacity-90 leading-relaxed">
          {description}
        </p>
        <Link
          to={buttonLink}
          className="inline-flex items-center gap-2 bg-white text-purple-700 font-semibold px-8 py-3 rounded-full shadow-lg hover:bg-gray-100 transform hover:scale-105 transition-all duration-300 group"
        >
          {buttonLabel}
          <svg
            className="w-5 h-5 text-purple-700 transform group-hover:translate-x-1 group-hover:scale-110 transition duration-300"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      </div>
    </section>
  );
};

// Export with provider wrapping
export default function MasterclassSectionWithProvider() {
  return (
    <MasterclassProvider>
      <MasterclassSection />
    </MasterclassProvider>
  );
}
