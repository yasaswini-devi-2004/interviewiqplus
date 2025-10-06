import React from "react";

function Hero() {
  return (
    <section className="bg-gradient-to-r from-indigo-900 to-indigo-700 text-white text-center py-20 px-6">
      <h2 className="text-4xl md:text-5xl font-bold mb-6">
        AI-powered Mock Interviews <br /> Anytime, Anywhere
      </h2>
      <p className="max-w-2xl mx-auto text-lg text-gray-200 mb-8">
        Practice confidently with AI-driven simulations, instant feedback, and
        unlimited attempts – no judgment, just growth.
      </p>
      <div className="flex justify-center gap-6">
        <a
          href="#start"
          className="bg-cyan-500 text-white px-6 py-3 rounded-lg shadow hover:bg-blue-500 transition"
        >
          Start Free Interview
        </a>
        <a
          href="#subscription"
          className="border border-cyan-400 text-cyan-400 px-6 py-3 rounded-lg hover:bg-white hover:text-indigo-700 transition"
        >
          View Subscription Plans
        </a>
      </div>
    </section>
  );
}

export default Hero;
