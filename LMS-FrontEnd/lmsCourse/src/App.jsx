// // src/App.jsx
// import { Routes, Route } from 'react-router-dom'
// import HomePage from './pages/HomePage'
// import LoginPage from './pages/LoginPage'
// import CoursePage from './pages/CoursePage';
// import FullstackOfflinePage from './pages/FullstackOfflinePage'
// import DataAnalyticsOfflinePage from './pages/DataAnalyticsOfflinePage'
// import CategoryPage from './pages/CategoryPage'


// function App() {
//   return (

//     <>
    
//     <Routes>
//       <Route path="/" element={<HomePage />} />
//       <Route path="/login" element={<LoginPage />} />
//       <Route path="/course" element={<CoursePage />} />
//       <Route path="/offline/fullstack" element={<FullstackOfflinePage />} />
//       <Route path="/offline/data-analytics" element={<DataAnalyticsOfflinePage />} />

//        <Route path="/:categorySlug" element={<CategoryPage />} />
//     </Routes>

//     </>
//   )
// }

// export default App



// src/App.jsx
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import CoursePage from "./pages/CoursePage";
import FullstackOfflinePage from "./pages/FullstackOfflinePage";
import DataAnalyticsOfflinePage from "./pages/DataAnalyticsOfflinePage";
import CategoryPage from "./pages/CategoryPage";

function App() {
  return (
    <>
      <Navbar /> {/* This will now appear on ALL pages */}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/course" element={<CoursePage />} />
        <Route path="/offline/fullstack" element={<FullstackOfflinePage />} />
        <Route path="/offline/data-analytics" element={<DataAnalyticsOfflinePage />} />
        <Route path="/:categorySlug" element={<CategoryPage />} />
      </Routes>
    </>
  );
}

export default App;
