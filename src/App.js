import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import BlogList from "./Components/BlogList";
import ArticleDetails from "./Components/ArticleDetails";
import Navbar from "./Components/Navbar";
import ContactUs from "./Components/ContactUs";
import AboutUS from "./Components/AboutUS";
import Hero from "./Components/Hero";
import ScrolllToTop from "./Components/ScrollToTop";
import Footer from "./Components/Footer";


function App() {
  return (
    <Router>
      <ScrolllToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/bloglists" element={<BlogList />} />
        <Route path="/articleDetails" element={<ArticleDetails />} />
        <Route path="/aboutus" element={<AboutUS />} />
        <Route path="/contact" element={<ContactUs />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;