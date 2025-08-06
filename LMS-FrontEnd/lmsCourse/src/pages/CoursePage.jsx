

// import React from "react";

// const CoursePage = () => {
//   const masterclasses = [
//     {
//       title: "Roadmap to Becoming a Full Stack Developer",
//       date: "Saturday, 5 Jul, 2025",
//       time: "6:00pm to 8:00pm",
//       status: "Registration Closed",
//     },
//     {
//       title: "Roadmap to Becoming UI UX Designer in 2025",
//       date: "Sunday, 6 Jul, 2025",
//       time: "11:00am to 1:00pm",
//       status: "Register Now",
//     },
//     {
//       title: "Introduction to Data Science: Roadmap & Career Paths",
//       date: "Sunday, 6 Jul, 2025",
//       time: "11:00am to 1:00pm",
//       status: "Register Now",
//     },
//     {
//       title: "Future of SEO: Top 5 SEO Trends in 2025 & 2026",
//       date: "Sunday, 6 Jul, 2025",
//       time: "12:00pm to 1:00pm",
//       status: "Register Now",
//     },
//     {
//       title: "DevOps Bootstart: Roadmap & Career Launch in 2025",
//       date: "Sunday, 6 Jul, 2025",
//       time: "1:00pm to 3:00pm",
//       status: "Register Now",
//     },
//     {
//       title: "Data Analysis Masterplan: Roles, Tools & Roadmap",
//       date: "Sunday, 6 Jul, 2025",
//       time: "3:00pm to 5:00pm",
//       status: "Register Now",
//     },
//     {
//       title: "How AI/ML is Creating ₹20–₹30 LPA Career Breakthroughs",
//       date: "Friday, 11 Jul, 2025",
//       time: "4:00pm to 5:00pm",
//       status: "Register Now",
//     },
//     {
//       title:
//         "Why an MBA with AI Skills Is the Smartest Career Move You Can Make in 2025",
//       date: "Saturday, 12 Jul, 2025",
//       time: "4:00pm to 5:00pm",
//       status: "Register Now",
//     },
//   ];

//   const previousMasterclasses = [
//     {
//       title: "How to Start a Career in Private Sector Banks?",
//       date: "Saturday, 28 Jun, 2025",
//       time: "1:00pm to 2:00pm",
//       status: "Registration Closed",
//     },
//     {
//       title: "How to Start Your Career in Finance?",
//       date: "Saturday, 28 Jun, 2025",
//       time: "12:00pm to 1:00pm",
//       status: "Registration Closed",
//     },
//     {
//       title: "Blogging with Google AdSense: Making Your First $500",
//       date: "Thursday, 26 Jun, 2025",
//       time: "7:30pm to 9:30pm",
//       status: "Registration Closed",
//     },
//     {
//       title: "Finance Without CA/MBA Is It Possible?",
//       date: "Saturday, 14 Jun, 2025",
//       time: "12:00pm to 1:00pm",
//       status: "Registration Closed",
//     },
//     {
//       title: "Roadmap for a successful career in Accounting & Taxation",
//       date: "Saturday, 17 May, 2025",
//       time: "12:00pm to 1:00pm",
//       status: "Registration Closed",
//     },
//   ];

//   return (
//     <>
//       {/* Hero Section */}
//       <section className="relative overflow-hidden py-20 bg-gradient-to-r from-indigo-900 via-purple-800 to-indigo-700 text-white text-center">
//         <div className="max-w-4xl mx-auto px-4">
//           <h1 className="text-5xl font-extrabold mb-4 drop-shadow-lg">
//             Get Mentored By Top Experts
//           </h1>
//           <p className="text-lg opacity-80">
//             Learn From Industry Leaders And Elevate Your Skills to New Heights
//           </p>
//         </div>
//         <span className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></span>
//       </section>

//       {/* Perks Section */}
//       <section className="py-16 max-w-6xl mx-auto text-center">
//         <h2 className="text-3xl font-bold mb-10 text-gray-800">
//           Perks of Masterclass
//         </h2>
//         <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
//           {[
//             { icon: "/icons/certificate.svg", label: "Certificate" },
//             { icon: "/icons/top_mentors.svg", label: "Top Mentors" },
//             { icon: "/icons/live_class.svg", label: "Live Class" },
//             { icon: "/icons/study_material.svg", label: "Study Material" },
//           ].map((perk, i) => (
//             <div
//               key={i}
//               className="bg-white p-6 rounded-lg shadow hover:shadow-xl transition transform hover:-translate-y-2"
//             >
//               <img
//                 src={perk.icon}
//                 alt={perk.label}
//                 className="w-14 h-14 mx-auto mb-4"
//               />
//               <p className="text-lg font-semibold text-gray-700">
//                 {perk.label}
//               </p>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* Upcoming Masterclasses */}
//       <section className="py-16 max-w-6xl mx-auto">
//         <h2 className="text-3xl font-bold mb-8 text-gray-800">
//           Upcoming Masterclasses
//         </h2>
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//           {masterclasses.map((item, i) => (
//             <div
//               key={i}
//               className="bg-gradient-to-br from-white to-indigo-50 border border-gray-200 rounded-lg p-6 shadow hover:shadow-2xl transition"
//             >
//               <h3 className="text-xl font-bold mb-2 text-indigo-700">
//                 {item.title}
//               </h3>
//               <p className="text-gray-600 mb-1">{item.date}</p>
//               <p className="text-gray-600 mb-4">{item.time}</p>
//               <button
//                 disabled={item.status === "Registration Closed"}
//                 className={`${
//                   item.status === "Registration Closed"
//                     ? "bg-gray-400 cursor-not-allowed"
//                     : "bg-indigo-600 hover:bg-indigo-700"
//                 } text-white px-4 py-2 rounded font-semibold transition`}
//               >
//                 {item.status}
//               </button>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* Previous Masterclasses */}
//       <section className="py-16 max-w-6xl mx-auto">
//         <h2 className="text-3xl font-bold mb-8 text-gray-800">
//           Previous Masterclasses
//         </h2>
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//           {previousMasterclasses.map((item, i) => (
//             <div
//               key={i}
//               className="bg-white border border-gray-200 rounded-lg p-6 shadow hover:shadow-2xl transition"
//             >
//               <h3 className="text-xl font-bold mb-2 text-gray-800">
//                 {item.title}
//               </h3>
//               <p className="text-gray-600 mb-1">{item.date}</p>
//               <p className="text-gray-600 mb-4">{item.time}</p>
//               <button
//                 className="bg-gray-400 text-white px-4 py-2 rounded font-semibold cursor-not-allowed"
//                 disabled
//               >
//                 {item.status}
//               </button>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* Footer */}
//       <footer className="bg-gray-900 text-gray-300 py-12">
//         <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 px-4">
//           <div>
//             <h3 className="text-xl font-bold mb-4 text-white">
//               Code Bloom
//             </h3>
//             <p className="text-gray-400">
//               Elevate your skills! Seamlessly blend technology & business for
//               a future full of endless possibilities.
//             </p>
//             <p className="mt-4 text-gray-400">
//               Contact Us: +91 7349432553
//               <br />
//               17th floor Tower A, Brigade Signature Towers, Bengaluru,
//               Karnataka 562129.
//               <br />
//               Email: support@pwskills.com
//             </p>
//           </div>
//           <div>
//             <h4 className="text-lg font-bold mb-4 text-white">
//               Company
//             </h4>
//             <ul className="space-y-2 text-gray-400">
//               <li className="hover:text-white cursor-pointer">About us</li>
//               <li className="hover:text-white cursor-pointer">Contact us</li>
//               <li className="hover:text-white cursor-pointer">FAQ</li>
//               <li className="hover:text-white cursor-pointer">Blog</li>
//               <li className="hover:text-white cursor-pointer">Career Services</li>
//             </ul>
//           </div>
//           <div>
//             <h4 className="text-lg font-bold mb-4 text-white">
//               Categories
//             </h4>
//             <ul className="space-y-2 text-gray-400">
//               <li className="hover:text-white cursor-pointer">
//                 Data Science & Analytics
//               </li>
//               <li className="hover:text-white cursor-pointer">
//                 Software Development Courses
//               </li>
//               <li className="hover:text-white cursor-pointer">
//                 Digital Marketing With AI
//               </li>
//               <li className="hover:text-white cursor-pointer">
//                 Banking & Finance
//               </li>
//               <li className="hover:text-white cursor-pointer">
//                 Programming Courses
//               </li>
//               <li className="hover:text-white cursor-pointer">
//                 Cybersecurity Courses
//               </li>
//               <li className="hover:text-white cursor-pointer">
//                 Product Management with AI
//               </li>
//             </ul>
//           </div>
//         </div>
//         <div className="text-center text-gray-500 mt-8 text-sm">
//           © 2024 Code Bloom. All rights reserved.
//         </div>
//       </footer>
//     </>
//   );
// };

// export default CoursePage;



import React from "react";
import api3Video from "../assets/api3.mp4";

import certificateImg from "../assets/c.jpg";
import mentorsImg from "../assets/c1.jpg";
import liveClassImg from "../assets/c3.jpg";
import studyMaterialImg from "../assets/c5.jpg";

const CoursePage = () => {
  const masterclasses = [
    {
      title: "Roadmap to Becoming a Full Stack Developer",
      date: "Saturday, 5 Jul, 2025",
      time: "6:00pm to 8:00pm",
      status: "Registration Closed",
    },
    {
      title: "Roadmap to Becoming UI UX Designer in 2025",
      date: "Sunday, 6 Jul, 2025",
      time: "11:00am to 1:00pm",
      status: "Register Now",
    },
    {
      title: "Introduction to Data Science: Roadmap & Career Paths",
      date: "Sunday, 6 Jul, 2025",
      time: "11:00am to 1:00pm",
      status: "Register Now",
    },
    {
      title: "Future of SEO: Top 5 SEO Trends in 2025 & 2026",
      date: "Sunday, 6 Jul, 2025",
      time: "12:00pm to 1:00pm",
      status: "Register Now",
    },
    {
      title: "DevOps Bootstart: Roadmap & Career Launch in 2025",
      date: "Sunday, 6 Jul, 2025",
      time: "1:00pm to 3:00pm",
      status: "Register Now",
    },
    {
      title: "Data Analysis Masterplan: Roles, Tools & Roadmap",
      date: "Sunday, 6 Jul, 2025",
      time: "3:00pm to 5:00pm",
      status: "Register Now",
    },
    {
      title: "How AI/ML is Creating ₹20–₹30 LPA Career Breakthroughs",
      date: "Friday, 11 Jul, 2025",
      time: "4:00pm to 5:00pm",
      status: "Register Now",
    },
    {
      title:
        "Why an MBA with AI Skills Is the Smartest Career Move You Can Make in 2025",
      date: "Saturday, 12 Jul, 2025",
      time: "4:00pm to 5:00pm",
      status: "Register Now",
    },
  ];

  const previousMasterclasses = [
    {
      title: "How to Start a Career in Private Sector Banks?",
      date: "Saturday, 28 Jun, 2025",
      time: "1:00pm to 2:00pm",
      status: "Registration Closed",
    },
    {
      title: "How to Start Your Career in Finance?",
      date: "Saturday, 28 Jun, 2025",
      time: "12:00pm to 1:00pm",
      status: "Registration Closed",
    },
    {
      title: "Blogging with Google AdSense: Making Your First $500",
      date: "Thursday, 26 Jun, 2025",
      time: "7:30pm to 9:30pm",
      status: "Registration Closed",
    },
    {
      title: "Finance Without CA/MBA Is It Possible?",
      date: "Saturday, 14 Jun, 2025",
      time: "12:00pm to 1:00pm",
      status: "Registration Closed",
    },
    {
      title: "Roadmap for a successful career in Accounting & Taxation",
      date: "Saturday, 17 May, 2025",
      time: "12:00pm to 1:00pm",
      status: "Registration Closed",
    },
  ];

  return (
    <>
      {/* HERO SECTION with Video */}
      <section className="relative w-full h-[500px] md:h-[500px] overflow-hidden text-white text-center">
        {/* Video background */}
        <video
          src={api3Video}
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover brightness-50"
        ></video>

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-900 via-purple-800 to-indigo-700 opacity-70 mix-blend-multiply"></div>

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-center items-center h-full px-4">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 drop-shadow-lg">
            Get Mentored By Top Experts
          </h1>
          <p className="text-lg md:text-xl opacity-90 max-w-2xl">
            Learn From Industry Leaders And Elevate Your Skills to New Heights
          </p>
        </div>
      </section>

      {/* Perks Section */}

    {/* Perks Section */}
<section className="py-16 px-4 relative overflow-hidden bg-gradient-to-r from-violet-50 via-pink-50 to-indigo-50">
  {/* Decorative blobs */}
  <div className="absolute top-0 right-0 w-72 h-72 bg-purple-300 opacity-20 rounded-full blur-3xl"></div>
  <div className="absolute bottom-0 left-0 w-96 h-96 bg-pink-300 opacity-20 rounded-full blur-3xl"></div>

  <h2 className="text-4xl font-extrabold mb-12 text-center text-gray-800 relative z-10">
    Perks of Masterclass
  </h2>

  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 max-w-6xl mx-auto relative z-10">
    {[
      { img: certificateImg, label: "Certificate" },
      { img: mentorsImg, label: "Top Mentors" },
      { img: liveClassImg, label: "Live Class" },
      { img: studyMaterialImg, label: "Study Material" },
    ].map((perk, i) => (
      <div
        key={i}
        className="group bg-white/20 border border-white/30 backdrop-blur-md p-6 rounded-2xl shadow-lg transition-transform transform hover:-translate-y-3 hover:scale-105 hover:shadow-2xl hover:border-indigo-400 hover:bg-white/30 relative overflow-hidden"
      >
        {/* Decorative gradient border glow */}
        <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition duration-300 bg-gradient-to-tr from-purple-400 via-pink-300 to-indigo-400 blur-lg"></div>

        <div className="relative z-10 flex flex-col items-center">
          <img
            src={perk.img}
            alt={perk.label}
            className="w-20 h-20 object-cover rounded-full mb-4 shadow-lg border-4 border-white group-hover:border-indigo-400 transition"
          />
          <p className="text-lg font-semibold text-gray-800 group-hover:text-indigo-700">
            {perk.label}
          </p>
        </div>
      </div>
    ))}
  </div>
</section>


      {/* Upcoming Masterclasses */}
      <section className="py-16 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-8 text-gray-800">
          Upcoming Masterclasses
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {masterclasses.map((item, i) => (
            <div
              key={i}
              className="bg-gradient-to-br from-white to-indigo-50 border border-gray-200 rounded-lg p-6 shadow hover:shadow-2xl transition"
            >
              <h3 className="text-xl font-bold mb-2 text-indigo-700">
                {item.title}
              </h3>
              <p className="text-gray-600 mb-1">{item.date}</p>
              <p className="text-gray-600 mb-4">{item.time}</p>
              <button
                disabled={item.status === "Registration Closed"}
                className={`${
                  item.status === "Registration Closed"
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-indigo-600 hover:bg-indigo-700"
                } text-white px-4 py-2 rounded font-semibold transition`}
              >
                {item.status}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Previous Masterclasses */}
      <section className="py-16 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-8 text-gray-800">
          Previous Masterclasses
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {previousMasterclasses.map((item, i) => (
            <div
              key={i}
              className="bg-white border border-gray-200 rounded-lg p-6 shadow hover:shadow-2xl transition"
            >
              <h3 className="text-xl font-bold mb-2 text-gray-800">
                {item.title}
              </h3>
              <p className="text-gray-600 mb-1">{item.date}</p>
              <p className="text-gray-600 mb-4">{item.time}</p>
              <button
                className="bg-gray-400 text-white px-4 py-2 rounded font-semibold cursor-not-allowed"
                disabled
              >
                {item.status}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="relative bg-gray-900 text-gray-300 py-12 overflow-hidden">
  {/* Watermark Text */}
  <div className="absolute inset-0 flex justify-center items-center pointer-events-none">
    <h1
      className="
        text-[130px] 
        md:text-[220px]
        font-extrabold 
        text-white/5 
        blur-sm 
        select-none 
        whitespace-nowrap
      "
    >
      Code Bloom
    </h1>
  </div>

  {/* Footer Content */}
  <div className="relative max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 px-4">
    <div>
      <h3 className="text-xl font-bold mb-4 text-white">
        Code Bloom
      </h3>
      <p className="text-gray-400">
        Elevate your skills! Seamlessly blend technology & business for
        a future full of endless possibilities.
      </p>
      <p className="mt-4 text-gray-400">
        Contact Us: +91 7349432553
        <br />
        17th floor Tower A, Brigade Signature Towers, Bengaluru,
        Karnataka 562129.
        <br />
        Email: support@pwskills.com
      </p>
    </div>
    <div>
      <h4 className="text-lg font-bold mb-4 text-white">
        Company
      </h4>
      <ul className="space-y-2 text-gray-400">
        <li className="hover:text-white cursor-pointer">About us</li>
        <li className="hover:text-white cursor-pointer">Contact us</li>
        <li className="hover:text-white cursor-pointer">FAQ</li>
        <li className="hover:text-white cursor-pointer">Blog</li>
        <li className="hover:text-white cursor-pointer">Career Services</li>
      </ul>
    </div>
    <div>
      <h4 className="text-lg font-bold mb-4 text-white">
        Categories
      </h4>
      <ul className="space-y-2 text-gray-400">
        <li className="hover:text-white cursor-pointer">
          Data Science & Analytics
        </li>
        <li className="hover:text-white cursor-pointer">
          Software Development Courses
        </li>
        <li className="hover:text-white cursor-pointer">
          Digital Marketing With AI
        </li>
        <li className="hover:text-white cursor-pointer">
          Banking & Finance
        </li>
        <li className="hover:text-white cursor-pointer">
          Programming Courses
        </li>
        <li className="hover:text-white cursor-pointer">
          Cybersecurity Courses
        </li>
        <li className="hover:text-white cursor-pointer">
          Product Management with AI
        </li>
      </ul>
    </div>
  </div>
  <div className="text-center text-gray-500 mt-8 text-sm relative">
    © 2024 Code Bloom. All rights reserved.
  </div>
</footer>

    </>
  );
};

export default CoursePage;
