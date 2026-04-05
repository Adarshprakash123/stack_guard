"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  ChevronDown,
  Copy,
  Download,
  Eye,
  Filter,
  RefreshCw,
  Search,
  Signal,
  X,
} from "lucide-react";
import {
  VCS_FINDINGS_SEED,
  type DetectorKey,
  type VcsFinding,
  type WorkflowKind,
} from "@/data/vcs-findings";

const PAGE_SIZE = 10;

type SortKey = "severity" | "detector" | "occurrences";

const sortLabels: Record<SortKey, string> = {
  severity: "Severity",
  detector: "Detector type",
  occurrences: "Occurrences",
};

const severityOrder: Record<VcsFinding["severity"], number> = {
  Critical: 0,
  High: 1,
  Low: 2,
};

function statusPillClass(kind: WorkflowKind): string {
  switch (kind) {
    case "auto_fix":
      return "bg-pink-100 text-pink-800 border-pink-200";
    case "ticket":
      return "bg-emerald-100 text-emerald-800 border-emerald-200";
    case "rotate":
      return "bg-sky-100 text-sky-800 border-sky-200";
    case "vault":
      return "bg-amber-100 text-amber-900 border-amber-200";
    default:
      return "bg-gray-100 text-gray-700 border-gray-200";
  }
}

function severityBadge(sev: VcsFinding["severity"]) {
  const isCrit = sev === "Critical";
  const isHigh = sev === "High";
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-xs font-semibold ${
        isCrit
          ? "border-red-200 bg-red-50 text-red-700"
          : isHigh
            ? "border-orange-200 bg-orange-50 text-orange-700"
            : "border-emerald-200 bg-emerald-50 text-emerald-700"
      }`}
    >
      <Signal className="h-3 w-3" />
      {sev}
    </span>
  );
}

function DetectorIcon({ k }: { k: DetectorKey }) {
  if (k === "sendgrid") {
    return (
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-sky-200 bg-sky-50">
        <Image
          src="/sendgrid-svgrepo-com.svg"
          alt=""
          width={16}
          height={16}
          className="h-4 w-4"
          aria-hidden
        />
      </span>
    );
  }

  if (k === "postman") {
    return (
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-orange-200 bg-orange-50">
        <Image
          src="/postman-icon-svgrepo-com.svg"
          alt=""
          width={16}
          height={16}
          className="h-4 w-4"
          aria-hidden
        />
      </span>
    );
  }

  return (
    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-emerald-200 bg-emerald-50">
      <Image
        src="/openai-svgrepo-com.svg"
        alt=""
        width={16}
        height={16}
        className="h-4 w-4"
        aria-hidden
      />
    </span>
  );
}

function GitIcon() {
  return (
    <svg
      className="h-4.5 w-4.5 text-gray-800"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M12 0C5.373 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.562 21.798 24 17.302 24 12c0-6.627-5.373-12-12-12Z" />
    </svg>
  );
}

export function VcsFindingsPage() {
  const [loading, setLoading] = useState(true);
  const [rows, setRows] = useState<VcsFinding[]>([]);
  const [search, setSearch] = useState("");
  const [sortKey, setSortKey] = useState<SortKey>("occurrences");
  const [sortOpen, setSortOpen] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [filterSeverity, setFilterSeverity] = useState<
    "all" | "Critical" | "High" | "Low"
  >(
    "all"
  );
  const [filterStatus, setFilterStatus] = useState<"all" | WorkflowKind>("all");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [visibleSecret, setVisibleSecret] = useState<string | null>(null);

  useEffect(() => {
    const t = setTimeout(() => {
      setRows(VCS_FINDINGS_SEED);
      setLoading(false);
    }, 700);
    return () => clearTimeout(t);
  }, []);

  const filtered = useMemo(() => {
    let list = rows;
    const q = search.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (r) =>
          r.detectorType.toLowerCase().includes(q) ||
          r.id.toLowerCase().includes(q) ||
          r.gitProvider.includes(q)
      );
    }
    if (filterSeverity !== "all") {
      list = list.filter((r) => r.severity === filterSeverity);
    }
    if (filterStatus !== "all") {
      list = list.filter((r) =>
        r.statuses.some((s) => s.kind === filterStatus)
      );
    }
    const sorted = [...list].sort((a, b) => {
      if (sortKey === "severity") {
        const d = severityOrder[a.severity] - severityOrder[b.severity];
        return d !== 0 ? d : a.detectorType.localeCompare(b.detectorType);
      }
      if (sortKey === "detector") {
        return a.detectorType.localeCompare(b.detectorType);
      }
      return b.occurrences - a.occurrences;
    });
    return sorted;
  }, [rows, search, filterSeverity, filterStatus, sortKey]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageSafe = Math.min(page, totalPages);
  const pageRows = useMemo(() => {
    const start = (pageSafe - 1) * PAGE_SIZE;
    return filtered.slice(start, start + PAGE_SIZE);
  }, [filtered, pageSafe]);

  const toggleSelect = useCallback((id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const toggleSelectAllOnPage = useCallback(() => {
    const ids = pageRows.map((r) => r.id);
    const allOn = ids.every((id) => selected.has(id));
    setSelected((prev) => {
      const next = new Set(prev);
      if (allOn) ids.forEach((id) => next.delete(id));
      else ids.forEach((id) => next.add(id));
      return next;
    });
  }, [pageRows, selected]);

  const clearFilters = useCallback(() => {
    setSearch("");
    setFilterSeverity("all");
    setFilterStatus("all");
    setPage(1);
  }, []);

  const hasFilters =
    search.trim() !== "" || filterSeverity !== "all" || filterStatus !== "all";

  return (
    <div className="mx-auto min-w-0 max-w-[1600px]">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold text-gray-900 sm:text-2xl">
              Findings for VCS
            </h1>
            <button
              type="button"
              className="rounded p-1 text-gray-400 hover:bg-gray-200 hover:text-gray-600"
              aria-label="Refresh"
              onClick={() => {
                setLoading(true);
                setTimeout(() => {
                  setRows([...VCS_FINDINGS_SEED]);
                  setLoading(false);
                }, 500);
              }}
            >
              <RefreshCw className="h-4 w-4" />
            </button>
          </div>
          <p className="mt-1 text-sm text-gray-500">
            {loading ? "Loading findings…" : `${filtered.length} findings`}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setSortOpen((o) => !o);
                  setFilterOpen(false);
                }}
                className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50"
              >
                Sort data
                <ChevronDown className="h-4 w-4 text-gray-400" />
              </button>
              {sortOpen ? (
                <>
                  <button
                    type="button"
                    className="fixed inset-0 z-10 cursor-default bg-transparent"
                    aria-label="Close"
                    onClick={() => setSortOpen(false)}
                  />
                  <ul className="absolute left-0 z-20 mt-1 w-48 rounded-lg border border-gray-200 bg-white py-1 shadow-lg">
                    {(Object.keys(sortLabels) as SortKey[]).map((k) => (
                      <li key={k}>
                        <button
                          type="button"
                          className={`w-full px-3 py-2 text-left text-sm hover:bg-gray-50 ${
                            sortKey === k ? "font-medium text-[#6d28d9]" : ""
                          }`}
                          onClick={() => {
                            setSortKey(k);
                            setSortOpen(false);
                            setPage(1);
                          }}
                        >
                          {sortLabels[k]}
                        </button>
                      </li>
                    ))}
                  </ul>
                </>
              ) : null}
            </div>

            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setFilterOpen((o) => !o);
                  setSortOpen(false);
                }}
                className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50"
              >
                <Filter className="h-4 w-4" />
                Filter
              </button>
              {filterOpen ? (
                <>
                  <button
                    type="button"
                    className="fixed inset-0 z-10 cursor-default bg-transparent"
                    aria-label="Close"
                    onClick={() => setFilterOpen(false)}
                  />
                  <div className="absolute left-0 z-20 mt-1 w-64 rounded-lg border border-gray-200 bg-white p-4 shadow-lg">
                    <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
                      Severity
                    </p>
                    <select
                      className="mt-2 w-full rounded-lg border border-gray-200 px-2 py-2 text-sm"
                      value={filterSeverity}
                      onChange={(e) => {
                        setFilterSeverity(
                          e.target.value as typeof filterSeverity
                        );
                        setPage(1);
                      }}
                    >
                      <option value="all">All</option>
                      <option value="Critical">Critical</option>
                      <option value="High">High</option>
                      <option value="Low">Low</option>
                    </select>
                    <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-gray-400">
                      Workflow
                    </p>
                    <select
                      className="mt-2 w-full rounded-lg border border-gray-200 px-2 py-2 text-sm"
                      value={filterStatus}
                      onChange={(e) => {
                        setFilterStatus(e.target.value as typeof filterStatus);
                        setPage(1);
                      }}
                    >
                      <option value="all">All</option>
                      <option value="auto_fix">Auto fix</option>
                      <option value="ticket">Create ticket</option>
                      <option value="rotate">Rotate</option>
                      <option value="vault">Move to vault</option>
                    </select>
                    <button
                      type="button"
                      className="mt-3 w-full rounded-lg bg-[#6d28d9] py-2 text-sm font-medium text-white hover:bg-[#5b21b6]"
                      onClick={() => {
                        setFilterOpen(false);
                        setPage(1);
                      }}
                    >
                      Apply
                    </button>
                  </div>
                </>
              ) : null}
            </div>

            <button
              type="button"
              disabled={!hasFilters}
              onClick={clearFilters}
              className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <X className="h-4 w-4" />
              Clear filter
            </button>
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <div className="relative w-full max-w-xl flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            type="search"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search a finding..."
            className="w-full rounded-lg border border-gray-200 bg-white py-2.5 pl-10 pr-4 text-sm outline-none ring-[#6d28d9]/20 focus:ring-2"
          />
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between xl:justify-end">
          <div className="flex flex-wrap items-center gap-2 text-[11px] text-gray-600">
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-2 shadow-sm">
              <span className="h-2.5 w-2.5 rounded-sm bg-pink-400" />
              Auto fix
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-2 shadow-sm">
              <span className="h-2.5 w-2.5 rounded-sm bg-emerald-500" />
              Create ticket
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-2 shadow-sm">
              <span className="h-2.5 w-2.5 rounded-sm bg-sky-500" />
              Rotate
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-2 shadow-sm">
              <span className="h-2.5 w-2.5 rounded-sm bg-amber-400" />
              Move to vault
            </span>
          </div>
          <div className="flex items-center gap-2 sm:ml-1">
            <button
              type="button"
              className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Ignore
            </button>
            <button
              type="button"
              className="rounded-lg border border-gray-200 bg-white p-2 text-gray-600 hover:bg-gray-50"
              aria-label="Export"
            >
              <Download className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="mt-4 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        {loading ? (
          <div className="flex flex-col items-center justify-center gap-3 py-24 text-gray-500">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#6d28d9] border-t-transparent" />
            <p className="text-sm">Loading findings…</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-2 py-24 text-center">
            <p className="text-sm font-medium text-gray-900">No findings match</p>
            <p className="max-w-sm text-sm text-gray-500">
              Try clearing filters or search, or adjust your filter criteria.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-2 text-sm font-medium text-[#6d28d9] hover:underline"
            >
              Clear all filters
            </button>
          </div>
        ) : (
          <>
            <div className="space-y-3 p-3 lg:hidden sm:p-4">
              {pageRows.map((row) => (
                <article
                  key={row.id}
                  className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm"
                >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-2">
                    <DetectorIcon k={row.detectorKey} />
                    <div className="min-w-0">
                      <p className="truncate font-medium text-gray-900">
                        {row.detectorType}
                      </p>
                      <div className="mt-1 flex items-center gap-2 text-sm text-gray-500">
                        <GitIcon />
                        <span>{row.gitProvider}</span>
                      </div>
                    </div>
                  </div>
                  {severityBadge(row.severity)}
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-gray-400">
                      Secret
                    </p>
                    <div className="mt-1 flex items-center gap-2 font-mono text-xs text-gray-600">
                      <span>
                        {visibleSecret === row.id
                          ? "sk_live_••••••••••••"
                          : row.secretPreview}
                      </span>
                      <button
                        type="button"
                        className="rounded p-1 text-gray-400 hover:bg-gray-200 hover:text-gray-700"
                        aria-label="Copy secret reference"
                        onClick={() => void navigator.clipboard.writeText(row.id)}
                      >
                        <Copy className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        className="rounded p-1 text-gray-400 hover:bg-gray-200 hover:text-gray-700"
                        aria-label="Toggle secret visibility"
                        onClick={() =>
                          setVisibleSecret((v) => (v === row.id ? null : row.id))
                        }
                      >
                        <Eye className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-gray-400">
                      Occurrences
                    </p>
                    <button
                      type="button"
                      className="mt-1 inline-flex items-center gap-1 font-semibold text-gray-900 hover:text-[#6d28d9]"
                    >
                      {row.occurrences}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div className="mt-4">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-gray-400">
                    Status
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {row.statuses.map((s) => (
                      <span
                        key={`${row.id}-${s.label}`}
                        className={`rounded-md border px-2 py-0.5 text-[11px] font-medium ${statusPillClass(s.kind)}`}
                      >
                        {s.label}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between gap-3">
                  <label className="inline-flex items-center gap-2 text-sm text-gray-600">
                    <input
                      type="checkbox"
                      className="rounded border-gray-300"
                      checked={selected.has(row.id)}
                      onChange={() => toggleSelect(row.id)}
                      aria-label={`Select ${row.id}`}
                    />
                    Select
                  </label>
                  <Link
                    href={`/dashboard/findings/vcs/${row.id}`}
                    className="inline-flex items-center gap-1 rounded-md border border-gray-200 bg-white px-3 py-1.5 text-sm font-medium text-[#6d28d9] hover:bg-gray-50"
                  >
                    Insights
                    <ArrowUpRight className="h-3 w-3" />
                  </Link>
                </div>
                </article>
              ))}
            </div>
            <div className="hidden overflow-x-auto lg:block">
            <table className="w-full min-w-[1100px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50/80 text-xs font-semibold uppercase tracking-wide text-gray-500">
                  <th className="w-10 px-4 py-3">
                    <input
                      type="checkbox"
                      className="rounded border-gray-300"
                      checked={
                        pageRows.length > 0 &&
                        pageRows.every((r) => selected.has(r.id))
                      }
                      onChange={toggleSelectAllOnPage}
                      aria-label="Select all on page"
                    />
                  </th>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">Detector type</th>
                  <th className="px-4 py-3">Git provider</th>
                  <th className="px-4 py-3">Secret</th>
                  <th className="px-4 py-3">Occurrences</th>
                  <th className="px-4 py-3">Blast radius</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {pageRows.map((row) => (
                  <tr
                    key={row.id}
                    className="border-b border-gray-100 transition hover:bg-gray-50/80"
                  >
                    <td className="px-4 py-3 align-middle">
                      <input
                        type="checkbox"
                        className="rounded border-gray-300"
                        checked={selected.has(row.id)}
                        onChange={() => toggleSelect(row.id)}
                        aria-label={`Select ${row.id}`}
                      />
                    </td>
                    <td className="px-4 py-3 align-middle">
                      {severityBadge(row.severity)}
                    </td>
                    <td className="px-4 py-3 align-middle">
                      <div className="flex items-center gap-2">
                        <DetectorIcon k={row.detectorKey} />
                        <span className="font-medium text-gray-800">
                          {row.detectorType}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3 align-middle text-gray-700">
                      <div className="flex items-center gap-2">
                        <GitIcon />
                      </div>
                    </td>
                    <td className="px-4 py-3 align-middle">
                      <div className="flex items-center gap-2 font-mono text-xs text-gray-600">
                        <span>
                          {visibleSecret === row.id
                            ? "sk_live_••••••••••••"
                            : row.secretPreview}
                        </span>
                        <button
                          type="button"
                          className="rounded p-1 text-gray-400 hover:bg-gray-200 hover:text-gray-700"
                          aria-label="Copy secret reference"
                          onClick={() =>
                            void navigator.clipboard.writeText(row.id)
                          }
                        >
                          <Copy className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          className="rounded p-1 text-gray-400 hover:bg-gray-200 hover:text-gray-700"
                          aria-label="Toggle secret visibility"
                          onClick={() =>
                            setVisibleSecret((v) =>
                              v === row.id ? null : row.id
                            )
                          }
                        >
                          <Eye className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                    <td className="px-4 py-3 align-middle">
                      <button
                        type="button"
                        className="inline-flex items-center gap-1 font-semibold text-gray-900 hover:text-[#6d28d9]"
                      >
                        {row.occurrences}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </td>
                    <td className="px-4 py-3 align-middle">
                      <Link
                        href={`/dashboard/findings/vcs/${row.id}`}
                        className="inline-flex items-center gap-1 rounded-md border border-gray-200 bg-white px-2.5 py-1 text-xs font-medium text-[#6d28d9] hover:bg-gray-50"
                      >
                        Insights
                        <ArrowUpRight className="h-3 w-3" />
                      </Link>
                    </td>
                    <td className="px-4 py-3 align-middle">
                      <div className="flex flex-wrap gap-1">
                        {row.statuses.map((s) => (
                          <span
                            key={`${row.id}-${s.label}`}
                            className={`rounded-md border px-2 py-0.5 text-[11px] font-medium ${statusPillClass(s.kind)}`}
                          >
                            {s.label}
                          </span>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            </div>
          </>
        )}
      </div>

      {!loading && filtered.length > 0 ? (
        <div className="mt-4 flex flex-col items-center justify-between gap-3 text-sm text-gray-600 sm:flex-row">
          <p>
            Page <span className="font-semibold text-gray-900">{pageSafe}</span>{" "}
            of <span className="font-semibold text-gray-900">{totalPages}</span>{" "}
            · Showing {pageRows.length} of {filtered.length} findings
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={pageSafe <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 font-medium hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Previous
            </button>
            <button
              type="button"
              disabled={pageSafe >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 font-medium hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
