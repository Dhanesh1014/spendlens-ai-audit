export default function StepTeam({
  auditData,
  setAuditData,
  nextStep,
  prevStep,
}) {

  const sizes = [
    "1-5",
    "5-20",
    "20-100",
    "100+",
  ];

  return (
    <div className="bg-white p-10 rounded-2xl shadow-sm">

      <h1 className="text-5xl font-bold mb-10">
        Team Size
      </h1>

      <div className="grid grid-cols-2 gap-4">

        {sizes.map((size) => (
          <button
            key={size}
            onClick={() =>
              setAuditData({
                ...auditData,
                teamSize: size,
              })
            }
            className={`p-6 border rounded-xl text-xl
            ${auditData.teamSize === size
                ? "bg-black text-white"
                : ""
              }`}
          >
            {size}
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