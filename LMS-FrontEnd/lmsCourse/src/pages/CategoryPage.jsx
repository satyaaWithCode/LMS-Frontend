// import React from "react";
// import { useParams } from "react-router-dom";
// import { hero1 } from "../data/appData";
// import Footer from "../components/Footer";

// const CategoryPage = () => {   // based on url it will find 
//   const { categorySlug } = useParams();

//   const category = hero1.categories.find(
//     (c) => c.slug === categorySlug
//   );

//   if (!category) {
//     return (
//       <div className="py-20 text-center text-red-600 text-xl font-bold">
//         Category Not Found
//       </div>
//     );
//   }

// return (
//   <div className="min-h-screen flex flex-col bg-gradient-to-br from-gray-50 via-purple-50 to-pink-50 overflow-hidden">
//     {/* Hero Section */}
//     <section className="relative bg-gradient-to-r from-indigo-800 via-purple-800 to-pink-700 py-24 text-white text-center overflow-hidden">
//       {/* Decorative Animated Blobs */}
//       <div className="absolute -top-20 -left-20 w-80 h-80 bg-pink-500 opacity-20 rounded-full blur-3xl animate-pulse"></div>
//       <div className="absolute top-32 right-0 w-96 h-96 bg-purple-500 opacity-20 rounded-full blur-3xl animate-ping"></div>
//       <div className="absolute bottom-[-60px] left-1/2 transform -translate-x-1/2 w-72 h-72 bg-indigo-500 opacity-30 rounded-full blur-3xl animate-pulse"></div>

//       <div className="relative z-10 max-w-4xl mx-auto px-4">
//         <h1 className="text-5xl md:text-6xl font-extrabold mb-6 bg-gradient-to-r from-yellow-300 via-pink-400 to-purple-500 text-transparent bg-clip-text drop-shadow-2xl">
//           {category.heroText}
//         </h1>
//         <p className="text-xl md:text-2xl opacity-90 leading-relaxed">
//           {category.description}
//         </p>
//       </div>
//     </section>

//     {/* Main Content */}
//     <main className="flex-grow max-w-5xl mx-auto px-6 py-20">
//       <h2 className="text-4xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 drop-shadow-xl">
//         About {category.name}
//       </h2>
//       <p className="text-gray-700 mb-12 text-lg leading-relaxed">
//         {category.description}
//       </p>

//       <div className="bg-white/30 backdrop-blur-2xl border border-white/10 rounded-3xl shadow-2xl p-10 transition hover:shadow-3xl hover:-translate-y-2 duration-300">
//         <h3 className="text-3xl font-semibold mb-5 text-purple-700 drop-shadow-md">
//           What you'll learn:
//         </h3>
//         <ul className="space-y-4 text-gray-800 text-lg mb-8">
//           <li className="flex items-start gap-3 hover:text-purple-600 transition duration-300">
//             <span className="text-purple-500">
//               <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
//               </svg>
//             </span>
//             <span>{category.additionalInfo}</span>
//           </li>
//           <li className="flex items-start gap-3 hover:text-purple-600 transition duration-300">
//             <span className="text-purple-500">
//               <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
//               </svg>
//             </span>
//             <span>Hands-on projects guided by mentors.</span>
//           </li>
//           <li className="flex items-start gap-3 hover:text-purple-600 transition duration-300">
//             <span className="text-purple-500">
//               <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
//               </svg>
//             </span>
//             <span>Career support and guidance.</span>
//           </li>
//           <li className="flex items-start gap-3 hover:text-purple-600 transition duration-300">
//             <span className="text-purple-500">
//               <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
//               </svg>
//             </span>
//             <span>Access to community and resources.</span>
//           </li>
//         </ul>

//         {/* Buy Now Button */}
//         <div className="text-center">
//           <button
//             onClick={() => alert(`Redirecting to buy ${category.name}`)}
//             className="mt-6 inline-block bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 text-white font-semibold text-lg px-8 py-3 rounded-full shadow-md hover:from-purple-700 hover:to-pink-600 transform hover:scale-105 transition-all duration-300"
//           >
//             Buy Now
//           </button>
//         </div>
//       </div>
//     </main>

//     <Footer />
//   </div>
// );


// };

// export default CategoryPage;





import React from "react";
import { useParams } from "react-router-dom";
import { hero1 } from "../data/appData";
import Footer from "../components/Footer";
import api4Video from "../assets/api4.mp4"; 

const CategoryPage = () => {
  const { categorySlug } = useParams();

  const category = hero1.categories.find(
    (c) => c.slug === categorySlug
  );

  if (!category) {
    return (
      <div className="py-20 text-center text-red-600 text-xl font-bold">
        Category Not Found
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-gray-50 via-purple-50 to-pink-50 overflow-hidden">
      {/* Hero Section with video background */}
      <section className="relative w-full h-[500px] md:h-[500px] overflow-hidden text-white text-center">
        {/* Video background */}
        <video
          src={api4Video}
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover brightness-50"
        ></video>

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-800 via-purple-800 to-pink-700 opacity-70 mix-blend-multiply"></div>

        {/* Decorative Animated Blobs */}
        <div className="absolute -top-20 -left-20 w-80 h-80 bg-pink-500 opacity-20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-32 right-0 w-96 h-96 bg-purple-500 opacity-20 rounded-full blur-3xl animate-ping"></div>
        <div className="absolute bottom-[-60px] left-1/2 transform -translate-x-1/2 w-72 h-72 bg-indigo-500 opacity-30 rounded-full blur-3xl animate-pulse"></div>

        {/* Hero text */}
        <div className="relative z-10 max-w-4xl mx-auto px-4 flex flex-col justify-center h-full">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 bg-gradient-to-r from-yellow-300 via-pink-400 to-purple-500 text-transparent bg-clip-text drop-shadow-2xl">
            {category.heroText}
          </h1>
          <p className="text-xl md:text-2xl opacity-90 leading-relaxed">
            {category.description}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <main className="flex-grow max-w-5xl mx-auto px-6 py-20">
        <h2 className="text-4xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 drop-shadow-xl">
          About {category.name}
        </h2>
        <p className="text-gray-700 mb-12 text-lg leading-relaxed">
          {category.description}
        </p>

        <div className="bg-white/30 backdrop-blur-2xl border border-white/10 rounded-3xl shadow-2xl p-10 transition hover:shadow-3xl hover:-translate-y-2 duration-300">
          <h3 className="text-3xl font-semibold mb-5 text-purple-700 drop-shadow-md">
            What you'll learn:
          </h3>
          <ul className="space-y-4 text-gray-800 text-lg mb-8">
            <li className="flex items-start gap-3 hover:text-purple-600 transition duration-300">
              <span className="text-purple-500">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </span>
              <span>{category.additionalInfo}</span>
            </li>
            <li className="flex items-start gap-3 hover:text-purple-600 transition duration-300">
              <span className="text-purple-500">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </span>
              <span>Hands-on projects guided by mentors.</span>
            </li>
            <li className="flex items-start gap-3 hover:text-purple-600 transition duration-300">
              <span className="text-purple-500">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </span>
              <span>Career support and guidance.</span>
            </li>
            <li className="flex items-start gap-3 hover:text-purple-600 transition duration-300">
              <span className="text-purple-500">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </span>
              <span>Access to community and resources.</span>
            </li>
          </ul>

          {/* Buy Now Button */}
          <div className="text-center">
            <button
              onClick={() => alert(`Redirecting to buy ${category.name}`)}
              className="mt-6 inline-block bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 text-white font-semibold text-lg px-8 py-3 rounded-full shadow-md hover:from-purple-700 hover:to-pink-600 transform hover:scale-105 transition-all duration-300"
            >
              Buy Now
            </button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default CategoryPage;
