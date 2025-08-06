


// import { testimonials } from "../data/appData";
// import { ChatBubbleOvalLeftEllipsisIcon } from "@heroicons/react/24/solid";

// const TestimonialsSection = () => {
//   return (
//     <section className="relative py-20 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 text-center overflow-hidden">
//       {/* Decorative background watermark text */}
//       <span className="absolute inset-0 flex justify-center items-center text-[15vw] font-extrabold text-gray-500 opacity-10 pointer-events-none select-none whitespace-nowrap">
//         C o d e B l o om
//       </span>

//       {/* Heading */}
//       <h2 className="text-3xl md:text-4xl font-extrabold text-gray-800 mb-12 relative inline-block">
//         <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-indigo-500 to-green-500">
//           Hear from our Students
//         </span>
//         <span className="absolute bottom-0 left-1/2 w-24 h-1 bg-gradient-to-r from-purple-600 to-green-400 transform -translate-x-1/2 rounded-full"></span>
//       </h2>

//       {/* Cards */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 px-6 max-w-7xl mx-auto relative z-10">
//         {testimonials.map((t, i) => (
//           <div
//             key={i}
//             className="relative bg-white/70 backdrop-blur-xl rounded-2xl shadow-md p-6 pt-14 border border-gray-100 hover:shadow-xl transition-transform duration-300 hover:-translate-y-2"
//           >
//             {/* Decorative quote icon */}
//             <ChatBubbleOvalLeftEllipsisIcon className="w-12 h-12 text-indigo-100 absolute top-4 left-4" />

//             {/* Avatar */}
//             <div className="absolute -top-8 left-1/2 transform -translate-x-1/2">
//               <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-green-500 text-white rounded-full flex items-center justify-center text-xl font-bold shadow-lg">
//                 {t.name
//                   .split(" ")
//                   .map((n) => n[0])
//                   .join("")
//                   .substring(0, 2)
//                   .toUpperCase()}
//               </div>
//             </div>

//             <blockquote className="italic text-gray-600 text-base leading-relaxed mb-4 mt-6">
//               “{t.quote}”
//             </blockquote>
//             <p className="font-semibold text-gray-800">
//               {t.name}
//               <br />
//               <span className="text-indigo-500 text-sm font-medium">
//                 {t.role}
//               </span>
//             </p>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default TestimonialsSection;





import React, { createContext, useContext } from "react";
import { testimonials } from "../data/appData";
import { ChatBubbleOvalLeftEllipsisIcon } from "@heroicons/react/24/solid";

// 1. Create Context
const TestimonialsContext = createContext();

// 2. Provider component
const TestimonialsProvider = ({ children }) => {
  return (
    <TestimonialsContext.Provider value={{ testimonials }}>
      {children}
    </TestimonialsContext.Provider>
  );
};

// 3. Component that consumes the context
const TestimonialsSection = () => {
  const { testimonials } = useContext(TestimonialsContext);

  return (
    <section className="relative py-20 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 text-center overflow-hidden">
      {/* Decorative background watermark text */}
      <span className="absolute inset-0 flex justify-center items-center text-[15vw] font-extrabold text-gray-500 opacity-10 pointer-events-none select-none whitespace-nowrap">
        C o d e B l o o M
      </span>

      {/* Heading */}
      <h2 className="text-3xl md:text-4xl font-extrabold text-gray-800 mb-12 relative inline-block">
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-indigo-500 to-green-500">
          Hear from our Students
        </span>
        <span className="absolute bottom-0 left-1/2 w-24 h-1 bg-gradient-to-r from-purple-600 to-green-400 transform -translate-x-1/2 rounded-full"></span>
      </h2>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 px-6 max-w-7xl mx-auto relative z-10">
        {testimonials.map((t, i) => (
          <div
            key={i}
            className="relative bg-white/70 backdrop-blur-xl rounded-2xl shadow-md p-6 pt-14 border border-gray-100 hover:shadow-xl transition-transform duration-300 hover:-translate-y-2"
          >
            {/* Decorative quote icon */}
            <ChatBubbleOvalLeftEllipsisIcon className="w-12 h-12 text-indigo-100 absolute top-4 left-4" />

            {/* Avatar */}
            <div className="absolute -top-8 left-1/2 transform -translate-x-1/2">
              <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-green-500 text-white rounded-full flex items-center justify-center text-xl font-bold shadow-lg">
                {t.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")
                  .substring(0, 2)
                  .toUpperCase()}
              </div>
            </div>

            <blockquote className="italic text-gray-600 text-base leading-relaxed mb-4 mt-6">
              “{t.quote}”
            </blockquote>
            <p className="font-semibold text-gray-800">
              {t.name}
              <br />
              <span className="text-indigo-500 text-sm font-medium">
                {t.role}
              </span>
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

// Export wrapped in provider
const TestimonialsSectionWithProvider = () => (
  <TestimonialsProvider>
    <TestimonialsSection />
  </TestimonialsProvider>
);

export default TestimonialsSectionWithProvider;
