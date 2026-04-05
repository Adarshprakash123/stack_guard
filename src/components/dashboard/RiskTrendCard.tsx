"use client";

import { Info } from "lucide-react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const data = [
  { date: "12/27", score: 20 },
  { date: "12/28", score: 40 },
  { date: "12/29", score: 20 },
  { date: "12/30", score: 80 },
  { date: "12/31", score: 80 },
];

export function RiskTrendCard() {
  return (
    <div className="flex h-full flex-col rounded-lg border border-gray-200 bg-white p-4 shadow-sm sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-[15px] font-semibold text-gray-900">
            Risk trend over time
          </h3>
        </div>
        <div className="flex items-center gap-2">
          <select
            className="rounded-md border border-gray-200 bg-gray-50 px-3 py-1.5 text-xs font-medium text-gray-700 outline-none focus:ring-2 focus:ring-[#6d28d9]/20"
            defaultValue="5"
            aria-label="Time range"
          >
            <option value="5">5 days</option>
            <option value="7">7 days</option>
            <option value="30">30 days</option>
          </select>
          <button
            type="button"
            className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
            aria-label="Info"
          >
            <Info className="h-4 w-4" />
          </button>
        </div>
      </div>
      <div className="mt-4 h-[230px] w-full flex-1 sm:h-[250px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{ top: 8, right: 12, left: 22, bottom: 10 }}
          >
            <CartesianGrid
              strokeDasharray="0"
              vertical={false}
              stroke="#e5e7eb"
            />
            <XAxis
              dataKey="date"
              tick={{ fontSize: 12, fill: "#6b7280" }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              domain={[0, 100]}
              tickFormatter={(v) => `${v}%`}
              width={58}
              tick={{ fontSize: 12, fill: "#6b7280" }}
              axisLine={false}
              tickLine={false}
              label={{
                value: "Risk score (%)",
                angle: -90,
                position: "left",
                dx: -8,
                style: {
                  fontSize: 12,
                  fill: "#111827",
                  fontWeight: 600,
                  textAnchor: "middle",
                },
              }}
            />
            <Tooltip
              contentStyle={{
                borderRadius: "8px",
                border: "1px solid #e5e7eb",
                fontSize: "12px",
              }}
              formatter={(value) => [
                `${value ?? ""}%`,
                "Risk score",
              ]}
            />
            <Line
              type="linear"
              dataKey="score"
              stroke="#7c3aed"
              strokeWidth={2.25}
              dot={{ r: 5, fill: "#7c3aed", strokeWidth: 0 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-2 flex justify-center text-sm font-medium text-gray-900">
        <span>Date</span>
      </div>
    </div>
  );
}
