// src/App.jsx

import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Layout Components
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";

// Pages
import Home from "./pages/Home/Home";
import AboutPage from "./pages/AboutPage/AboutPage";
import VenturesPage from "./pages/VenturesPage/VenturesPage";
import ContactPage from "./components/Contact/Contact";
import Gallery from "./pages/Gallery/Gallery";

import "./App.css";

function App() {
  return (
    <Router>
      {/* Header always visible */}
      <Header />

      {/* Main content */}
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/ventures" element={<VenturesPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/gallery" element={<Gallery />} />
        </Routes>
      </main>

      {/* Footer always visible */}
      <Footer />
    </Router>
  );
}

export default App;
