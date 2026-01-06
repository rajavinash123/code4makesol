import React from "react";
import { Smartphone, TestTube, Gamepad2, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Services() {
  const navigate = useNavigate();

  const services = [
    {
      icon: Smartphone,
      title: "App Development",
      features: [
        "Android • iOS • Web Apps",
        "Clean & scalable architecture",
        "Post-launch support & updates",
      ],
      cta: "Get a Quote",
      route: "/contact",
      gradient: "from-blue-500 to-cyan-500",
      bgGradient: "from-blue-50 to-cyan-50",
    },
    {
      icon: TestTube,
      title: "App Testing",
      features: [
        "Manual + automated testing",
        "Detailed bug reports",
        "Performance & security audits",
      ],
      cta: "Request Free Audit",
      route: "/services/app-testing",
      gradient: "from-green-500 to-emerald-500",
      bgGradient: "from-green-50 to-emerald-50",
    },
    {
      icon: Gamepad2,
      title: "Game Development",
      features: [
        "2D / 3D / Casual games",
        "Unity & web-based games",
        "Store publishing support",
      ],
      cta: "Let's Build It",
      route: "/services/game-development",
      gradient: "from-orange-500 to-amber-500",
      bgGradient: "from-orange-50 to-amber-50",
    },
  ];

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
            Our Core Services
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            From idea to launch — we help you build, test, and ship high-quality
            digital products
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-3 overflow-hidden border border-gray-100"
            >
              {/* Hover background */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${service.bgGradient} opacity-0 group-hover:opacity-60 transition-opacity duration-500`}
              />

              <div className="relative p-7 sm:p-8">
                {/* Icon */}
                <div
                  className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${service.gradient} mb-6 shadow-lg transform group-hover:scale-110 transition-transform duration-300`}
                >
                  <service.icon className="w-8 h-8 text-white" />
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-5">
                  {service.title}
                </h3>

                <ul className="space-y-3 mb-8">
                  {service.features.map((feature, i) => (
                    <li
                      key={i}
                      className="flex items-start text-gray-700 text-base sm:text-lg"
                    >
                      <span
                        className={`inline-block w-2.5 h-2.5 rounded-full bg-gradient-to-br ${service.gradient} mt-2.5 mr-3`}
                      />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <button
                  onClick={() => navigate(service.route)}
                  className={`w-full bg-gradient-to-r ${service.gradient} text-white py-3.5 px-6 rounded-full font-semibold text-base sm:text-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2 group-hover:scale-[1.02]`}
                >
                  {service.cta}
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform duration-300" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
