import React from "react";

const RefundPolicy = () => {
  return (
    <section className="min-h-screen bg-white text-black py-16 px-5">
      <div className="max-w-4xl mx-auto">

        <h1 className="text-4xl sm:text-5xl font-extrabold text-yellow-400 mb-8">
          Payment & Refund Policy
        </h1>

        <div className="space-y-8 text-black-300 leading-relaxed">

          <div>
            <h2 className="text-2xl font-bold text-white mb-3">
              Testers Refund Policy
            </h2>
            <p>
              Refund eligibility depends on the tester package and whether the
              testing work has started.
            </p>
          </div>

          <ul className="list-disc list-inside space-y-3">
            <li><strong>20 Testers:</strong> 100% refund if testing has not started (within 7 days).</li>
            <li><strong>15 Testers:</strong> 75% refund if testing has not started (within 7 days).</li>
            <li><strong>10 Testers:</strong> 60% refund if testing has not started (within 7 days).</li>
            <li><strong>5 Testers:</strong> 50% refund if testing has not started (within 7 days).</li>
          </ul>

          <div>
            <h2 className="text-2xl font-bold text-white mb-3">
              Important Notes
            </h2>
            <ul className="list-disc list-inside space-y-3">
              <li>
                If the issue is from the client’s side after work has started,
                no refund will be issued.
              </li>
              <li>
                If work has not started, you may transfer the service to another app.
              </li>
              <li>
                If work has started and your app has issues, extra fees may apply.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white mb-3">
              Other JSR Services
            </h2>
            <ul className="list-disc list-inside space-y-3">
              <li>No refunds on digital products.</li>
              <li>
                For app services, refunds within 24 hours are eligible for
                <strong> 80% refund</strong> (only if work has not started).
              </li>
            </ul>
          </div>

          <p className="text-yellow-400 font-semibold">
            Please review this policy carefully before making a purchase.
          </p>

        </div>
      </div>
    </section>
  );
};

export default RefundPolicy;
