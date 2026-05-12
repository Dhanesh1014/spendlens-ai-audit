import { useEffect, useState } from "react";

import { useParams } from "react-router-dom";

import { getReport } from "../api/auditEngine";

import SavingsChart from "../components/SavingsChart";

import { sendReportEmail } from "../api/auditEngine";

import { generatePdf } from "../utils/generatePdf";

export default function ReportPage() {

  const { reportId } = useParams();

  const [report, setReport] = useState(null);

  const [email, setEmail] = useState("");

  const [emailSent, setEmailSent] = useState(false);

  useEffect(() => {

    const fetchReport = async () => {

      try {

        const data = await getReport(
          reportId
        );

        setReport(data);

      } catch (error) {

        console.error(error);
      }
    };

    fetchReport();

  }, [reportId]);



    const handleSendEmail = async () => {

  try {

    await sendReportEmail({

      email,

      summary:
        report.results.summary,

      total_savings:
        report.results.total_savings,
    });

    setEmailSent(true);

  } catch (error) {

    console.error(error);

    alert("Failed to send email.");
  }
};

if (!report) {
    return (
      <div className="p-10">
        Loading report...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f7f7f5] p-10">

      <div className="max-w-4xl mx-auto bg-white p-10 rounded-2xl">
        <div className="flex justify-end mb-8">

  <button
    onClick={() => generatePdf(report)}
    className="
      bg-black
      text-white
      px-6
      py-3
      rounded-xl
      hover:opacity-90
    "
  >
    Download PDF
  </button>

</div>

        <h1 className="text-4xl md:text-6xl font-black mb-6">
          $
          {report.results.total_savings}
          <span className="text-2xl text-gray-500">
            /month saved
          </span>
        </h1>

        <p className="text-green-500 text-2xl font-semibold mb-12">
          ≈ $
          {(report.results.total_savings * 12).toFixed(0)}
          /year
        </p>

        <div className="mb-12">

  <p className="
    text-xl
    text-gray-700
    leading-relaxed
  ">
    {report.results.summary}
  </p>

</div>


<div className="bg-gray-50 p-8 rounded-2xl mb-10">

  <h2 className="text-2xl font-bold mb-3">
    Save this report
  </h2>

  <p className="text-gray-500 mb-6">
    Get your audit delivered to your inbox.
  </p>

  {!emailSent ? (

    <div className="
flex
flex-col
md:flex-row
gap-4
">

      <input
        type="email"
        placeholder="you@company.com"
        value={email}
        onChange={(e) =>
          setEmail(e.target.value)
        }
        className="
          flex-1
          border
          p-4
          rounded-xl
        "
      />

      <button
        onClick={handleSendEmail}
        className="
          bg-black
          text-white
          px-6
          rounded-xl
        "
      >
        Send Report
      </button>

    </div>

  ) : (

    <div className="
      text-green-600
      font-semibold
    ">
      Report sent successfully.
    </div>

  )}

</div>


         <SavingsChart
  recommendations={
    report.results.recommendations
  }
/>


        <div className="space-y-6">

          {report.results.recommendations.map(
            (item, index) => (
              <div
                key={index}
                className="border p-6 rounded-xl flex flex-col md:flex-row gap-4 md:items-center justify-between"
              >

                <div>
                  <h2 className="text-2xl font-bold">
                    {item.tool}
                  </h2>

                  <p className="text-gray-500 mt-2">
                    {item.message}
                  </p>
                </div>

                <div className="text-green-500 text-2xl font-bold">
                  -${item.savings}
                </div>

              </div>
            )
          )}

        </div>

      </div>
    </div>
  );
}