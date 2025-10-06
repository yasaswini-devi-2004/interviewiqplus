import React from "react";

const testimonials = [
  {
    name: "Ananya Sharma",
    text: "InterviewIQPlus helped me crack my first job interview with confidence. The AI feedback is amazing!",
    role: "Software Engineer at Infosys",
  },
  {
    name: "Rahul Verma",
    text: "24/7 availability and no judgment – I could practice anytime. It really boosted my interview prep.",
    role: "Data Analyst at TCS",
  },
  {
    name: "Sneha Patel",
    text: "The instant feedback was so helpful. It pointed out areas I needed to improve.",
    role: "Graduate Student",
  },
  {
    name: "Arjun Mehta",
    text: "Feels like a real interview! I gained confidence and improved my communication skills.",
    role: "Product Manager at Wipro",
  },
];

function Testimonials() {
  return (
    <section className="bg-gray-50 py-16">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
          Success Stories
        </h2>

        {/* Wrapper for scrolling animation */}
        <div className="overflow-hidden relative">
          <div className="flex gap-8 animate-scroll">
            {testimonials.concat(testimonials).map((t, index) => (
              <div
                key={index}
                className="min-w-[300px] max-w-sm bg-white shadow-md rounded-2xl p-6 flex-shrink-0"
              >
                <p className="text-gray-600 italic mb-4">“{t.text}”</p>
                <h3 className="font-semibold text-gray-800">{t.name}</h3>
                <p className="text-sm text-gray-500">{t.role}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Custom Tailwind animation */}
      <style>
        {`
          @keyframes scroll {
            0% { transform: translateX(0%); }
            100% { transform: translateX(-50%); }
          }
          .animate-scroll {
            display: flex;
            animation: scroll 20s linear infinite;
            width: max-content;
          }
        `}
      </style>
    </section>
  );
}

export default Testimonials;
