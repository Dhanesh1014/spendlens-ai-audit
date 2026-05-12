export default function StepResults({
  auditData,
  results,
  loading,
  prevStep,
}) {

  if (loading) {
    return (
      <div className="bg-white p-10 rounded-2xl shadow-sm">
        <h1 className="text-4xl font-bold">
          Running audit...
        </h1>
      </div>
    );
  }

  return (
    <div className="bg-white p-10 rounded-2xl shadow-sm">

      <p className="tracking-[4px] uppercase text-sm text-gray-500 mb-4">
        Audit Results
      </p>

      <h1 className="text-6xl font-black mb-6">
        ${results?.total_savings}
        <span className="text-2xl text-gray-500">
          /month saved
        </span>
      </h1>

      <p className="text-green-500 text-2xl font-semibold mb-12">
        ≈ $
        {(results?.total_savings * 12).toFixed(0)}
        /year
      </p>

      {/* Recommendations */}

      <div className="space-y-6">

        {results?.recommendations?.map(
          (item, index) => (
            <div
              key={index}
              className="border rounded-xl p-6 flex justify-between items-start"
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

      {/* Empty State */}

      {results?.recommendations?.length === 0 && (
        <div className="border rounded-xl p-8 mt-6">
          <h2 className="text-2xl font-bold mb-2">
            Your stack looks efficient.
          </h2>

          <p className="text-gray-500">
            We couldn't identify major savings opportunities.
          </p>
        </div>
      )}

      <button
        onClick={prevStep}
        className="mt-10 border px-6 py-3 rounded-lg"
      >
        Back
      </button>
    </div>
  );
}