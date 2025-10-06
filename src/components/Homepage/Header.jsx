import React, { useState } from "react";

function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-indigo-900 text-white shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        {/* Logo */}
        <h1 className="text-2xl font-bold">
          INTERVIEW<span className="text-cyan-400">IQPLUS</span>
        </h1>

        {/* Desktop Menu */}
        <nav className="hidden md:flex space-x-6 items-center">
          <a href="#home" className="hover:text-indigo-400">
            Home
          </a>
          <a href="#start" className="hover:text-indigo-400">
            Start Interview
          </a>
          <a href="#subscription" className="hover:text-indigo-400">
            Subscription
          </a>
          <a href="#history" className="hover:text-indigo-400">
            History
          </a>
          <a href="#profile" className="hover:text-indigo-400">
            Profile
          </a>
          <a href="#about" className="hover:text-indigo-400">
            About
          </a>
          <a href="#contact" className="hover:text-indigo-400">
            Contact
          </a>
          <button className="px-5 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold shadow-md hover:from-indigo-600 hover:to-blue-600 transition-all duration-300">
            Login / Register
          </button>
        </nav>

        {/* Mobile Menu Button */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-indigo-800 px-6 py-4 space-y-2">
          <a href="#home" className="block hover:text-blue-400">
            Home
          </a>
          <a href="#start" className="block hover:text-blue-400">
            Start Interview
          </a>
          <a href="#subscription" className="block hover:text-blue-400">
            Subscription
          </a>
          <a href="#history" className="block hover:text-blue-400">
            History
          </a>
          <a href="#profile" className="block hover:text-blue-400">
            Profile
          </a>
          <a href="#about" className="block hover:text-blue-400">
            About
          </a>
          <a href="#contact" className="block hover:text-blue-400">
            Contact
          </a>
          <button className="px-5 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold shadow-md hover:from-indigo-600 hover:to-blue-600 transition-all duration-300">
            Login / Register
          </button>
        </div>
      )}
    </header>
  );
}

export default Header;
