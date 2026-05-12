import {

  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,

} from "recharts";

export default function SavingsChart({
  recommendations
}) {

  const chartData =
    recommendations.map((item) => ({
      tool: item.tool,
      savings: item.savings,
    }));

  return (

    <div className="bg-white p-8 rounded-2xl">

      <h2 className="text-2xl font-bold mb-6">
        Savings Breakdown
      </h2>

      <div className="h-[300px]">

        <ResponsiveContainer
          width="100%"
          height="100%"
        >

          <BarChart data={chartData}>

            <XAxis dataKey="tool" />

            <YAxis />

            <Tooltip />

            <Bar
              dataKey="savings"
              radius={[8, 8, 0, 0]}
            />

          </BarChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
}