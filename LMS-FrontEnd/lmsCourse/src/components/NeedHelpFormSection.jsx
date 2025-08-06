



// import helpImage from "../assets/help.jpg";

// const NeedHelpFormSection = () => {
//   return (
//     <section className="py-20 bg-gradient-to-br from-indigo-50 via-white to-indigo-100 text-center relative overflow-hidden">
//       {/* Decorative heading */}
//       <h2 className="text-3xl md:text-4xl font-extrabold mb-10 relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-500 to-green-400">
//         Need Help?
//         <span className="block w-24 h-1 bg-gradient-to-r from-indigo-600 via-purple-500 to-green-400 mt-2 mx-auto rounded-full"></span>
//       </h2>

//       {/* Content Wrapper */}
//       <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 items-center px-4">
        
//         {/* Image Side */}
//         <div className="relative group">
//           <img
//             src={helpImage}
//             alt="Need Help"
//             className="rounded-3xl shadow-2xl w-full h-auto object-cover transform group-hover:scale-105 transition duration-500"
//           />
//           {/* Decorative overlay effect */}
//           <div className="absolute inset-0 bg-gradient-to-tr from-purple-500 via-transparent to-indigo-500 opacity-20 rounded-3xl pointer-events-none"></div>
//         </div>

//         {/* Form Side */}
//         <div className="bg-white/30 backdrop-blur-lg border border-white/40 shadow-xl rounded-2xl p-8 space-y-6">
//           <input
//             type="text"
//             placeholder="Your Background"
//             className="w-full p-3 rounded border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none placeholder-gray-500 bg-white/70 backdrop-blur-md"
//           />
//           <input
//             type="text"
//             placeholder="Course Interested In"
//             className="w-full p-3 rounded border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none placeholder-gray-500 bg-white/70 backdrop-blur-md"
//           />
//           <button className="w-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white py-3 rounded font-bold hover:from-indigo-600 hover:to-purple-600 transition duration-300 shadow">
//             Submit
//           </button>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default NeedHelpFormSection;



import React, { createContext, useContext, useState } from "react";
import helpImage from "../assets/help.jpg";

// Create Context
const FormContext = createContext();

// Provider Component
const FormProvider = ({ children }) => {
  const [background, setBackground] = useState("");
  const [course, setCourse] = useState("");

  return (
    <FormContext.Provider value={{ background, setBackground, course, setCourse }}>
      {children}
    </FormContext.Provider>
  );
};

// Main Component using the Context
const NeedHelpFormSection = () => {
  const { background, setBackground, course, setCourse } = useContext(FormContext);

  return (
    <section className="py-20 bg-gradient-to-br from-indigo-50 via-white to-indigo-100 text-center relative overflow-hidden">
      {/* Decorative heading */}
      <h2 className="text-3xl md:text-4xl font-extrabold mb-10 relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-500 to-green-400">
        Need Help?
        <span className="block w-24 h-1 bg-gradient-to-r from-indigo-600 via-purple-500 to-green-400 mt-2 mx-auto rounded-full"></span>
      </h2>

      {/* Content Wrapper */}
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 items-center px-4">
        {/* Image Side */}
        <div className="relative group">
          <img
            src={helpImage}
            alt="Need Help"
            className="rounded-3xl shadow-2xl w-full h-auto object-cover transform group-hover:scale-105 transition duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-purple-500 via-transparent to-indigo-500 opacity-20 rounded-3xl pointer-events-none"></div>
        </div>

        {/* Form Side */}
        <div className="bg-white/30 backdrop-blur-lg border border-white/40 shadow-xl rounded-2xl p-8 space-y-6">
          <input
            type="text"
            placeholder="Your Background"
            value={background}
            onChange={(e) => setBackground(e.target.value)}
            className="w-full p-3 rounded border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none placeholder-gray-500 bg-white/70 backdrop-blur-md"
          />
          <input
            type="text"
            placeholder="Course Interested In"
            value={course}
            onChange={(e) => setCourse(e.target.value)}
            className="w-full p-3 rounded border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none placeholder-gray-500 bg-white/70 backdrop-blur-md"
          />
          <button className="w-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white py-3 rounded font-bold hover:from-indigo-600 hover:to-purple-600 transition duration-300 shadow">
            Submit
          </button>
        </div>
      </div>
    </section>
  );
};

// Wrap with Provider before export
const NeedHelpFormSectionWithContext = () => (
  <FormProvider>
    <NeedHelpFormSection />
  </FormProvider>
);

export default NeedHelpFormSectionWithContext;
