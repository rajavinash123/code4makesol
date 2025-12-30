import React from "react";
import { CheckCircle2 } from "lucide-react";

const WhyChooseUs = () => {
  const reasons = [
    "Industry-level app & game development process",
    "Transparent and fair pricing with no hidden costs",
    "Strict on-time delivery with milestone tracking",
    "YouTube tutorials and regular project progress updates",
    "Long-term support with free maintenance period",
    "Real-device testing by professional testers",
  ];

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-gradient-to-br from-black via-zinc-950 to-neutral-950 text-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-5 tracking-tight">
            Why Choose{" "}
            <span className="text-yellow-400">JSR Services</span>?
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto">
            We deliver reliable app testing, development, and bug-fixing services
            with complete transparency and long-term support.
          </p>
        </div>

        {/* Cards */}
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 lg:gap-8">
            {reasons.map((reason, index) => (
              <div
                key={index}
                className="group flex items-start gap-4 rounded-2xl p-6 
                           bg-white/5 border border-white/10 
                           hover:border-yellow-400/60 hover:bg-yellow-400/10
                           transition-all duration-300"
              >
                <div className="flex-shrink-0 mt-1">
                  <CheckCircle2
                    className="w-7 h-7 text-yellow-400 
                               group-hover:text-yellow-300 transition-colors"
                  />
                </div>
                <span className="text-base sm:text-lg font-medium leading-relaxed text-gray-200">
                  {reason}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;
