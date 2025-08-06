
// export default function Logo() {
//   return (
//     <div className="flex items-center gap-3 group cursor-pointer">
//       {/* Icon Circle */}
//       <div className="relative w-12 h-12 rounded-full bg-gradient-to-tr from-indigo-600 to-green-400 shadow-lg group-hover:scale-110 transition duration-300 ease-out overflow-hidden">
//         {/* Star shape (spark-like) */}
//         <svg
//           viewBox="0 0 24 24"
//           className="absolute inset-0 m-auto w-10 h-10 text-white opacity-30"
//           fill="currentColor"
//         >
//           <path d="M12 2 L14.09 8.26 L21 9.27 L16 14.14 L17.91 21.02 L12 17.77 L6.09 21.02 L8 14.14 L3 9.27 L9.91 8.26 Z" />
//         </svg>

//         {/* Letters "CD" centered */}
//         <span className="absolute inset-0 flex items-center justify-center text-white font-extrabold text-sm tracking-widest">
//           CD
//         </span>

//         {/* Glow Ring on hover */}
//         <span className="absolute -inset-1 rounded-full border-2 border-green-300 opacity-0 group-hover:opacity-100 transition duration-300"></span>
//       </div>

//       {/* Logo Text */}
//       <h1 className="text-2xl font-extrabold tracking-tight">
//         <span className="text-indigo-600 group-hover:text-indigo-700 transition duration-300">
//           code
//         </span>
//         <span
//           className="ml-1 bg-gradient-to-r from-green-400 to-teal-500 bg-clip-text text-transparent
//             group-hover:from-green-500 group-hover:to-teal-600"
//         >
//           Bloom
//         </span>
//       </h1>
//     </div>
//   );
// }






import { createContext, useContext } from "react";

// ---------------------------------------
// CONTEXT declared INSIDE THIS FILE
// ---------------------------------------

const LogoContext = createContext();

const LogoProvider = ({ children }) => {
  const value = {
    brand: {
      iconLetters: "CD",
      firstWord: "code",
      secondWord: "Bloom",
      firstColor: "text-indigo-600",
      firstHoverColor: "text-indigo-700",
      secondGradient: "from-green-400 to-teal-500",
      secondHoverGradient: "from-green-500 to-teal-600"
    }
  };

  return (
    <LogoContext.Provider value={value}>
      {children}
    </LogoContext.Provider>
  );
};

const useLogo = () => useContext(LogoContext);

// ---------------------------------------
// COMPONENT USING CONTEXT
// ---------------------------------------

function Logo() {
  const { brand } = useLogo();

  return (
    <div className="flex items-center gap-3 group cursor-pointer">
      {/* Icon Circle */}
      <div className="relative w-12 h-12 rounded-full bg-gradient-to-tr from-indigo-600 to-green-400 shadow-lg group-hover:scale-110 transition duration-300 ease-out overflow-hidden">
        {/* Star shape (spark-like) */}
        <svg
          viewBox="0 0 24 24"
          className="absolute inset-0 m-auto w-10 h-10 text-white opacity-30"
          fill="currentColor"
        >
          <path d="M12 2 L14.09 8.26 L21 9.27 L16 14.14 L17.91 21.02 L12 17.77 L6.09 21.02 L8 14.14 L3 9.27 L9.91 8.26 Z" />
        </svg>

        {/* Letters centered */}
        <span className="absolute inset-0 flex items-center justify-center text-white font-extrabold text-sm tracking-widest">
          {brand.iconLetters}
        </span>

        {/* Glow Ring on hover */}
        <span className="absolute -inset-1 rounded-full border-2 border-green-300 opacity-0 group-hover:opacity-100 transition duration-300"></span>
      </div>

      {/* Logo Text */}
      <h1 className="text-2xl font-extrabold tracking-tight">
        <span
          className={`${brand.firstColor} group-hover:${brand.firstHoverColor} transition duration-300`}
        >
          {brand.firstWord}
        </span>
        <span
          className={`ml-1 bg-gradient-to-r ${brand.secondGradient} bg-clip-text text-transparent group-hover:${brand.secondHoverGradient}`}
        >
          {brand.secondWord}
        </span>
      </h1>
    </div>
  );
}

// ---------------------------------------
// WRAP THE COMPONENT WITH PROVIDER
// ---------------------------------------

export default function LogoWithContext() {
  return (
    <LogoProvider>
      <Logo />
    </LogoProvider>
  );
}
