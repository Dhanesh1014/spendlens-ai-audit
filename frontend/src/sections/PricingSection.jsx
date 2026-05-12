import React from "react";
import SectionHeading from "../components/SectionHeading";

const PricingSection = () => {
  return (
    <section className="py-32 bg-[#f5f5f5]">

      <div className="max-w-7xl mx-auto px-6">

        <SectionHeading
          badge="Pricing"
          title="Simple pricing for modern startups."
          description="Choose the plan that fits your organization’s AI usage and optimization needs."
        />

        <div className="grid lg:grid-cols-3 gap-10">

          {/* Starter */}
          <div className="border border-gray-300 bg-white p-10">

            <p className="tracking-[5px] uppercase text-sm text-gray-500">
              Starter
            </p>

            <h2 className="text-6xl font-black mt-6">
              Free
            </h2>

            <p className="mt-6 text-gray-700 text-lg">
              Perfect for early-stage startups exploring AI cost optimization.
            </p>

            <ul className="mt-10 space-y-4 text-gray-700">
              <li>✓ 1 AI audit/month</li>
              <li>✓ Benchmark reports</li>
              <li>✓ Savings recommendations</li>
            </ul>

            <button className="mt-10 w-full border border-black py-4 font-semibold hover:bg-black hover:text-white transition">
              Get Started
            </button>
          </div>

          {/* Pro */}
          <div className="border-2 border-black bg-black text-white p-10 relative scale-105">

            <div className="absolute top-0 right-0 bg-blue-600 px-4 py-2 text-sm tracking-[3px] uppercase">
              Popular
            </div>

            <p className="tracking-[5px] uppercase text-sm text-gray-400">
              Pro
            </p>

            <h2 className="text-6xl font-black mt-6">
              $49
              <span className="text-2xl text-gray-400">
                /mo
              </span>
            </h2>

            <p className="mt-6 text-gray-300 text-lg">
              Advanced AI spend monitoring and optimization for scaling teams.
            </p>

            <ul className="mt-10 space-y-4 text-gray-300">
              <li>✓ Unlimited audits</li>
              <li>✓ Real-time benchmarking</li>
              <li>✓ AI optimization alerts</li>
              <li>✓ Exportable reports</li>
            </ul>

            <button className="mt-10 w-full bg-white text-black py-4 font-semibold hover:opacity-90 transition">
              Start Pro
            </button>
          </div>

          {/* Enterprise */}
          <div className="border border-gray-300 bg-white p-10">

            <p className="tracking-[5px] uppercase text-sm text-gray-500">
              Enterprise
            </p>

            <h2 className="text-6xl font-black mt-6">
              Custom
            </h2>

            <p className="mt-6 text-gray-700 text-lg">
              Enterprise-grade analytics, integrations, and compliance support.
            </p>

            <ul className="mt-10 space-y-4 text-gray-700">
              <li>✓ Dedicated account manager</li>
              <li>✓ Custom integrations</li>
              <li>✓ Team analytics</li>
              <li>✓ Priority support</li>
            </ul>

            <button className="mt-10 w-full border border-black py-4 font-semibold hover:bg-black hover:text-white transition">
              Contact Sales
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default PricingSection;