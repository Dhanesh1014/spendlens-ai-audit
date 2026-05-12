import React from "react";
import GridBackground from "../components/GridBackground";
import { useNavigate } from "react-router-dom";


const HeroSection = () => {

  const navigate = useNavigate();
  const scrollToAudit = () => {
  const section = document.getElementById("sample-audit");

  if (section) {
    section.scrollIntoView({
      behavior: "smooth",
    });
  }
};

  return (
    <section className="relative overflow-hidden min-h-screen">
      
      <GridBackground />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-24">
        
        <div className="grid lg:grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* LEFT */}
          <div>

            {/* Badge */}
            <div className="inline-flex items-center gap-3 border border-gray-300 rounded-full px-5 py-2 mb-10 bg-white">
              <div className="w-2 h-2 rounded-full bg-green-400"></div>

              <span className="tracking-[5px] uppercase text-sm">
                Free · No Login · 60 Seconds
              </span>
            </div>

            {/* Heading */}
            <h1 className="text-6xl lg:text-5xl md:text-7xl lg:text-8xl font-black leading-[0.95] tracking-tight">
              The Mint* for your AI tool spend.
            </h1>

            {/* Description */}
            <p className="mt-10 text-2xl text-gray-700 leading-relaxed max-w-2xl">
              Most startups overspend on Cursor, Claude, ChatGPT
              and Copilot — without ever knowing the benchmark.
              SpendLens audits your AI stack in 60 seconds.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-5 mt-12">

              <button
  onClick={() => navigate("/audit")}
  className="
    bg-black
    text-white
    px-8
    py-5
    text-lg
    font-semibold
    rounded-md
    hover:opacity-90
    transition
  "
>
  Audit my AI spend ↗
</button>

             <button
  onClick={scrollToAudit}
  className="border border-gray-300 bg-white px-8 py-5 text-lg font-semibold rounded-md hover:bg-gray-100 transition"
>
  See sample report
</button>
            </div>

            {/* Bottom Tags */}
            <div className="flex flex-wrap gap-8 mt-12 text-sm uppercase tracking-[4px] text-gray-600">
              <span>✓ No data sold</span>
              <span>⚡ Instant on-screen</span>
              <span>📈 Benchmarked</span>
            </div>
          </div>

          {/* RIGHT CARD */}
          <div className="relative">

            <div className="bg-white border border-gray-300 shadow-[8px_8px_0px_black] p-10 relative">

              {/* Ribbon */}
              <div className="absolute -top-4 right-6 bg-blue-700 text-white px-6 py-2 rotate-2 text-sm tracking-[4px] uppercase font-semibold">
                You vs. Benchmark
              </div>

              <div className="flex justify-between text-sm tracking-[5px] uppercase text-gray-500">
                <span>Audit · #Demo-04F2</span>
                <span className="text-green-500">Live</span>
              </div>

              <div className="mt-8">
                <p className="text-sm tracking-[5px] uppercase text-gray-500">
                  Total Potential Savings
                </p>

                <h2 className="text-6xl font-black mt-3">
                  $1,640
                  <span className="text-3xl text-gray-500">
                    /mo
                  </span>
                </h2>

                <p className="text-green-500 text-2xl mt-3">
                  ≈ $19,680 / year
                </p>
              </div>

              {/* Items */}
              <div className="mt-12 space-y-8">

                {[
                  {
                    tool: "Claude Enterprise",
                    save: "-$600",
                  },
                  {
                    tool: "Cursor Business",
                    save: "-$240",
                  },
                  {
                    tool: "GitHub Copilot",
                    save: "-$380",
                  },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="flex justify-between border-b border-gray-200 pb-5"
                  >
                    <div>
                      <h3 className="font-bold text-xl">
                        {item.tool}
                      </h3>

                      <p className="text-gray-500">
                        Plan optimization available
                      </p>
                    </div>

                    <div className="text-green-500 font-bold text-2xl">
                      {item.save}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-10 flex justify-between items-center">
                <span className="tracking-[5px] uppercase text-gray-500 text-sm">
                  Powered by
                </span>

                <span className="text-blue-700 font-black text-2xl">
                  Credex
                </span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
