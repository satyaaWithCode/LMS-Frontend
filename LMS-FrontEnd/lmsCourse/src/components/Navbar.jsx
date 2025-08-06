
// import React, { useState } from 'react';
// import { Link } from 'react-router-dom';
// import Logo from './Logo';

// const navLinks = [
//   { name: 'Courses', to: '/' },
//   {
//     name: 'Offline Courses',
//     submenu: [
//       { name: 'Fullstack Development with AI', to: '/offline/fullstack' },
//       { name: 'Data Analytics with Gen AI', to: '/offline/data-analytics' }
//     ]
//   },
//   { name: 'Masterclass', to: '/course' },
//   { name: 'Login', to: '/login' },
// ];

// //  Your specific course list:
// const allCourses = [
//   { name: 'Data Science & Analytics', to: '/data' },
//   { name: 'Product Management with AI', to: '/product' },
//   { name: 'Software Development Courses', to: '/software' },
//   { name: 'Cybersecurity Courses', to: '/cybersecurity' },
//   { name: 'Java With DSA', to: '/java' },
//   { name: 'Machine Learning', to: '/machine-learning' },
//   { name: 'Fullstack Development with AI', to: '/offline/fullstack' },
//   { name: 'Data Analytics with Gen AI', to: '/offline/data-analytics' },
// ];

// const Navbar = () => {
//   const [openDropdown, setOpenDropdown] = useState(null);
//   const [isMobileOpen, setIsMobileOpen] = useState(false);
//   const [searchTerm, setSearchTerm] = useState('');

//   const handleDropdown = (index) => {
//     setOpenDropdown(openDropdown === index ? null : index);
//   };

//   //  NEW LOGIC: Show all courses if any letter typed
//   const filteredCourses = searchTerm ? allCourses : [];

//   return (
//     <nav className="fixed top-0 left-0 w-full z-50 bg-gradient-to-r from-gray-800 via-gray-800 to-gray-800 text-white">
//       <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
//         {/* Logo */}
//         <div className="flex items-center space-x-3">
//           <Logo />
//         </div>

//         {/* Search Bar */}
//         <div className="hidden md:block relative">
//           <input
//             type="text"
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//             placeholder="Search courses..."
//             className="px-3 py-2 rounded bg-gray-700 text-white focus:outline-none focus:ring focus:ring-indigo-400 placeholder-gray-400"
//           />
//           {searchTerm && filteredCourses.length > 0 && (
//             <div className="absolute left-0 mt-2 w-full bg-white rounded shadow-lg max-h-60 overflow-y-auto z-50">
//               {filteredCourses.map((course, idx) => (
//                 <Link
//                   key={idx}
//                   to={course.to}
//                   onClick={() => setSearchTerm('')}
//                   className="block px-4 py-2 text-gray-800 hover:bg-indigo-100"
//                 >
//                   {course.name}
//                 </Link>
//               ))}
//             </div>
//           )}
//         </div>

//         {/* Desktop Links */}
//         <ul className="hidden md:flex space-x-8 items-center">
//           {navLinks.map((link, i) => (
//             <li key={i} className="relative group">
//               {link.submenu ? (
//                 <>
//                   <button
//                     onClick={() => handleDropdown(i)}
//                     className="
//                       inline-flex items-center gap-x-1.5
//                       text-base font-semibold px-3 py-2
//                       bg-transparent border-none cursor-pointer
//                       text-white group-hover:text-transparent
//                       group-hover:bg-clip-text
//                       group-hover:bg-gradient-to-r
//                       group-hover:from-indigo-400
//                       group-hover:via-purple-400
//                       group-hover:to-pink-400
//                       transition duration-300 ease-in-out
//                     "
//                   >
//                     <span
//                       className="
//                         text-white group-hover:text-transparent
//                         group-hover:bg-clip-text
//                         group-hover:bg-gradient-to-r
//                         group-hover:from-indigo-400
//                         group-hover:via-purple-400
//                         group-hover:to-pink-400
//                         transition duration-300
//                       "
//                     >
//                       {link.name}
//                     </span>

//                     <svg
//                       className={`
//                         w-4 h-4 transition-transform duration-300
//                         ${openDropdown === i ? 'rotate-180' : ''}
//                       `}
//                       fill="none"
//                       stroke="currentColor"
//                       strokeWidth="2"
//                       viewBox="0 0 24 24"
//                     >
//                       <path
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                         d="M19 9l-7 7-7-7"
//                       />
//                     </svg>

//                     <span
//                       className="
//                         absolute left-1/2 bottom-0 w-0 h-0.5 bg-gradient-to-r
//                         from-indigo-500 via-purple-500 to-pink-500 rounded-full
//                         group-hover:w-full group-hover:left-0
//                         transition-all duration-500 ease-out drop-shadow
//                       "
//                     ></span>
//                   </button>

//                   {openDropdown === i && (
//                     <ul
//                       className="
//                         absolute bg-gray-700 mt-2 rounded py-2 w-64
//                       "
//                     >
//                       {link.submenu.map((sublink, j) => (
//                         <li key={j}>
//                           <Link
//                             to={sublink.to}
//                             className="
//                               block px-4 py-2 text-white hover:bg-gray-600
//                             "
//                             onClick={() => setOpenDropdown(null)}
//                           >
//                             {sublink.name}
//                           </Link>
//                         </li>
//                       ))}
//                     </ul>
//                   )}
//                 </>
//               ) : (
//                 <Link
//                   to={link.to}
//                   className="
//                     inline-flex items-center gap-x-1.5
//                     relative group text-base font-semibold px-3 py-2
//                     transition duration-300 ease-in-out
//                   "
//                 >
//                   <span
//                     className="
//                       text-white group-hover:text-transparent
//                       group-hover:bg-clip-text
//                       group-hover:bg-gradient-to-r
//                       group-hover:from-indigo-400
//                       group-hover:via-purple-400
//                       group-hover:to-pink-400
//                       transition duration-300
//                     "
//                   >
//                     {link.name}
//                   </span>

//                   {link.name === 'Login' && (
//                     <svg
//                       className="w-4 h-4 text-white group-hover:text-pink-400 transform group-hover:-translate-y-1 transition duration-300"
//                       fill="none"
//                       stroke="currentColor"
//                       strokeWidth="2"
//                       viewBox="0 0 24 24"
//                     >
//                       <path
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                         d="M5 12h14M13 5l6 7-6 7"
//                       />
//                     </svg>
//                   )}

//                   <span
//                     className={`
//                       absolute bottom-0 h-0.5 bg-gradient-to-r
//                       from-indigo-500 via-purple-500 to-pink-500 rounded-full drop-shadow
//                       ${link.name === "Courses"
//                         ? "w-full left-0"
//                         : "w-0 left-1/2 group-hover:w-full group-hover:left-0"}
//                     `}
//                   ></span>
//                 </Link>
//               )}
//             </li>
//           ))}
//         </ul>

//         {/* Mobile Menu Icon */}
//         <button
//           onClick={() => setIsMobileOpen(!isMobileOpen)}
//           className="md:hidden text-white hover:text-indigo-400"
//         >
//           <svg
//             className="w-6 h-6"
//             fill="none"
//             stroke="currentColor"
//             strokeWidth="2"
//             viewBox="0 0 24 24"
//           >
//             <path
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               d="M4 6h16M4 12h16M4 18h16"
//             />
//           </svg>
//         </button>
//       </div>

//       {/* Mobile Dropdown Menu */}
//       {isMobileOpen && (
//         <div className="md:hidden bg-gray-800 text-white px-4 py-4 space-y-4">
//           {navLinks.map((link, i) => (
//             <div key={i}>
//               {link.submenu ? (
//                 <div>
//                   <button
//                     onClick={() => handleDropdown(i)}
//                     className="w-full text-left text-white font-semibold py-2"
//                   >
//                     {link.name}
//                   </button>
//                   {openDropdown === i && (
//                     <ul className="ml-4 space-y-2">
//                       {link.submenu.map((sublink, j) => (
//                         <li key={j}>
//                           <Link
//                             to={sublink.to}
//                             className="block py-1 text-white hover:text-indigo-400"
//                             onClick={() => {
//                               setOpenDropdown(null);
//                               setIsMobileOpen(false);
//                             }}
//                           >
//                             {sublink.name}
//                           </Link>
//                         </li>
//                       ))}
//                     </ul>
//                   )}
//                 </div>
//               ) : (
//                 <Link
//                   to={link.to}
//                   className="block text-white font-semibold py-2 hover:text-indigo-400"
//                   onClick={() => setIsMobileOpen(false)}
//                 >
//                   {link.name}
//                 </Link>
//               )}
//             </div>
//           ))}
//         </div>
//       )}
//     </nav>
//   );
// };

// export default Navbar;




import React, {
  useState,
  useEffect,
  useRef,
  createContext,
  useContext,
} from "react";
import { Link, useLocation } from "react-router-dom";
import Logo from "./Logo";
import { allCourses } from "../data/appData";

const NavbarContext = createContext();

const NavbarProvider = ({ children }) => {
  const [openDropdown, setOpenDropdown] = useState(null);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const searchWrapperRef = useRef(null);

  return (
    <NavbarContext.Provider
      value={{
        openDropdown,
        setOpenDropdown,
        isMobileOpen,
        setIsMobileOpen,
        searchTerm,
        setSearchTerm,
        searchWrapperRef,
      }}
    >
      {children}
    </NavbarContext.Provider>
  );
};

const navLinks = [
  { name: "Programs", to: "/" },
  {
    name: "Offline Courses",
    submenu: [
      { name: "Fullstack Development with AI", to: "/offline/fullstack" },
      { name: "Data Analytics with Gen AI", to: "/offline/data-analytics" },
    ],
  },
  { name: "Masterclass", to: "/course" },
  { name: "Login", to: "/login" },
];

const Navbar = () => {
  const location = useLocation();

  const {
    openDropdown,
    setOpenDropdown,
    isMobileOpen,
    setIsMobileOpen,
    searchTerm,
    setSearchTerm,
    searchWrapperRef,
  } = useContext(NavbarContext);

  const [isScrolled, setIsScrolled] = useState(false);
  const dropdownRefs = useRef({});

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      let clickedInside = false;
      for (const key in dropdownRefs.current) {
        if (
          dropdownRefs.current[key] &&
          dropdownRefs.current[key].contains(e.target)
        ) {
          clickedInside = true;
          break;
        }
      }
      if (!clickedInside) {
        setOpenDropdown(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [setOpenDropdown]);

  // Close search suggestions on outside click
  useEffect(() => {
    const handleSearchOutside = (e) => {
      if (
        searchWrapperRef.current &&
        !searchWrapperRef.current.contains(e.target)
      ) {
        setSearchTerm("");
      }
    };
    document.addEventListener("mousedown", handleSearchOutside);
    return () => document.removeEventListener("mousedown", handleSearchOutside);
  }, [searchWrapperRef, setSearchTerm]);

  const handleDropdown = (index) => {
    setOpenDropdown(openDropdown === index ? null : index);
  };

  const filteredCourses = searchTerm
    ? allCourses.filter((course) =>
        course.name.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : [];

  const isLinkActive = (link) => {
    if (link.to && location.pathname === link.to) {
      return true;
    }
    if (link.submenu) {
      return link.submenu.some((sublink) => location.pathname === sublink.to);
    }
    return false;
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 ${
        isScrolled ? "bg-black bg-opacity-90 shadow-lg" : "bg-transparent"
      } text-white transition-all duration-500`}
    >
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <Logo />
        </div>

        {/* Search Bar */}
        <div ref={searchWrapperRef} className="hidden md:block relative w-64">
          <div className="relative">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search courses..."
              className="
                w-full py-2 pl-10 pr-4
                rounded-full
                border border-white/30
                bg-white/20
                text-white
                placeholder-white/60
                focus:outline-none
                focus:ring-2 focus:ring-pink-400
                hover:bg-white/30
                transition duration-300
              "
            />
            <svg
              className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/70 pointer-events-none"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1010.5 18.5a7.5 7.5 0 006.15-3.85z"
              />
            </svg>
          </div>

          {searchTerm && filteredCourses.length > 0 && (
            <div className="absolute left-0 mt-2 w-full bg-white rounded-lg shadow-lg max-h-40 overflow-y-auto z-50">
              {filteredCourses.map((course, idx) => (
                <Link
                  key={idx}
                  to={course.to}
                  onClick={() => setSearchTerm("")}
                  className="block px-4 py-2 text-gray-800 hover:bg-indigo-100"
                >
                  {course.name}
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Desktop Links */}
        <ul className="hidden md:flex space-x-8 items-center">
          {navLinks.map((link, i) => (
            <li key={i} className="relative group">
              {link.submenu ? (
                <div
                  ref={(el) => (dropdownRefs.current[i] = el)}
                  className="inline-block"
                >
                  <button
                    onClick={() => handleDropdown(i)}
                    className="
                      inline-flex items-center gap-x-1.5
                      text-base font-semibold px-3 py-2
                      bg-transparent border-none cursor-pointer
                      text-white group-hover:text-transparent
                      group-hover:bg-clip-text
                      group-hover:bg-gradient-to-r
                      group-hover:from-indigo-400
                      group-hover:via-purple-400
                      group-hover:to-pink-400
                      transition duration-300 ease-in-out
                    "
                  >
                    <span>{link.name}</span>
                    <svg
                      className={`w-4 h-4 transition-transform duration-300 ${
                        openDropdown === i ? "rotate-180" : ""
                      }`}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                    <span
                      className="absolute left-1/2 bottom-0 w-0 h-0.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-full group-hover:w-full group-hover:left-0 transition-all duration-500 ease-out drop-shadow"
                    ></span>
                  </button>
                  {openDropdown === i && (
                    <ul className="absolute bg-gray-700 mt-2 rounded py-2 w-64">
                      {link.submenu.map((sublink, j) => (
                        <li key={j}>
                          <Link
                            to={sublink.to}
                            className="block px-4 py-2 text-white hover:bg-gray-600"
                            onClick={() => setOpenDropdown(null)}
                          >
                            {sublink.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ) : (
                <Link
                  to={link.to}
                  className="
                    inline-flex items-center gap-x-1.5
                    relative group text-base font-semibold px-3 py-2
                    transition duration-300 ease-in-out
                  "
                >
                  <span
                    className="
                      text-white group-hover:text-transparent
                      group-hover:bg-clip-text
                      group-hover:bg-gradient-to-r
                      group-hover:from-indigo-400
                      group-hover:via-purple-400
                      group-hover:to-pink-400
                      transition duration-300
                    "
                  >
                    {link.name}
                  </span>
                  {link.name === "Login" && (
                    <svg
                      className="w-4 h-4 text-white group-hover:text-pink-400 transform group-hover:-translate-y-1 transition duration-300"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 12h14M13 5l6 7-6 7"
                      />
                    </svg>
                  )}
                  <span
                    className={`absolute bottom-0 h-0.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-full drop-shadow ${
                      isLinkActive(link)
                        ? "w-full left-0"
                        : "w-0 left-1/2 group-hover:w-full group-hover:left-0"
                    }`}
                  ></span>
                </Link>
              )}
            </li>
          ))}
        </ul>

        {/* Mobile Menu Icon */}
        <button
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className="md:hidden text-white hover:text-indigo-400"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isMobileOpen && (
        <div className="md:hidden bg-black bg-opacity-90 px-4 py-6 space-y-4">
          {navLinks.map((link, i) => (
            <div key={i}>
              {!link.submenu ? (
                <Link
                  to={link.to}
                  className="block text-white text-lg py-2"
                  onClick={() => setIsMobileOpen(false)}
                >
                  {link.name}
                </Link>
              ) : (
                <div className="space-y-2">
                  <span className="block text-white text-lg font-semibold">
                    {link.name}
                  </span>
                  <div className="pl-4 space-y-1">
                    {link.submenu.map((sublink, j) => (
                      <Link
                        key={j}
                        to={sublink.to}
                        className="block text-white text-base py-1 hover:text-pink-400"
                        onClick={() => setIsMobileOpen(false)}
                      >
                        {sublink.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </nav>
  );
};

export default function NavbarWithProvider() {
  return (
    <NavbarProvider>
      <Navbar />
    </NavbarProvider>
  );
}
