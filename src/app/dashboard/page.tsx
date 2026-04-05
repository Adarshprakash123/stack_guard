"use client";

import { Download, Filter, Info, RefreshCw } from "lucide-react";
import { SemiGauge } from "@/components/dashboard/SemiGauge";
import { QuickSummary } from "@/components/dashboard/QuickSummary";
import { RiskTrendCard } from "@/components/dashboard/RiskTrendCard";
import { NhiPostureSection } from "@/components/dashboard/NhiPostureSection";

export default function DashboardPage() {
  return (
    <div className="mx-auto min-w-0 max-w-[1600px] overflow-x-hidden">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-gray-900 sm:text-2xl">
            Security overview
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Last scan completed 15 mins ago · Monitoring 7,760 NHIs
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-lg border border-gray-200 bg-white p-2 text-gray-600 shadow-sm hover:bg-gray-50"
            aria-label="Refresh"
          >
            <RefreshCw className="h-4 w-4" />
          </button>
          <button
            type="button"
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 sm:w-auto"
          >
            <Download className="h-4 w-4" />
            Export data
          </button>
          <button
            type="button"
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 sm:w-auto"
          >
            <Filter className="h-4 w-4" />
            Filter
          </button>
        </div>
      </div>

      <div className="mt-8 grid min-w-0 grid-cols-1 gap-6 lg:grid-cols-2 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.03fr)_minmax(320px,380px)] xl:grid-rows-[270px_327px] xl:gap-x-[10px] xl:gap-y-3 2xl:grid-cols-[424px_435px_380px]">
        <div className="relative h-[270px] min-w-0 rounded-lg border border-gray-200 bg-white p-4 shadow-sm sm:p-5">
          <button
            type="button"
            className="absolute right-4 top-4 rounded p-1 text-gray-400 hover:bg-gray-100"
            aria-label="Info"
          >
            <Info className="h-4 w-4" />
          </button>
          <h3 className="pr-8 text-sm font-semibold text-gray-900">
            Overall risk score
          </h3>
          <SemiGauge
            variant="single"
            value={80}
            fill="#ff5a5f"
            centerTitle="80%"
            centerSubtitle="Medium Risk"
          />
        </div>

        <div className="relative h-[270px] min-w-0 rounded-lg border border-gray-200 bg-white p-4 shadow-sm sm:p-5">
          <button
            type="button"
            className="absolute right-4 top-4 rounded p-1 text-gray-400 hover:bg-gray-100"
            aria-label="Info"
          >
            <Info className="h-4 w-4" />
          </button>
          <h3 className="pr-8 text-sm font-semibold text-gray-900">
            Secrets by severity
          </h3>
          <SemiGauge
            variant="stacked"
            parts={[
              { value: 80, fill: "#ff5a5f" },
              { value: 20, fill: "#ffd44d" },
            ]}
            max={100}
            centerTitle="2060"
            centerSubtitle="Total secrets"
          />
        </div>

        <div className="min-w-0 lg:col-span-2 xl:col-span-1 xl:h-[609px] xl:row-span-2">
          <QuickSummary />
        </div>

        <div className="min-w-0 h-[327px] lg:col-span-2 xl:col-span-2 xl:mt-0">
          <RiskTrendCard />
        </div>

        <div className="mt-6 min-w-0 xl:col-span-3">
          <NhiPostureSection />
        </div>
      </div>
    </div>
  );
}
