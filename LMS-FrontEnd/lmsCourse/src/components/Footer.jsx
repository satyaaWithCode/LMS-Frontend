


// import { FaLinkedin, FaYoutube, FaTwitter } from "react-icons/fa";

// const Footer = () => {
//   return (
//     <footer className="relative overflow-hidden bg-gradient-to-r from-gray-800 via-gray-900 to-black text-gray-300 py-10 mt-16">
      
//       {/* Decorative background text */}
//       <span className="absolute inset-0 flex justify-center items-center text-[20vw] md:text-[15vw] font-extrabold text-gray-500 opacity-5 pointer-events-none select-none whitespace-nowrap">
//         Code Bloom
//       </span>

//       <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
        
//         {/* Logo / Brand */}
//         <div>
//           <h3 className="text-2xl font-bold text-white mb-2">Code Bloom</h3>
//           <p className="text-sm text-gray-400">
//             Elevate your skills and grow your career with our mentor-led programs.
//           </p>
//         </div>
        
//         {/* Quick Links */}
//         <div>
//           <h4 className="text-lg font-semibold text-white mb-3">Quick Links</h4>
//           <ul className="space-y-2">
//             <li>
//               <a href="#" className="hover:text-indigo-400 transition-colors duration-300">
//                 Home
//               </a>
//             </li>
//             <li>
//               <a href="#" className="hover:text-indigo-400 transition-colors duration-300">
//                 Courses
//               </a>
//             </li>
//             <li>
//               <a href="#" className="hover:text-indigo-400 transition-colors duration-300">
//                 About
//               </a>
//             </li>
//             <li>
//               <a href="#" className="hover:text-indigo-400 transition-colors duration-300">
//                 Contact
//               </a>
//             </li>
//           </ul>
//         </div>
        
//         {/* Contact & Social */}
//         <div>
//           <h4 className="text-lg font-semibold text-white mb-3">Contact Us</h4>
//           <p className="text-sm text-gray-400 mb-4">
//             support@codebloom.com
//           </p>
//           <div className="flex justify-center md:justify-start gap-4">
//             <a href="#" className="text-gray-400 hover:text-indigo-400 transition-colors duration-300">
//               <FaLinkedin size={20} />
//             </a>
//             <a href="#" className="text-gray-400 hover:text-indigo-400 transition-colors duration-300">
//               <FaYoutube size={20} />
//             </a>
//             <a href="#" className="text-gray-400 hover:text-indigo-400 transition-colors duration-300">
//               <FaTwitter size={20} />
//             </a>
//           </div>
//         </div>
//       </div>

//       <div className="relative z-10 mt-8 border-t border-gray-700 pt-4 text-center text-gray-500 text-sm">
//         © 2025 Code Bloom. All rights reserved.
//       </div>
//     </footer>
//   );
// };

// export default Footer;





import { createContext, useContext } from "react";
import { FaLinkedin, FaYoutube, FaTwitter } from "react-icons/fa";

// Create context right here:
const FooterContext = createContext({
  email: "support@codebloom.com",
  links: ["Home", "Courses", "About", "Contact"],
  social: ["linkedin", "youtube", "twitter"]
});

const FooterProvider = ({ children }) => {
  const footerData = {
    email: "support@codebloom.com",
    links: ["Home", "Courses", "About", "Contact"],
    social: ["linkedin", "youtube", "twitter"],
  };

  return (
    <FooterContext.Provider value={footerData}>
      {children}
    </FooterContext.Provider>
  );
};

const useFooter = () => useContext(FooterContext);

const Footer = () => {
  const { email, links, social } = useFooter();

  const renderIcon = (platform) => {
    const commonClass =
      "text-gray-400 hover:text-indigo-400 transition-colors duration-300";

    switch (platform) {
      case "linkedin":
        return <a href="#" className={commonClass}><FaLinkedin size={20} /></a>;
      case "youtube":
        return <a href="#" className={commonClass}><FaYoutube size={20} /></a>;
      case "twitter":
        return <a href="#" className={commonClass}><FaTwitter size={20} /></a>;
      default:
        return null;
    }
  };

  return (
    <footer className="relative overflow-hidden bg-gradient-to-r from-gray-800 via-gray-900 to-black text-gray-300 py-10 mt-0">
      {/* Decorative background text */}
      <span className="absolute inset-0 flex justify-center items-center text-[20vw] md:text-[15vw] font-extrabold text-gray-500 opacity-5 pointer-events-none select-none whitespace-nowrap">
        Code Bloom
      </span>

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
        {/* Logo / Brand */}
        <div>
          <h3 className="text-2xl font-bold text-white mb-2">Code Bloom</h3>
          <p className="text-sm text-gray-400">
            Elevate your skills and grow your career with our mentor-led programs.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-3">Quick Links</h4>
          <ul className="space-y-2">
            {links.map((link, i) => (
              <li key={i}>
                <a href="#" className="hover:text-indigo-400 transition-colors duration-300">
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact & Social */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-3">Contact Us</h4>
          <p className="text-sm text-gray-400 mb-4">{email}</p>
          <div className="flex justify-center md:justify-start gap-4">
            {social.map((s, i) => (
              <span key={i}>{renderIcon(s)}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="relative z-10 mt-8 border-t border-gray-700 pt-4 text-center text-gray-500 text-sm">
        © 2025 Code Bloom. All rights reserved.
      </div>
    </footer>
  );
};

// Wrap the component with Provider
const FooterWithContext = () => {
  return (
    <FooterProvider>
      <Footer />
    </FooterProvider>
  );
};

export default FooterWithContext;
