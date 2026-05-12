export default function StepUseCase({
  auditData,
  setAuditData,
  nextStep,
  prevStep,
}) {

  const useCases = [
    "Coding",
    "Research",
    "Writing",
    "Marketing",
    "Mixed",
  ];

  return (
    <div className="bg-white p-10 rounded-2xl shadow-sm">

      <h1 className="text-5xl font-bold mb-10">
        Primary Use Case
      </h1>

      <div className="grid grid-cols-2 gap-4">

        {useCases.map((item) => (
          <button
            key={item}
            onClick={() =>
              setAuditData({
                ...auditData,
                useCase: item,
              })
            }
            className={`p-6 border rounded-xl text-xl
            ${auditData.useCase === item
                ? "bg-black text-white"
                : ""
              }`}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="flex justify-between mt-10">

        <button
          onClick={prevStep}
          className="border px-6 py-3 rounded-lg"
        >
          Back
        </button>

        <button
          onClick={nextStep}
          className="bg-black text-white px-6 py-3 rounded-lg"
        >
          Continue
        </button>
      </div>
    </div>
  );
}