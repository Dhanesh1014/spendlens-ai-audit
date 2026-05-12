import React from "react";
import { Upload, ScanSearch, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";

const steps = [
  {
    icon: Upload,
    title: "Upload your stack",
    description:
      "Paste your current AI subscriptions, invoices, or team tools in seconds.",
  },
  {
    icon: ScanSearch,
    title: "Benchmark analysis",
    description:
      "We compare your spend against companies with similar size and usage.",
  },
  {
    icon: TrendingUp,
    title: "Get savings report",
    description:
      "Receive instant recommendations and optimization opportunities.",
  },
];

const HowItWorks = () => {
  return (
    <section
  id="how-it-works" className="py-32 bg-white relative overflow-hidden">

      <div className="max-w-7xl mx-auto px-6">

        <SectionHeading
          badge="Simple Process"
          title="How SpendLens works."
          description="A modern AI spend intelligence system designed to uncover hidden SaaS waste across your organization."
        />

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">

          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                viewport={{ once: true }}
                className="
                  bg-[#f5f5f5]
                  border
                  border-gray-300
                  p-10
                  relative
                  hover:-translate-y-2
                  transition-all
                  duration-300
                "
              >
                {/* Number */}
                <div className="absolute top-6 right-6 text-gray-400 font-black text-5xl">
                  0{index + 1}
                </div>

                {/* Icon */}
                <div className="w-16 h-16 bg-black text-white flex items-center justify-center mb-10">
                  <Icon size={28} />
                </div>

                {/* Title */}
                <h3 className="text-3xl font-black leading-tight">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="mt-6 text-gray-700 leading-relaxed text-lg">
                  {step.description}
                </p>

                {/* Bottom Line */}
                <div className="mt-10 w-full h-[2px] bg-black"></div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;