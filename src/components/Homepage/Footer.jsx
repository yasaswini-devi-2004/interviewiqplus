import React from "react";
import { FaFacebook, FaTwitter, FaLinkedin } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-indigo-900 text-gray-300 py-8">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
        {/* Links */}
        <div className="mb-4 md:mb-0 flex flex-wrap gap-4">
          <a href="#" className="hover:text-cyan-400">
            Privacy Policy
          </a>
          <a href="#" className="hover:text-cyan-400">
            Terms & Conditions
          </a>
          <a href="#" className="hover:text-cyan-400">
            Support
          </a>
          <a href="#" className="hover:text-cyan-400">
            Careers
          </a>
        </div>

        {/* Social Icons */}
        <div className="flex gap-4">
          <a href="#">
            <FaFacebook size={24} className="hover:text-cyan-400" />
          </a>
          <a href="#">
            <FaTwitter size={24} className="hover:text-cyan-400" />
          </a>
          <a href="#">
            <FaLinkedin size={24} className="hover:text-cyan-400" />
          </a>
        </div>
      </div>

      <p className="text-center text-sm mt-6 text-gray-400">
        © {new Date().getFullYear()} INTERVIEWIQPLUS. All Rights Reserved.
      </p>
    </footer>
  );
}

export default Footer;
