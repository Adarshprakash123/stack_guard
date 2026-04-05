"use client";

import { useMemo, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from "recharts";

const tabs = [
  "VCS",
  "Storage/buckets",
  "Cloud infra",
  "Directory services",
] as const;

const barData = [
  { name: "Slack", label: "slack", critical: 0, risky: 3, detail: { total: 3, critical: 3, risky: 0, gitlab: 2, github: 1 } },
  { name: "GitHub", label: "github", critical: 0, risky: 3, detail: { total: 3, critical: 3, risky: 0, gitlab: 1, github: 2 } },
  { name: "PostgreSQL", label: "postgres", critical: 0, risky: 3, detail: { total: 3, critical: 3, risky: 0, gitlab: 2, github: 1 } },
  { name: "AI", label: "ai", critical: 2, risky: 0, detail: { total: 2, critical: 2, risky: 0, gitlab: 1, github: 1 } },
  { name: "GitLab", label: "gitlab", critical: 2, risky: 0, detail: { total: 2, critical: 2, risky: 0, gitlab: 2, github: 0 } },
  { name: "OpenAI", label: "openai", critical: 1, risky: 1, detail: { total: 2, critical: 1, risky: 1, gitlab: 1, github: 1 } },
  { name: "Key", label: "key", critical: 0, risky: 1, detail: { total: 1, critical: 0, risky: 1, gitlab: 1, github: 0 } },
  { name: "Atlassian", label: "atlassian", critical: 0, risky: 1, detail: { total: 1, critical: 0, risky: 1, gitlab: 1, github: 0 } },
  { name: "Bot", label: "bot", critical: 1, risky: 0, detail: { total: 1, critical: 1, risky: 0, gitlab: 0, github: 1 } },
  { name: "Postman", label: "postman", critical: 1, risky: 0, detail: { total: 1, critical: 1, risky: 0, gitlab: 0, github: 1 } },
  { name: "Others", label: "others", critical: 2, risky: 3, detail: { total: 5, critical: 2, risky: 3, gitlab: 3, github: 2 } },
] as const;

type Detail = (typeof barData)[number]["detail"] & {
  title: string;
  label: (typeof barData)[number]["label"];
};

function DetailIcon({ label }: { label: (typeof barData)[number]["label"] }) {
  const cls = "flex h-8 w-8 items-center justify-center";

  switch (label) {
    case "slack":
      return (
        <span className={cls}>
          <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden>
            <rect x="10" y="1" width="4" height="9" rx="2" fill="#36C5F0" />
            <rect x="14" y="10" width="9" height="4" rx="2" fill="#2EB67D" />
            <rect x="10" y="14" width="4" height="9" rx="2" fill="#ECB22E" />
            <rect x="1" y="10" width="9" height="4" rx="2" fill="#E01E5A" />
          </svg>
        </span>
      );
    case "github":
      return (
        <span className={cls}>
          <svg viewBox="0 0 24 24" className="h-6 w-6 text-[#111827]" fill="currentColor" aria-hidden>
            <path d="M12 0a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.05c-3.34.73-4.04-1.42-4.04-1.42-.54-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49 1 .11-.78.42-1.31.76-1.61-2.67-.31-5.47-1.34-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.31-.54-1.53.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.3-1.55 3.3-1.23 3.3-1.23.66 1.65.24 2.87.12 3.18.77.84 1.24 1.9 1.24 3.22 0 4.6-2.8 5.62-5.48 5.92.43.37.82 1.1.82 2.23v3.3c0 .32.22.69.82.57A12 12 0 0 0 12 0Z" />
          </svg>
        </span>
      );
    case "postgres":
      return <span className={`${cls} text-[30px] font-bold text-[#336791]`}>🐘</span>;
    case "ai":
      return <span className={`${cls} text-[18px] font-semibold text-[#1f2937]`}>AI</span>;
    case "gitlab":
      return <span className={`${cls} text-[28px]`}>🦊</span>;
    case "openai":
      return <span className={`${cls} text-[24px]`}>◎</span>;
    case "key":
      return <span className={`${cls} text-[24px]`}>🔑</span>;
    case "atlassian":
      return <span className={`${cls} text-[24px] text-[#2563eb]`}>▲</span>;
    case "bot":
      return <span className={`${cls} text-[24px]`}>🤖</span>;
    case "postman":
      return <span className={`${cls} text-[28px] text-[#111827]`}>g</span>;
    default:
      return <span className={`${cls} text-xs text-gray-700`}>Others</span>;
  }
}

export function NhiPostureSection() {
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]>("VCS");
  const [activeDetail, setActiveDetail] = useState<Detail>({
    title: "Slack",
    label: "slack",
    ...barData[0].detail,
  });

  const chartData = useMemo(
    () =>
      barData.map((item) => ({
        ...item,
        icon: item.label,
      })),
    []
  );

  return (
    <section>
      <div className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold tracking-tight text-gray-900 sm:text-[30px]">
          Non Human Identity Posture
        </h2>
        <div className="flex flex-wrap gap-5 border-b border-gray-200 sm:gap-8">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`border-b-2 pb-3 text-base transition sm:text-[18px] ${
                activeTab === tab
                  ? "border-[#6d28d9] text-gray-900"
                  : "border-transparent text-gray-600 hover:text-gray-900"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
          <h3 className="text-lg font-semibold text-gray-900">
            Top 10 secret types in cloud storage
          </h3>
          <div className="flex flex-wrap items-center gap-4 text-xs text-gray-700 sm:gap-6">
            <span className="flex items-center gap-2">
              <span className="h-4 w-4 bg-[#fde68a]" />
              Critical
            </span>
            <span className="flex items-center gap-2">
              <span className="h-4 w-4 bg-[#fca5a5]" />
              Risky
            </span>
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-6 xl:flex-row">
          <div className="min-w-0 flex-1">
            <ResponsiveContainer width="100%" height={380}>
              <BarChart
                data={chartData}
                margin={{ top: 8, right: 12, left: 0, bottom: 38 }}
                barCategoryGap="22%"
                onMouseMove={(state) => {
                  const row = (
                    state as { activePayload?: { payload?: (typeof chartData)[number] }[] }
                  ).activePayload?.[0]?.payload;
                  if (row) {
                    setActiveDetail({
                      title: row.name,
                      label: row.label,
                      ...row.detail,
                    });
                  }
                }}
              >
                <CartesianGrid vertical={false} stroke="#e5e7eb" />
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={({ x, y, payload }) => {
                    const row = chartData.find((item) => item.name === payload.value);
                    if (!row) return null;

                    return (
                      <g transform={`translate(${x},${y})`}>
                        <foreignObject x={-22} y={10} width={44} height={40}>
                          <div className="flex h-full items-center justify-center">
                            <DetailIcon label={row.label} />
                          </div>
                        </foreignObject>
                        {row.label === "others" ? (
                          <text
                            x={0}
                            y={52}
                            textAnchor="middle"
                            fill="#111827"
                            fontSize="12"
                          >
                            Others
                          </text>
                        ) : null}
                      </g>
                    );
                  }}
                />
                <YAxis
                  domain={[0, 10]}
                  ticks={[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: "#111827" }}
                  width={46}
                  label={{
                    value: "Total Secrets",
                    angle: -90,
                    position: "insideLeft",
                    dx: -8,
                    style: {
                      fontSize: 14,
                      fill: "#111827",
                      fontWeight: 600,
                      textAnchor: "middle",
                    },
                  }}
                />
                <Legend content={() => null} />
                <Bar dataKey="critical" stackId="a" radius={[3, 3, 0, 0]} barSize={30}>
                  {chartData.map((entry) => (
                    <Cell key={`${entry.name}-critical`} fill="#fef3c7" stroke="#fcd34d" />
                  ))}
                </Bar>
                <Bar dataKey="risky" stackId="a" radius={[3, 3, 0, 0]} barSize={30}>
                  {chartData.map((entry) => (
                    <Cell key={`${entry.name}-risky`} fill="#fecaca" stroke="#f87171" />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <aside className="w-full shrink-0 xl:w-[255px]">
            <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <DetailIcon label={activeDetail.label} />
                  <span className="text-[18px] font-medium text-gray-900">
                    {activeDetail.title}
                  </span>
                </div>
                <button
                  type="button"
                  className="rounded-md bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600"
                >
                  View more
                </button>
              </div>

              <dl className="mt-4 space-y-3 text-sm text-gray-900">
                <div className="flex justify-between">
                  <dt>Selected value</dt>
                  <dd>{activeDetail.total}</dd>
                </div>
                <div className="flex justify-between">
                  <dt>Total</dt>
                  <dd>{activeDetail.total}</dd>
                </div>
                <div className="flex justify-between">
                  <dt>Critical</dt>
                  <dd>{activeDetail.critical}</dd>
                </div>
                <div className="flex justify-between">
                  <dt>Risky</dt>
                  <dd>{activeDetail.risky}</dd>
                </div>
              </dl>

              <div className="mt-5">
                <p className="text-[15px] font-medium text-gray-900">
                  Source breakdown
                </p>
                <dl className="mt-3 space-y-3 text-sm text-gray-900">
                  <div className="flex justify-between">
                    <dt>Gitlab</dt>
                    <dd>{activeDetail.gitlab}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt>Github</dt>
                    <dd>{activeDetail.github}</dd>
                  </div>
                </dl>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
