import React, { useState } from "react";
import { createAudit } from "../api/audits";

const AuditForm = () => {
  const [formData, setFormData] = useState({
    company_name: "",
    ai_tools: "",
    monthly_spend: "",
  });

  const [loading, setLoading] = useState(false);

  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const payload = {
        company_name: formData.company_name,

        ai_tools: formData.ai_tools
          .split(",")
          .map((tool) => tool.trim()),

        monthly_spend: Number(formData.monthly_spend),
      };

      const data = await createAudit(payload);

      setResult(data);

      setFormData({
        company_name: "",
        ai_tools: "",
        monthly_spend: "",
      });

    } catch (error) {
      console.error(error);

      alert("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-32 bg-white">

      <div className="max-w-4xl mx-auto px-6">

        <div className="mb-16">

          <p className="tracking-[5px] uppercase text-sm text-gray-500">
            Run Audit
          </p>

          <h2 className="text-5xl font-black mt-4">
            Audit your AI stack.
          </h2>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-8"
        >

          {/* Company */}
          <div>
            <label className="block mb-3 font-semibold">
              Company Name
            </label>

            <input
              type="text"
              name="company_name"
              value={formData.company_name}
              onChange={handleChange}
              required
              className="
                w-full
                border
                border-gray-300
                p-5
                text-lg
                outline-none
                focus:border-black
              "
            />
          </div>

          {/* AI Tools */}
          <div>
            <label className="block mb-3 font-semibold">
              AI Tools (comma separated)
            </label>

            <input
              type="text"
              name="ai_tools"
              value={formData.ai_tools}
              onChange={handleChange}
              placeholder="Claude, Cursor, ChatGPT"
              required
              className="
                w-full
                border
                border-gray-300
                p-5
                text-lg
                outline-none
                focus:border-black
              "
            />
          </div>

          {/* Spend */}
          <div>
            <label className="block mb-3 font-semibold">
              Monthly Spend ($)
            </label>

            <input
              type="number"
              name="monthly_spend"
              value={formData.monthly_spend}
              onChange={handleChange}
              required
              className="
                w-full
                border
                border-gray-300
                p-5
                text-lg
                outline-none
                focus:border-black
              "
            />
          </div>

          {/* Submit */}
          <button
            disabled={loading}
            className="
              bg-black
              text-white
              px-10
              py-5
              text-lg
              font-bold
              hover:opacity-90
              transition
            "
          >
            {loading ? "Analyzing..." : "Run Audit"}
          </button>
        </form>

        {/* Result */}
        {result && (
          <div className="mt-16 border border-gray-300 p-10 bg-[#f5f5f5]">

            <p className="tracking-[5px] uppercase text-sm text-gray-500">
              Audit Result
            </p>

            <h3 className="text-4xl font-black mt-4">
              Potential Savings:
              <span className="text-green-500">
                {" "}
                ${result.potential_savings}
              </span>
            </h3>

            <div className="mt-8">

              <p className="text-lg">
                <strong>Company:</strong>{" "}
                {result.company_name}
              </p>

              <p className="text-lg mt-4">
                <strong>Tools:</strong>{" "}
                {result.ai_tools.join(", ")}
              </p>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};

export default AuditForm;