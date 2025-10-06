import React from "react";

function Highlights() {
  const items = [
    {
      title: "Cost-saving",
      desc: "Practice interviews without expensive coaching.",
    },
    { title: "24/7 Availability", desc: "Train anytime, anywhere you want." },
    { title: "No Judgment", desc: "A safe space to improve your skills." },
    {
      title: "Instant Feedback",
      desc: "AI analyzes and gives quick insights.",
    },
  ];

  return (
    <section id="highlights" className="py-16 bg-gray-100">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h3 className="text-3xl font-bold text-indigo-900 mb-12">
          Why <span className="text-cyan-500">INTERVIEWIQPLUS?</span>
        </h3>
        <div className="grid md:grid-cols-4 gap-8">
          {items.map((item, i) => (
            <div
              key={i}
              className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition"
            >
              <h4 className="text-xl font-semibold text-indigo-700">
                {item.title}
              </h4>
              <p className="mt-3 text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Highlights;
