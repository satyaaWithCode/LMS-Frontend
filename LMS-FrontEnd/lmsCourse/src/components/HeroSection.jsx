

// import { useState } from "react";
// import { Link } from "react-router-dom";
// import { hero } from "../data/appData";

// export default function HeroSection() {
//   const [selected, setSelected] = useState(null);

//   const navLinks = [
//     { name: 'Get Started', to: '/login' },
//   ];

//   return (
//     <section className="text-center py-20 bg-gradient-to-r from-indigo-950 via-purple-800 to-purple-600 text-white relative overflow-hidden">
//       <div className="absolute inset-0 opacity-20 pointer-events-none">
//         <div className="w-96 h-96 bg-pink-400 rounded-full blur-3xl absolute -top-20 -left-20"></div>
//         <div className="w-96 h-96 bg-indigo-500 rounded-full blur-3xl absolute bottom-0 right-0"></div>
//       </div>

//       <div className="relative z-10 max-w-3xl mx-auto px-4">
//         <h1 className="text-4xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-500 drop-shadow-lg">
//           {hero.heading}
//         </h1>

//         <p className="mt-4 text-gray-200 text-lg md:text-xl">
//           {hero.subheading}
//         </p>

//         <Link
//            to={navLinks[0].to}
//            className="
//     mt-8
//     inline-flex items-center justify-center
//     bg-gradient-to-r from-indigo-600 to-pink-500
//     text-white
//     font-semibold
//     px-8
//     py-3
//     rounded-full
//     shadow-lg
//     hover:from-pink-500
//     hover:to-indigo-600
//     transform
//     hover:scale-105
//     transition-all
//     duration-300
//   "
// >
//         {hero.cta}
//          <span
//          className="
//          inline-block ml-1
//         animate-slide-arrow
//         text-white text-xl
//          "
//          >
//         &gt;&gt;
//        </span>
//       </Link>



//         <div className="flex flex-wrap justify-center mt-12 gap-4">
//           {hero.categories.map((cat, i) => (
//             <span
//               key={i}
//               onClick={() => setSelected(cat)}
//               className={`
//                 relative
//                 inline-block
//                 px-5
//                 py-2.5
//                 rounded-full
//                 text-sm
//                 font-semibold
//                 cursor-pointer
//                 border
//                 border-white/20
//                 backdrop-blur
//                 hover:bg-white/10
//                 hover:scale-105
//                 hover:shadow-xl
//                 transition
//                 duration-300
//                 ${
//                   selected === cat
//                     ? "bg-gradient-to-r from-indigo-600 to-pink-500 text-white border-none shadow-2xl scale-110"
//                     : "bg-white/10 text-gray-100"
//                 }
//               `}
//             >
//               {cat}
//             </span>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }


import { createContext, useContext, useState } from "react";
import { Link } from "react-router-dom";
import { hero } from "../data/appData";

const HeroContext = createContext();

const HeroProvider = ({ children }) => {
  const [selected, setSelected] = useState(null);

  const navLinks = [{ name: "Get Started", to: "/login" }];

  return (
    <HeroContext.Provider value={{ selected, setSelected, navLinks }}>
      {children}
    </HeroContext.Provider>
  );
};

const useHero = () => useContext(HeroContext);

function HeroSection() {
  const { selected, setSelected, navLinks } = useHero();

  return (
    <section className="relative py-24 text-white overflow-hidden bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e]">
      {/* Blurred background blobs */}
      <div className="absolute top-[-100px] left-[-100px] w-[400px] h-[400px] bg-pink-600 opacity-30 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-[-80px] right-[-100px] w-[400px] h-[400px] bg-indigo-600 opacity-30 rounded-full blur-3xl animate-pulse"></div>

      {/* Main content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-500 text-transparent bg-clip-text animate-fade-in-down">
          {hero.heading}
        </h1>

        <p className="mt-6 text-lg md:text-xl text-gray-300 max-w-2xl mx-auto animate-fade-in-up">
          {hero.subheading}
        </p>

        <Link
          to={navLinks[0].to}
          className="mt-8 inline-flex items-center gap-2 px-8 py-3 text-lg font-semibold rounded-full bg-gradient-to-r from-indigo-600 to-pink-500 shadow-lg hover:from-pink-600 hover:to-indigo-600 transform hover:scale-105 transition-all duration-300"
        >
          {hero.cta}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-5 h-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </Link>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-4 mt-12">
          {hero.categories.map((cat, i) => (
            <span
              key={i}
              onClick={() => setSelected(cat)}
              className={`cursor-pointer text-sm font-semibold px-5 py-2.5 rounded-full border transition-all duration-300 backdrop-blur ${
                selected === cat
                  ? "bg-gradient-to-r from-indigo-500 to-pink-500 shadow-2xl text-white scale-110"
                  : "bg-white/10 text-gray-100 border-white/20 hover:bg-white/20 hover:scale-105 hover:shadow-xl"
              }`}
            >
              {cat}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function HeroSectionWithProvider() {
  return (
    <HeroProvider>
      <HeroSection />
    </HeroProvider>
  );
}
