import React from "react";
import { PhoneCall, Mail, ArrowRight } from "lucide-react";

const ContactCTA = () => {
  return (
    <section className="relative py-20 lg:py-28 bg-black text-white overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-yellow-400/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-10 sm:p-14 text-center">

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-yellow-500/40 bg-yellow-500/10 text-yellow-400 text-sm mb-6">
            Let’s Work Together
          </div>

          {/* Heading */}
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight">
            Ready to Build, Test or Fix Your{" "}
            <span className="text-yellow-400">App or Game</span>?
          </h2>

          {/* Subtitle */}
          <p className="mt-6 text-lg sm:text-xl text-zinc-300 max-w-3xl mx-auto">
            Get professional app testing, development, bug fixing, and publishing
            support. Talk directly with our experts today.
          </p>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">

            <a
              href="mailto:contact@jsrservices.com"
              className="inline-flex items-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-black 
                         px-8 py-4 rounded-full font-bold transition shadow-lg
                         transform hover:scale-105 active:scale-100"
            >
              <Mail size={20} />
              Contact Us
              <ArrowRight size={18} />
            </a>

            <a
              href="tel:+91XXXXXXXXXX"
              className="inline-flex items-center gap-2 border-2 border-yellow-400 text-yellow-400 
                         hover:bg-yellow-400 hover:text-black px-8 py-4 rounded-full 
                         font-semibold transition"
            >
              <PhoneCall size={20} />
              Call Now
            </a>

          </div>

          {/* Trust Line */}
          <p className="mt-8 text-sm text-zinc-400">
            ⚡ Free consultation • Real device testing • Guaranteed delivery
          </p>

        </div>
      </div>
    </section>
  );
};

export default ContactCTA;
