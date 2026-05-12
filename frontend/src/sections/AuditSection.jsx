import React from "react";
import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";

const AuditSection = () => {
  return (
    <section
  id="sample-audit"
  className="py-32 bg-[#0f172a] text-white relative overflow-hidden"
>

      {/* Background Glow */}
      <div className="absolute w-[500px] h-[500px] bg-blue-700/20 blur-[120px] rounded-full top-0 right-0"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">

       <SectionHeading
  dark={true}
          badge="Sample Intelligence"
          title="See where your money disappears."
          description="SpendLens generates a benchmarked AI spend report with optimization opportunities in seconds."
        />

        {/* Dashboard */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="
            bg-[#111827]
            border
            border-gray-700
            rounded-2xl
            overflow-hidden
            shadow-2xl
          "
        >

          {/* Top */}
          <div className="border-b border-gray-700 px-8 py-6 flex flex-col lg:flex-row justify-between gap-6">

            <div>
              <p className="tracking-[5px] uppercase text-sm text-gray-400">
                AI Spend Audit
              </p>

              <h2 className="text-4xl font-black mt-3">
                Potential Savings: $19,680/year
              </h2>
            </div>

            <div className="flex gap-4 flex-wrap">

              <div className="bg-[#1f2937] px-6 py-4 rounded-xl">
                <p className="text-gray-400 text-sm">
                  Monthly Spend
                </p>

                <h3 className="text-2xl font-black mt-2">
                  $6,430
                </h3>
              </div>

              <div className="bg-[#1f2937] px-6 py-4 rounded-xl">
                <p className="text-gray-400 text-sm">
                  Benchmarked
                </p>

                <h3 className="text-2xl font-black mt-2 text-green-400">
                  Efficient
                </h3>
              </div>

            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">

            <table className="w-full">

              <thead className="bg-[#1f2937] text-left">

                <tr>
                  <th className="px-8 py-5 text-gray-400 font-medium">
                    Tool
                  </th>

                  <th className="px-8 py-5 text-gray-400 font-medium">
                    Current Plan
                  </th>

                  <th className="px-8 py-5 text-gray-400 font-medium">
                    Benchmark
                  </th>

                  <th className="px-8 py-5 text-gray-400 font-medium">
                    Savings
                  </th>
                </tr>
              </thead>

              <tbody>

                {[
                  {
                    tool: "Claude Enterprise",
                    plan: "$1200/mo",
                    benchmark: "$600/mo",
                    savings: "$600",
                  },
                  {
                    tool: "Cursor Business",
                    plan: "$540/mo",
                    benchmark: "$300/mo",
                    savings: "$240",
                  },
                  {
                    tool: "GitHub Copilot",
                    plan: "$900/mo",
                    benchmark: "$520/mo",
                    savings: "$380",
                  },
                  {
                    tool: "ChatGPT Teams",
                    plan: "$1600/mo",
                    benchmark: "$1180/mo",
                    savings: "$420",
                  },
                ].map((item, index) => (
                  <tr
                    key={index}
                    className="border-t border-gray-800 hover:bg-[#1a2234] transition"
                  >
                    <td className="px-8 py-6 font-semibold">
                      {item.tool}
                    </td>

                    <td className="px-8 py-6 text-gray-300">
                      {item.plan}
                    </td>

                    <td className="px-8 py-6 text-gray-300">
                      {item.benchmark}
                    </td>

                    <td className="px-8 py-6 text-green-400 font-bold">
                      {item.savings}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">

          <button className="bg-white text-black px-10 py-5 rounded-xl font-bold text-lg hover:scale-105 transition">
            Generate my report →
          </button>
        </div>
      </div>
    </section>
  );
};

export default AuditSection;