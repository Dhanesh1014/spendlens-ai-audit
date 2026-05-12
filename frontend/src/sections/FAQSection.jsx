import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import SectionHeading from "../components/SectionHeading";

const faqs = [
  {
    question: "How does SpendLens analyze AI spend?",
    answer:
      "We benchmark your AI subscriptions against companies with similar size, usage patterns, and operational requirements.",
  },
  {
    question: "Do I need to connect my bank account?",
    answer:
      "No. SpendLens works with manual input, invoices, screenshots, or exported billing reports.",
  },
  {
    question: "How accurate are the savings estimates?",
    answer:
      "Our benchmarks are continuously updated using aggregated industry pricing and optimization patterns.",
  },
  {
    question: "Is my company data secure?",
    answer:
      "Yes. Your audit data is encrypted and never sold to third parties.",
  },
];

const FAQSection = () => {
  const [active, setActive] = useState(null);

  return (
    <section
  id="faq" className="py-32 bg-white">

      <div className="max-w-5xl mx-auto px-6">

        <SectionHeading
          badge="FAQ"
          title="Questions. Answered."
          description="Everything you need to know about AI spend intelligence and optimization."
        />

        <div className="space-y-6">

          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-gray-300 bg-[#f5f5f5]"
            >

              <button
                onClick={() =>
                  setActive(active === index ? null : index)
                }
                className="w-full flex justify-between items-center p-8 text-left"
              >
                <h3 className="text-xl font-bold">
                  {faq.question}
                </h3>

                <ChevronDown
                  className={`transition-transform duration-300 ${
                    active === index ? "rotate-180" : ""
                  }`}
                />
              </button>

              {active === index && (
                <div className="px-8 pb-8 text-gray-700 text-lg leading-relaxed">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;