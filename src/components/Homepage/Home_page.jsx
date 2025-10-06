import React from "react";
import Header from "./Header.jsx";
import Hero from "./Hero.jsx";
import Highlights from "./Highlights.jsx";
import Testimonials from "./Testimonials.jsx";
import Footer from "./Footer.jsx";

function Homepage() {
  return (
    <div className="font-sans bg-gray-50 text-gray-800">
      <Header />
      <Hero />
      <Highlights />
      <Testimonials />
      <Footer />
    </div>
  );
}
export default Homepage;
