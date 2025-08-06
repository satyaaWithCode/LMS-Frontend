
// import React, { useState } from "react";
// import { Link } from "react-router-dom";

// const navLinks = [
//   {
//     name: "Mentor-Led Courses",
//     submenu: [
//       { name: "Data Science & Analytics", to: "/data" },
//       { name: "Product Management with AI", to: "/product" },
//       { name: "Software Development Courses", to: "/software" },
//       { name: "Cybersecurity Courses", to: "/cybersecurity" },
//       { name: "Java With DSA", to: "/java" },
//       { name: "Machine Learning", to: "/machine-learning" }
//     ]
//   }
// ];

// const MentorLedCoursesSection = () => {
//   // To track which card is hovered or clicked
//   const [activeCard, setActiveCard] = useState(null);

//   const handleHover = (i) => {
//     setActiveCard(i);
//   };

//   const handleLeave = () => {
//     setActiveCard(null);
//   };

//   return (
//     <section className="relative py-20 bg-gradient-to-br from-indigo-200 via-purple-200 to-pink-200 overflow-hidden">
//       {/* Decorative Background Blobs */}
//       <div className="absolute top-[-80px] left-[-80px] w-72 h-72 bg-indigo-300 rounded-full filter blur-3xl opacity-30 animate-pulse"></div>
//       <div className="absolute bottom-[-80px] right-[-80px] w-96 h-96 bg-pink-300 rounded-full filter blur-3xl opacity-30 animate-pulse"></div>

//       <div className="relative z-10 max-w-7xl mx-auto px-6">
//         <h2 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-500 mb-4">
//           Explore Our Courses
//         </h2>
//         <p className="text-gray-700 text-lg md:text-xl mb-12">
//           Mentor-Led Courses to power your career
//         </p>

//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
//           {navLinks[0].submenu.map((cat, i) => (
//             <div
//               key={i}
//               onMouseEnter={() => handleHover(i)}
//               onMouseLeave={handleLeave}
//               className="bg-white/70 backdrop-blur-xl border border-gray-200 rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transform transition-all duration-300 p-8 text-left"
//             >
//               <div className="mb-4">
//                 <div className="w-12 h-12 rounded-full bg-gradient-to-r from-indigo-800 to-purple-500 flex items-center justify-center text-white font-bold text-lg shadow-md">
//                   {cat.name.charAt(0)}
//                 </div>
//               </div>
//               <h3 className="text-2xl font-semibold text-gray-800 mb-3">
//                 {cat.name}
//               </h3>
//               <p className="text-gray-600 text-sm mb-6">
//                 Learn from top mentors with real-world experience.
//               </p>
//               <Link
//                 to={cat.to}
//                 className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-medium px-6 py-2 rounded-full hover:from-purple-600 hover:to-indigo-600 hover:scale-105 transition-transform duration-300 shadow-lg"
//               >
//                 Explore
//                 <span
//                   className={`transform transition-transform duration-300 ${
//                     activeCard === i ? "rotate-90" : ""
//                   }`}
//                 >
//                   →
//                 </span>
//               </Link>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default MentorLedCoursesSection;





import React, { useState, createContext, useContext } from "react";
import { Link } from "react-router-dom";

/** -----------------------------------------
 * CONTEXT: Course Data + Active Card State
 ------------------------------------------ */
const MentorLedCoursesContext = createContext();

const MentorLedCoursesProvider = ({ children }) => {
  const navLinks = [
    {
      name: "Mentor-Led Courses",
      submenu: [
        { name: "Data Science & Analytics", to: "/data" },
        { name: "Product Management with AI", to: "/product" },
        { name: "Software Development Courses", to: "/software" },
        { name: "Cybersecurity Courses", to: "/cybersecurity" },
        { name: "Java With DSA", to: "/java" },
        { name: "Machine Learning", to: "/machine-learning" }
      ]
    }
  ];

  const [activeCard, setActiveCard] = useState(null);

  const handleHover = (i) => setActiveCard(i);
  const handleLeave = () => setActiveCard(null);

  return (
    <MentorLedCoursesContext.Provider
      value={{ navLinks, activeCard, handleHover, handleLeave }}
    >
      {children}
    </MentorLedCoursesContext.Provider>
  );
};

/** -----------------------------------------
 * COMPONENT: MentorLedCoursesSection
 ------------------------------------------ */
const MentorLedCoursesSection = () => {
  const { navLinks, activeCard, handleHover, handleLeave } = useContext(MentorLedCoursesContext);

  return (
    <section className="relative py-20 bg-gradient-to-br from-indigo-200 via-purple-200 to-pink-200 overflow-hidden">
      {/* Decorative Background Blobs */}
      <div className="absolute top-[-80px] left-[-80px] w-72 h-72 bg-indigo-300 rounded-full filter blur-3xl opacity-30 animate-pulse"></div>
      <div className="absolute bottom-[-80px] right-[-80px] w-96 h-96 bg-pink-300 rounded-full filter blur-3xl opacity-30 animate-pulse"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-500 mb-4">
          Explore Our Courses
        </h2>
        <p className="text-gray-700 text-lg md:text-xl mb-12">
          Mentor-Led Courses to power your career
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {navLinks[0].submenu.map((cat, i) => (
            <div
              key={i}
              onMouseEnter={() => handleHover(i)}
              onMouseLeave={handleLeave}
              className="bg-white/70 backdrop-blur-xl border border-gray-200 rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transform transition-all duration-300 p-8 text-left"
            >
              <div className="mb-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-indigo-800 to-purple-500 flex items-center justify-center text-white font-bold text-lg shadow-md">
                  {cat.name.charAt(0)}
                </div>
              </div>
              <h3 className="text-2xl font-semibold text-gray-800 mb-3">
                {cat.name}
              </h3>
              <p className="text-gray-600 text-sm mb-6">
                Learn from top mentors with real-world experience.
              </p>
              <Link
                to={cat.to}
                className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-medium px-6 py-2 rounded-full hover:from-purple-600 hover:to-indigo-600 hover:scale-105 transition-transform duration-300 shadow-lg"
              >
                Explore
                <span
                  className={`transform transition-transform duration-300 ${
                    activeCard === i ? "rotate-90" : ""
                  }`}
                >
                  →
                </span>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/** -----------------------------------------
 * EXPORT with Provider wrapped
 ------------------------------------------ */
export default function MentorLedCoursesSectionWithProvider() {
  return (
    <MentorLedCoursesProvider>
      <MentorLedCoursesSection />
    </MentorLedCoursesProvider>
  );
}
