import React from "react";

const PrivacyPolicy = () => {
  return (
    <section className="min-h-screen bg-white text-black py-16 px-5">
      <div className="max-w-4xl mx-auto">

        <h1 className="text-4xl sm:text-5xl font-extrabold text-yellow-400 mb-8">
          Privacy Policy
        </h1>

        <div className="space-y-6 black-300 leading-relaxed">

          <p>
            At <strong>JSR Services</strong>, we respect your privacy and are committed
            to protecting your personal information.
          </p>

          <h2 className="text-2xl font-bold text-white">Information We Collect</h2>
          <ul className="list-disc list-inside space-y-2">
            <li>Personal details (name, email, phone)</li>
            <li>Account and login information</li>
            <li>Payment details (via secure gateways)</li>
            <li>App/project data for services</li>
            <li>Website usage data</li>
          </ul>

          <h2 className="text-2xl font-bold text-white">How We Use Your Information</h2>
          <ul className="list-disc list-inside space-y-2">
            <li>To provide app development and testing services</li>
            <li>To process orders and payments</li>
            <li>To deliver digital products and courses</li>
            <li>To improve our website and services</li>
            <li>To respond to support queries</li>
          </ul>

          <h2 className="text-2xl font-bold text-white">Payments</h2>
          <p>
            Payments are handled through secure third-party gateways. We do not
            store sensitive payment information on our servers.
          </p>

          <h2 className="text-2xl font-bold text-white">Data Security</h2>
          <p>
            We take reasonable measures to protect your data, but no online system
            is completely secure.
          </p>

          <h2 className="text-2xl font-bold text-white">Cookies</h2>
          <p>
            Cookies are used to enhance user experience and analyze traffic.
          </p>

          <h2 className="text-2xl font-bold text-white">Policy Updates</h2>
          <p>
            This Privacy Policy may be updated from time to time. Changes will be
            posted on this page.
          </p>

          <h2 className="text-2xl font-bold text-white">Contact Us</h2>
          <p>
            If you have questions about this Privacy Policy, contact us at:
            <br />
            📧 <strong>support@jsrdeveloper.com</strong>
          </p>

        </div>
      </div>
    </section>
  );
};

export default PrivacyPolicy;
