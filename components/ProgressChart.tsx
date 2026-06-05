"use client";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

const data = [
  { month: "Jan", progress: 20 },
  { month: "Feb", progress: 35 },
  { month: "Mar", progress: 45 },
  { month: "Apr", progress: 60 },
  { month: "May", progress: 75 },
  { month: "Jun", progress: 90 },
];

export default function ProgressChart() {
  return (
    <article className="bg-[#151515] border border-zinc-800 rounded-[28px] p-8">
      <h2 className="text-white text-3xl font-semibold mb-8">
        Learning Progress
      </h2>

      <div className="h-[320px] w-full">
        <ResponsiveContainer width="99%" height={300}>
          <LineChart data={data}>
            <CartesianGrid
              stroke="#27272a"
              strokeDasharray="4 4"
            />

            <XAxis
              dataKey="month"
              stroke="#a1a1aa"
            />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="progress"
              stroke="#22d3ee"
              strokeWidth={4}
              dot={{
                r: 6,
                fill: "#22d3ee",
              }}
              activeDot={{
                r: 8,
              }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <p>
        className="hover:scale-[1.02]
        transition-all
        duration-300"
      </p>
    </article>
  );
}