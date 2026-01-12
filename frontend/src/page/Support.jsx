import React from "react";
import { Mail, Phone, MapPin, HelpCircle } from "lucide-react";

export default function Support() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
            Support Center
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
            Need help? We’re here to assist you with apps, web, games, and more.
          </p>
        </div>

        {/* Support Cards */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8 mb-12">
          {/* Email */}
          <div className="group relative bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden border border-gray-100 p-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-4 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 shadow-lg">
                <Mail className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Email Support</h3>
            </div>
            <p className="text-gray-600 mb-4">
              Reach us anytime for queries, bug reports, or project discussions.
            </p>
            <p className="font-semibold text-blue-600">support@code4make.com</p>
          </div>

          {/* Phone */}
          <div className="group relative bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden border border-gray-100 p-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-4 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-500 shadow-lg">
                <Phone className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Phone Support</h3>
            </div>
            <p className="text-gray-600 mb-4">
              Call us directly for urgent issues or project consultations.
            </p>
            <p className="font-semibold text-green-600">+91-98765-43210</p>
          </div>
        </div>

        {/* Location */}
        <div className="bg-white rounded-3xl shadow-xl p-8 mb-12">
          <div className="flex items-center gap-4 mb-6">
            <div className="p-4 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 shadow-lg">
              <MapPin className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900">Our Location</h3>
          </div>
          <p className="text-gray-700">
            Village Mahatmaniya, Post Office Chhaperdih, Jamui, Bihar, India
          </p>
          <p className="text-gray-500 mt-2">
            We serve clients worldwide with remote and onsite support.
          </p>

          {/* Optional Google Map Embed */}
          <div className="mt-6 rounded-lg overflow-hidden shadow">
            <iframe
              title="JSR Developer Location"
              src="https://www.google.com/maps/embed?pb=!1m18!..."
              width="100%"
              height="300"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
        </div>

        {/* Extra Help */}
        <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-3xl shadow-xl p-8 text-center">
          <HelpCircle className="w-10 h-10 mx-auto mb-4" />
          <h3 className="text-2xl font-bold mb-2">Need More Help?</h3>
          <p className="mb-6">
            Visit our FAQ or documentation for step-by-step guides and resources.
          </p>
          <a
            href="/docs"
            className="inline-block bg-white text-purple-600 font-semibold px-6 py-3 rounded-full hover:shadow-lg transition"
          >
            Go to Docs
          </a>
        </div>
      </div>
    </section>
  );
}
