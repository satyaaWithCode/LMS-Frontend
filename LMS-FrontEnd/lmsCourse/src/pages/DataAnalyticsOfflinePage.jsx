

// import React from "react";
// import { Link } from "react-router-dom";

// const DataAnalyticsOfflinePage = () => {
//   return (
//     <div className="bg-gray-50">
//       {/* HERO SECTION */}
//       <section className="bg-gradient-to-r from-indigo-900 via-purple-800 to-indigo-700 text-white py-16">
//         <div className="max-w-5xl mx-auto px-4 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
//           <div className="md:w-2/3">
//             <h1 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight drop-shadow-lg">
//               Data Analytics with Gen AI <br className="hidden md:block"/> (Offline Batch)
//             </h1>
//             <p className="text-lg md:text-xl mb-6 text-gray-200">
//               Dive into Data Analytics and unlock the potential of Excel, SQL, Python, and PowerBI.
//               Available in Lucknow, Noida, Indore, Patna, and Pune.
//             </p>
//             <div className="flex flex-wrap items-center gap-4 mb-4">
//               <span className="text-3xl font-bold text-yellow-400">₹ 45,000</span>
//               <span className="text-xs sm:text-sm bg-red-600 px-3 py-1 rounded-full font-semibold">
//                 Batch-1 Admission Closing on 15th July, Enrol Now!
//               </span>
//             </div>
//             <Link
//               to="#"
//               className="inline-block mt-4 bg-gradient-to-r from-pink-500 to-indigo-500 hover:from-indigo-500 hover:to-pink-500 text-white font-semibold py-3 px-6 rounded shadow-lg hover:scale-105 transform transition duration-300"
//             >
//               Buy Now
//             </Link>
//             <div className="mt-2 text-sm text-gray-300">* EMI Options Available</div>
//           </div>
//           <div className="md:w-1/3 flex justify-center">
//             <img
//               src="/certificate-image.png"
//               alt="Certificate"
//               className="w-64 h-auto rounded-lg shadow-2xl border-4 border-white/20 hover:scale-105 transform transition duration-300"
//             />
//           </div>
//         </div>
//       </section>

//       {/* COURSE INFO */}
//       <section className="py-12 bg-gray-100">
//         <div className="max-w-5xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
//           {[
//             { title: "Job Assistance", desc: "Program" },
//             { title: "6 Months", desc: "Duration" },
//             { title: "Virtual Live", desc: "Delivery Mode" },
//             { title: "English", desc: "Language" }
//           ].map((item, i) => (
//             <div key={i} className="p-4 bg-white rounded shadow hover:shadow-xl transition duration-300">
//               <p className="text-lg font-bold text-indigo-600">{item.title}</p>
//               <p className="text-gray-600">{item.desc}</p>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* OFFERINGS */}
//       <section className="py-16 bg-white">
//         <div className="max-w-5xl mx-auto px-4">
//           <h2 className="text-3xl font-bold mb-8 text-gray-800 text-center">
//             Exclusive Course Offerings
//           </h2>
//           <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
//             {[
//               "Industry-Oriented Curriculum",
//               "Comprehensive Learning Content",
//               "Capstone Project",
//               "Practice Exercises",
//               "Assignments and Projects",
//               "SME Support Session",
//               "Certification of Completion",
//               "Career Guidance & Interview Preparation",
//               "Email Support",
//               "Peer Networking"
//             ].map((item, i) => (
//               <li
//                 key={i}
//                 className="border border-gray-200 rounded p-4 bg-gradient-to-r from-indigo-50 via-white to-indigo-50 hover:from-pink-50 hover:to-indigo-100 transition shadow hover:shadow-lg"
//               >
//                 <span className="text-indigo-700 font-medium">{item}</span>
//               </li>
//             ))}
//           </ul>
//         </div>
//       </section>

//       {/* CURRICULUM */}
//       <section className="py-16 bg-gray-50">
//         <div className="max-w-5xl mx-auto px-4">
//           <h2 className="text-3xl font-bold mb-8 text-gray-800 text-center">
//             Course Curriculum
//           </h2>
//           <ul className="space-y-3">
//             {[
//               "Foundations of Python",
//               "Introduction to Data Analytics",
//               "Statistics",
//               "Excel",
//               "Database (SQL)",
//               "PowerBI",
//               "Tableau",
//               "Data Visualization, Exploratory Analysis, and Reporting Tools",
//               "Generative AI in Data Analytics"
//             ].map((item, i) => (
//               <li
//                 key={i}
//                 className="bg-white p-4 rounded shadow hover:bg-indigo-50 transition duration-300"
//               >
//                 <span className="text-gray-700 font-medium">{item}</span>
//               </li>
//             ))}
//           </ul>
//           <Link
//             to="#"
//             className="inline-block mt-8 bg-gradient-to-r from-pink-500 to-indigo-500 hover:from-indigo-500 hover:to-pink-500 text-white font-semibold py-3 px-6 rounded shadow-lg hover:scale-105 transform transition duration-300"
//           >
//             Download Curriculum
//           </Link>
//         </div>
//       </section>

//       {/* CERTIFICATE SECTION */}
//       <section className="py-16 bg-white">
//         <div className="max-w-5xl mx-auto px-4 text-center">
//           <h2 className="text-3xl font-bold mb-4 text-gray-800">
//             Get Certified
//           </h2>
//           <p className="mb-6 text-gray-600">
//             You’ll generate a certificate upon course completion:
//           </p>
//           <ul className="text-gray-600 mb-6 space-y-2">
//             <li>✓ After watching 70% of videos</li>
//             <li>✓ After completing 70% in Quiz & Assignment</li>
//           </ul>
//           <img
//             src="/certificate-image.png"
//             alt="Certificate"
//             className="w-64 mx-auto rounded shadow-2xl hover:scale-105 transition duration-300"
//           />
//           <p className="mt-4 text-sm text-gray-500 max-w-xl mx-auto">
//             The above criteria apply for the course completion certificate. For details about Job Assistance criteria, please refer to the FAQs.
//           </p>
//         </div>
//       </section>

//       {/* FAQ SECTION */}
//       <section className="py-16 bg-gray-50">
//         <div className="max-w-5xl mx-auto px-4">
//           <h2 className="text-3xl font-bold mb-8 text-gray-800 text-center">
//             Frequently Asked Questions
//           </h2>
//           <div className="space-y-4">
//             {[
//               {
//                 question: "What is this course about, and who is it for?",
//                 answer:
//                   "This course provides a strong foundation in data manipulation, visualization, and analysis, using industry-relevant tools and techniques. Ideal for beginners, freshers, or professionals aiming for data careers."
//               },
//               {
//                 question: "What are the prerequisites for enrolling in this course?",
//                 answer:
//                   "Basic familiarity with mathematics and logical thinking. Programming or database experience is helpful but not mandatory."
//               },
//               {
//                 question: "Is this course suitable for beginners?",
//                 answer:
//                   "Yes, it’s designed for beginners and gradually introduces advanced concepts."
//               },
//               {
//                 question: "What topics and tools are covered in the course?",
//                 answer:
//                   "Python, SQL, Power BI, Tableau, AWS Services, Pandas, Excel, Data Cleaning, Data Visualization, Statistical Analysis, Dashboard Creation, Machine Learning basics, ETL Processes, Cloud-based Data Management."
//               },
//               {
//                 question: "What is the duration of the course, and how much time should I dedicate weekly?",
//                 answer:
//                   "6 months, with around 8-10 hours of weekly commitment recommended."
//               },
//               {
//                 question: "Does the course include projects or assignments?",
//                 answer:
//                   "Yes, includes all Premium features and a live capstone project."
//               },
//               {
//                 question: "Will I receive feedback on assignments?",
//                 answer:
//                   "Yes, evaluated assignments come with written feedback."
//               },
//               {
//                 question: "Is the certification verifiable by employers?",
//                 answer:
//                   "Yes, certifications are verifiable via a unique link."
//               },
//               {
//                 question: "Is it possible to postpone my enrollment to a future batch?",
//                 answer:
//                   "Yes, a one-time deferment is allowed within 30 days of purchase."
//               },
//               {
//                 question: "What is the refund policy?",
//                 answer:
//                   "Strict no-refund policy. Once purchased, access rights are processed and cannot be refunded."
//               },
//               {
//                 question: "How can I get help if I have questions or face technical issues?",
//                 answer:
//                   "Attend doubt resolution sessions, raise support tickets via the Help Centre, or email support@pwskills.com."
//               },
//               {
//                 question: "Where will the centres be located?",
//                 answer:
//                   "Lucknow, Noida, Indore, Patna, and Pune."
//               }
//             ].map((faq, i) => (
//               <div
//                 key={i}
//                 className="bg-white p-4 rounded shadow hover:bg-indigo-50 transition duration-300"
//               >
//                 <h3 className="text-lg font-bold mb-2 text-gray-800">{faq.question}</h3>
//                 <p className="text-gray-600">{faq.answer}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* FOOTER */}
//       <footer className="relative overflow-hidden bg-gray-900 text-gray-400 py-10 mt-12">
//         <span className="absolute inset-0 flex justify-center items-center text-[20vw] md:text-[15vw] font-extrabold text-gray-500 opacity-5 pointer-events-none select-none whitespace-nowrap">
//           Code Bloom
//         </span>
//         <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
//           <p className="mb-4 text-gray-400">
//             Elevate your skills! Blend technology & business for a brighter future.
//           </p>
//           <p className="mb-2">Contact Us: +91 7606949967</p>
//           <p className="mb-2">
//             17th floor Tower A, Brigade Signature Towers, Sannatammanahalli, Bengaluru, Karnataka 562129.
//           </p>
//           <p className="mb-4">Email: support@codebloom.com</p>
//           <p className="text-xs text-gray-500">&copy; 2024 Code Bloom. All rights reserved.</p>
//         </div>
//       </footer>
//     </div>
//   );
// };

// export default DataAnalyticsOfflinePage;



import React from "react";
import { Link } from "react-router-dom";
import apiVideo from "../assets/api1.mp4";
import certificateImage from "../assets/certificate.jpg";

const DataAnalyticsOfflinePage = () => {
  return (
    <div className="bg-gray-50">
      {/* HERO SECTION */}
      <section className="bg-gradient-to-r from-indigo-900 via-purple-800 to-indigo-700 text-white py-16">
        <div className="max-w-5xl mx-auto px-4 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div className="md:w-2/3">
            <h1 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight drop-shadow-lg">
              Data Analytics with Gen AI <br className="hidden md:block" /> (Offline Batch)
            </h1>
            <p className="text-lg md:text-xl mb-6 text-gray-200">
              Dive into Data Analytics and unlock the potential of Excel, SQL, Python, and PowerBI.
              Available in Lucknow, Noida, Indore, Patna, and Pune.
            </p>
            <div className="flex flex-wrap items-center gap-4 mb-4">
              <span className="text-3xl font-bold text-yellow-400">₹ 45,000</span>
              <span className="text-xs sm:text-sm bg-red-600 px-3 py-1 rounded-full font-semibold">
                Batch-1 Admission Closing on 15th July, Enrol Now!
              </span>
            </div>
            <Link
              to="#"
              className="inline-block mt-4 bg-gradient-to-r from-pink-500 to-indigo-500 hover:from-indigo-500 hover:to-pink-500 text-white font-semibold py-3 px-6 rounded shadow-lg hover:scale-105 transform transition duration-300"
            >
              Buy Now
            </Link>
            <div className="mt-2 text-sm text-gray-300">* EMI Options Available</div>
          </div>
          <div className="md:w-1/2 flex justify-center">
            <video
              src={apiVideo}
              autoPlay
              loop
              muted
              playsInline
              className="w-100 h-auto rounded-lg shadow-5xl border-2 border-white/20 hover:scale-105 transform transition duration-300"
            />
          </div>
        </div>
      </section>

      {/* COURSE INFO */}
      <section className="py-12 bg-gray-100">
        <div className="max-w-5xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { title: "Job Assistance", desc: "Program" },
            { title: "6 Months", desc: "Duration" },
            { title: "Virtual Live", desc: "Delivery Mode" },
            { title: "English", desc: "Language" }
          ].map((item, i) => (
            <div key={i} className="p-4 bg-white rounded shadow hover:shadow-xl transition duration-300">
              <p className="text-lg font-bold text-indigo-600">{item.title}</p>
              <p className="text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* OFFERINGS */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 text-gray-800 text-center">
            Exclusive Course Offerings
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {[
              "Industry-Oriented Curriculum",
              "Comprehensive Learning Content",
              "Capstone Project",
              "Practice Exercises",
              "Assignments and Projects",
              "SME Support Session",
              "Certification of Completion",
              "Career Guidance & Interview Preparation",
              "Email Support",
              "Peer Networking"
            ].map((item, i) => (
              <li
                key={i}
                className="border border-gray-200 rounded p-4 bg-gradient-to-r from-indigo-50 via-white to-indigo-50 hover:from-pink-50 hover:to-indigo-100 transition shadow hover:shadow-lg"
              >
                <span className="text-indigo-700 font-medium">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CURRICULUM */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 text-gray-800 text-center">
            Course Curriculum
          </h2>
          <ul className="space-y-3">
            {[
              "Foundations of Python",
              "Introduction to Data Analytics",
              "Statistics",
              "Excel",
              "Database (SQL)",
              "PowerBI",
              "Tableau",
              "Data Visualization, Exploratory Analysis, and Reporting Tools",
              "Generative AI in Data Analytics"
            ].map((item, i) => (
              <li
                key={i}
                className="bg-white p-4 rounded shadow hover:bg-indigo-50 transition duration-300"
              >
                <span className="text-gray-700 font-medium">{item}</span>
              </li>
            ))}
          </ul>
          <Link
            to="#"
            className="inline-block mt-8 bg-gradient-to-r from-pink-500 to-indigo-500 hover:from-indigo-500 hover:to-pink-500 text-white font-semibold py-3 px-6 rounded shadow-lg hover:scale-105 transform transition duration-300"
          >
            Download Curriculum
          </Link>
        </div>
      </section>

      {/* CERTIFICATE SECTION */}
           {/* CERTIFICATE SECTION */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* LEFT SIDE TEXT */}
          <div className="space-y-4">
            <h2 className="text-3xl font-extrabold text-gray-800 flex items-center gap-2">
              <span role="img" aria-label="badge">🏅</span> Get Certified
            </h2>
            <h3 className="text-xl font-semibold text-gray-800 underline">
              Data Analytics with Gen AI Course
            </h3>
            <p className="text-gray-700">
              You will be able to generate the certificate for course completion:
            </p>
            <ul className="list-disc list-inside text-gray-600 space-y-2">
              <li>After watching 70% of videos</li>
              <li>After completing 70% in Quiz & Assignment</li>
              <li>
                The above criteria is only for getting the course completion certificate.
                For details regarding Job Assistance criteria, please refer to the FAQs.
              </li>
            </ul>
          </div>

          {/* RIGHT SIDE IMAGE */}
          <div className="flex justify-center">
            <img
              src={certificateImage}
              alt="Certificate"
              className="max-w-sm w-full rounded-lg shadow-2xl hover:scale-105 transform transition duration-300"
            />
          </div>
        </div>
      </section>


      {/* FAQ SECTION */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 text-gray-800 text-center">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {[
              {
                question: "What is this course about, and who is it for?",
                answer:
                  "This course provides a strong foundation in data manipulation, visualization, and analysis, using industry-relevant tools and techniques. Ideal for beginners, freshers, or professionals aiming for data careers."
              },
              {
                question: "What are the prerequisites for enrolling in this course?",
                answer:
                  "Basic familiarity with mathematics and logical thinking. Programming or database experience is helpful but not mandatory."
              },
              {
                question: "Is this course suitable for beginners?",
                answer:
                  "Yes, it’s designed for beginners and gradually introduces advanced concepts."
              },
              {
                question: "What topics and tools are covered in the course?",
                answer:
                  "Python, SQL, Power BI, Tableau, AWS Services, Pandas, Excel, Data Cleaning, Data Visualization, Statistical Analysis, Dashboard Creation, Machine Learning basics, ETL Processes, Cloud-based Data Management."
              },
              {
                question: "What is the duration of the course, and how much time should I dedicate weekly?",
                answer:
                  "6 months, with around 8-10 hours of weekly commitment recommended."
              },
              {
                question: "Does the course include projects or assignments?",
                answer:
                  "Yes, includes all Premium features and a live capstone project."
              },
              {
                question: "Will I receive feedback on assignments?",
                answer:
                  "Yes, evaluated assignments come with written feedback."
              },
              {
                question: "Is the certification verifiable by employers?",
                answer:
                  "Yes, certifications are verifiable via a unique link."
              },
              {
                question: "Is it possible to postpone my enrollment to a future batch?",
                answer:
                  "Yes, a one-time deferment is allowed within 30 days of purchase."
              },
              {
                question: "What is the refund policy?",
                answer:
                  "Strict no-refund policy. Once purchased, access rights are processed and cannot be refunded."
              },
              {
                question: "How can I get help if I have questions or face technical issues?",
                answer:
                  "Attend doubt resolution sessions, raise support tickets via the Help Centre, or email support@pwskills.com."
              },
              {
                question: "Where will the centres be located?",
                answer:
                  "Lucknow, Noida, Indore, Patna, and Pune."
              }
            ].map((faq, i) => (
              <div
                key={i}
                className="bg-white p-4 rounded shadow hover:bg-indigo-50 transition duration-300"
              >
                <h3 className="text-lg font-bold mb-2 text-gray-800">{faq.question}</h3>
                <p className="text-gray-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="relative overflow-hidden bg-gray-900 text-gray-400 py-10 mt-12">
        <span className="absolute inset-0 flex justify-center items-center text-[20vw] md:text-[15vw] font-extrabold text-gray-500 opacity-5 pointer-events-none select-none whitespace-nowrap">
          Code Bloom
        </span>
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
          <p className="mb-4 text-gray-400">
            Elevate your skills! Blend technology & business for a brighter future.
          </p>
          <p className="mb-2">Contact Us: +91 7606949967</p>
          <p className="mb-2">
            17th floor Tower A, Brigade Signature Towers, Sannatammanahalli, Bengaluru, Karnataka 562129.
          </p>
          <p className="mb-4">Email: support@codebloom.com</p>
          <p className="text-xs text-gray-500">&copy; 2024 Code Bloom. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default DataAnalyticsOfflinePage;
