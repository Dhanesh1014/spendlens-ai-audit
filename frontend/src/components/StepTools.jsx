import { useState } from "react";
import { TOOL_DATA } from "../data/toolData";

export default function StepTools({
  auditData,
  setAuditData,
  nextStep,
}) {

  const [tool, setTool] = useState({
    name: "",
    plan: "",
    seats: "",
    spend: "",
  });

  const addTool = () => {
    

    if (!tool.name || !tool.plan) return;

    setAuditData({
      ...auditData,
      tools: [...auditData.tools, tool],
    });

    setTool({
      name: "",
      plan: "",
      seats: "",
      spend: "",
    });
  };

  const removeTool = (indexToRemove) => {

  const updatedTools =
    auditData.tools.filter(
      (_, index) => index !== indexToRemove
    );

  setAuditData({
    ...auditData,
    tools: updatedTools,
  });
};

  return (
    <div className="bg-white p-10 rounded-2xl shadow-sm">

      <h1 className="text-5xl font-bold mb-4">
        What AI tools do you pay for?
      </h1>

      <p className="text-gray-500 mb-10">
        Add all subscriptions your team uses.
      </p>

      <div className="space-y-4">

        <select
  value={tool.name}
  onChange={(e) =>
    setTool({
      ...tool,
      name: e.target.value,
      plan: "",
    })
  }
  className="w-full border p-4 rounded-lg"
>
  <option value="">
    Select Tool
  </option>

  {Object.keys(TOOL_DATA).map((item) => (
    <option key={item} value={item}>
      {item}
    </option>
  ))}
</select>

        <select
  value={tool.plan}
  onChange={(e) =>
    setTool({
      ...tool,
      plan: e.target.value,
    })
  }
  className="w-full border p-4 rounded-lg"
>
  <option value="">
    Select Plan
  </option>

  {tool.name &&
    TOOL_DATA[tool.name]?.map((plan) => (
      <option key={plan} value={plan}>
        {plan}
      </option>
    ))}
</select>
        <input
          type="number"
          placeholder="Seats"
          value={tool.seats}
          onChange={(e) =>
            setTool({ ...tool, seats: e.target.value })
          }
          className="w-full border p-4 rounded-lg"
        />

        <input
          type="number"
          placeholder="Monthly Spend"
          value={tool.spend}
          onChange={(e) =>
            setTool({ ...tool, spend: e.target.value })
          }
          className="w-full border p-4 rounded-lg"
        />

        <button
          onClick={addTool}
          className="bg-black text-white px-6 py-3 rounded-lg"
        >
          Add Tool
        </button>
      </div>

      {/* Added Tools */}

      <div className="mt-10 space-y-4">

        {auditData.tools.map((item, index) => (
          <div
  key={index}
  className="border p-5 rounded-xl flex justify-between items-start bg-white"
>

  <div>
    <h2 className="font-bold text-xl">
      {item.name}
    </h2>

    <p className="text-gray-500">
      {item.plan}
    </p>

    <p className="mt-2">
      {item.seats} seats
    </p>

    <p>
      ${item.spend}/month
    </p>
  </div>

  <button
    onClick={() => removeTool(index)}
    className="
      text-red-500
      border
      border-red-200
      px-4
      py-2
      rounded-lg
      hover:bg-red-50
    "
  >
    Remove
  </button>

</div>
        ))}
      </div>

      <button
        onClick={nextStep}
        className="mt-10 bg-black text-white px-8 py-4 rounded-lg"
      >
        Continue
      </button>
    </div>
  );
}