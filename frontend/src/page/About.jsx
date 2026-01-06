import React from "react";
import Hero from "../component/home/Hero";
import {
  MapPin,
  Mail,
  Phone,
  Facebook,
  Instagram,
  Whatsapp,
  Linkedin,
} from "lucide-react";

const About = () => {
  return (
    <section className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-5">
        <Hero
          title="About Us"
          subtitle=""
          badgeText="About"
          paragraph="Building reliable apps, games, and digital solutions with passion and precision"
          ctaPrimary={{ text: 'Contact Us', path: '/contact' }}
          ctaSecondary={{ text: 'Our Services', path: '/services' }}
        />

        {/* Profile Section */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <h2 className="text-3xl font-semibold text-gray-900 mb-4">
              Hello, I’m Ranjan Kumar
            </h2>

            <p className="text-gray-700 leading-relaxed mb-6">
              I’m an <strong>Android Developer</strong> with a strong passion for
              building high-quality Android applications. I am dedicated to
              providing reliable digital products and services that help
              startups and businesses grow.
            </p>

            <p className="text-gray-700 leading-relaxed">
              At <strong>JSR Services</strong>, we believe in quality, transparency,
              and long-term support. Our mission is to deliver scalable, secure,
              and user-friendly applications.
            </p>
          </div>

          {/* Right Card */}
          <div className="bg-gray-50 rounded-2xl shadow p-8">
            <h3 className="text-2xl font-semibold text-gray-900 mb-6">
              Contact Information
            </h3>

            <div className="space-y-4 text-gray-700">
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-indigo-600" />
                <span>India</span>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-indigo-600" />
                <span>contact@jsrservices.com</span>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-indigo-600" />
                <span>+91 98765 43210</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 mt-6">
              <a
                href="#"
                className="p-3 rounded-full bg-blue-600 text-white hover:bg-blue-700"
              >
                <Facebook />
              </a>
              <a
                href="#"
                className="p-3 rounded-full bg-pink-600 text-white hover:bg-pink-700"
              >
                <Instagram />
              </a>
              <a
                href="#"
                className="p-3 rounded-full bg-green-600 text-white hover:bg-green-700"
              >
                <Whatsapp />
              </a>
              <a
                href="#"
                className="p-3 rounded-full bg-blue-800 text-white hover:bg-blue-900"
              >
                <Linkedin />
              </a>
            </div>
          </div>
        </div>

        {/* Services */}
        <div className="mt-20">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">
            Our Services
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              "Android App Development",
              "App Testing & QA",
              "Bug Fixing & Maintenance",
              "Google Play Store App Publishing",
              "Game Development",
              "Custom Source Code Solutions",
            ].map((service, index) => (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-xl p-6 text-center shadow-sm hover:shadow-md transition"
              >
                <h3 className="text-lg font-semibold text-gray-800">
                  {service}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
