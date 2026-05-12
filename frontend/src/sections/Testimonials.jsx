import React from "react";
import SectionHeading from "../components/SectionHeading";

const testimonials = [
  {
    name: "Sarah Chen",
    role: "CTO · NovaLabs",
    text:
      "SpendLens uncovered over $22k/year in unnecessary AI subscriptions within our first audit.",
  },
  {
    name: "David Kim",
    role: "Founder · StackFlow",
    text:
      "The benchmarking system gave us visibility we never had before across our engineering tools.",
  },
  {
    name: "Emily Carter",
    role: "Operations · ByteForge",
    text:
      "The cleanest SaaS optimization experience we’ve used. Extremely actionable insights.",
  },
];

const Testimonials = () => {
  return (
    <section className="py-32 bg-black text-white">

      <div className="max-w-7xl mx-auto px-6">

        <SectionHeading
          badge="Testimonials"
          title="Trusted by modern AI teams."
          description="Founders, operators, and engineering teams use SpendLens to optimize AI tooling costs."
          dark={true}
        />

        <div className="grid lg:grid-cols-3 gap-10">

          {testimonials.map((item, index) => (
            <div
              key={index}
              className="border border-gray-800 bg-[#111827] p-10"
            >

              <p className="text-xl leading-relaxed text-gray-300">
                “{item.text}”
              </p>

              <div className="mt-10">
                <h3 className="font-black text-2xl">
                  {item.name}
                </h3>

                <p className="text-gray-500 mt-2">
                  {item.role}
                </p>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;