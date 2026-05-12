import { useEffect, useState } from "react";

import { useNavigate } from "react-router-dom";

import StepTools from "./StepTools";
import StepTeam from "./StepTeam";
import StepUseCase from "./StepUseCase";
import StepResults from "./StepResults";

import { runAudit } from "../api/auditEngine";

export default function AuditWizard() {

  const navigate = useNavigate();

  const [step, setStep] = useState(1);

  const [loading, setLoading] = useState(false);

  const [results, setResults] = useState(null);

  const [auditData, setAuditData] = useState(() => {

    const savedData =
      localStorage.getItem("auditData");

    return savedData
      ? JSON.parse(savedData)
      : {
          tools: [],
          teamSize: "",
          useCase: "",
        };
  });

  useEffect(() => {

    localStorage.setItem(
      "auditData",
      JSON.stringify(auditData)
    );

  }, [auditData]);

  const nextStep = () => {
    setStep(step + 1);
  };

  const prevStep = () => {
    setStep(step - 1);
  };

  const handleRunAudit = async () => {

    try {

      setLoading(true);

      const result =
        await runAudit(auditData);

      setResults(result.results);

      localStorage.removeItem(
        "auditData"
      );

      navigate(
        `/report/${result.report_id}`
      );

    } catch (error) {

      console.error(error);

      alert("Audit failed.");

    } finally {

      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f7f7f5] px-6 py-10">

      <div className="max-w-4xl mx-auto">

        {/* Progress */}

        <div className="flex items-center justify-between mb-10">

          {[1, 2, 3, 4].map((item) => (

            <div
              key={item}
              className={`
                w-12
                h-12
                rounded-full
                flex
                items-center
                justify-center
                font-bold
                border
                ${
                  step >= item
                    ? "bg-black text-white"
                    : "bg-white text-black"
                }
              `}
            >
              {item}
            </div>

          ))}

        </div>

        {/* Steps */}

        {step === 1 && (
          <StepTools
            auditData={auditData}
            setAuditData={setAuditData}
            nextStep={nextStep}
          />
        )}

        {step === 2 && (
          <StepTeam
            auditData={auditData}
            setAuditData={setAuditData}
            nextStep={nextStep}
            prevStep={prevStep}
          />
        )}

        {step === 3 && (
          <StepUseCase
            auditData={auditData}
            setAuditData={setAuditData}
            nextStep={handleRunAudit}
            prevStep={prevStep}
          />
        )}

        {step === 4 && (
          <StepResults
            auditData={auditData}
            results={results}
            loading={loading}
            prevStep={prevStep}
          />
        )}

      </div>
    </div>
  );
}