// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Pages
import Home from "./pages/Home";
import Squad from "./pages/Squad";
import Captains from "./pages/Captains";
import Journey from "./pages/Journey";
import Records from "./pages/Records";
import Memories from "./pages/Memories";
import Contact from "./pages/Contact";

const App = () => {
  return (
    <Router>
      <div className="flex flex-col min-h-screen font-sans">
        <Navbar />

        {/* Main content */}
        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/squad" element={<Squad />} />
            <Route path="/captains" element={<Captains />} />
            <Route path="/journey" element={<Journey />} />
            <Route path="/records" element={<Records />} />
            <Route path="/memories" element={<Memories />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </div>

        <Footer />
      </div>
    </Router>
  );
};

export default App;
