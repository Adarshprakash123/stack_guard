import Link from "next/link";
import {
  ArrowRight,
  ChevronRight,
  Fingerprint,
  GitBranch,
  LockKeyhole,
  Radar,
  ShieldAlert,
  Sparkles,
  Swords,
  Waypoints,
} from "lucide-react";
import {
  buildBlastRadiusViewModel,
  type BlastRadiusViewModel,
} from "@/data/blast-radius";
import { type VcsFinding } from "@/data/vcs-findings";

function toneClasses(tone: "critical" | "high" | "medium" | "info") {
  switch (tone) {
    case "critical":
      return "border-red-200 bg-red-50 text-red-700";
    case "high":
      return "border-orange-200 bg-orange-50 text-orange-700";
    case "medium":
      return "border-amber-200 bg-amber-50 text-amber-700";
    default:
      return "border-sky-200 bg-sky-50 text-sky-700";
  }
}

function riskRing(level: BlastRadiusViewModel["risk"]["level"]) {
  if (level === "HIGH") return "from-red-500 to-orange-500";
  if (level === "MEDIUM") return "from-amber-500 to-yellow-500";
  return "from-emerald-500 to-lime-500";
}

function riskBadge(level: BlastRadiusViewModel["risk"]["level"]) {
  if (level === "HIGH") {
    return "border-red-300/40 bg-red-500/15 text-red-100";
  }
  if (level === "MEDIUM") {
    return "border-amber-300/40 bg-amber-500/15 text-amber-100";
  }
  return "border-emerald-300/40 bg-emerald-500/15 text-emerald-100";
}

function sectionTitle(title: string, description: string) {
  return (
    <div>
      <h2 className="text-lg font-semibold text-gray-950">{title}</h2>
      <p className="mt-1 text-sm text-gray-500">{description}</p>
    </div>
  );
}

function renderFactGrid(
  title: string,
  icon: React.ReactNode,
  facts: BlastRadiusViewModel["sourceFacts"]
) {
  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="rounded-xl bg-gray-100 p-2 text-gray-700">{icon}</div>
        <h3 className="text-sm font-semibold text-gray-900">{title}</h3>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {facts.map((fact) => (
          <div
            key={`${title}-${fact.label}`}
            className="rounded-xl border border-gray-100 bg-gray-50 px-4 py-3"
          >
            <p className="text-xs uppercase tracking-[0.16em] text-gray-400">
              {fact.label}
            </p>
            <span
              className={`mt-2 inline-flex rounded-full border px-2.5 py-1 text-xs font-semibold ${toneClasses(
                fact.tone ?? "info"
              )}`}
            >
              {fact.value}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

export function BlastRadiusPage({ finding }: { finding: VcsFinding }) {
  const insight = buildBlastRadiusViewModel(finding);

  return (
    <div className="mx-auto max-w-[1600px]">
      <nav className="flex flex-wrap items-center gap-1 text-xs text-gray-500">
        <Link href="/dashboard" className="hover:text-[#6d28d9]">
          Dashboard
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link href="/dashboard/findings/vcs" className="hover:text-[#6d28d9]">
          Findings for VCS
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="text-gray-700">Blast Radius Insight</span>
      </nav>

      <section className="mt-5 overflow-hidden rounded-[24px] border border-[#e9ddff] bg-[radial-gradient(circle_at_top_left,_rgba(109,40,217,0.16),_transparent_32%),linear-gradient(135deg,#1b1033_0%,#251245_40%,#ffffff_100%)] p-4 text-white shadow-[0_24px_80px_rgba(76,29,149,0.18)] sm:p-6 lg:rounded-[28px] lg:p-8">
        <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-violet-100">
              Blast Radius
              <Sparkles className="h-3.5 w-3.5" />
            </div>
            <h1 className="mt-4 max-w-3xl text-2xl font-semibold tracking-tight text-white sm:text-3xl lg:text-4xl">
              {insight.headline}
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-violet-100/90 lg:text-base">
              {insight.summary}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <span
                className={`rounded-full border px-3 py-1.5 text-sm font-medium ${riskBadge(
                  insight.risk.level
                )}`}
              >
                {insight.blastRadiusLabel}
              </span>
              <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-sm font-medium text-violet-50">
                {insight.exposureWindow}
              </span>
              <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-sm font-medium text-violet-50">
                {insight.permissions.length} permission groups
              </span>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 xl:grid-cols-1">
            <div className="rounded-2xl border border-white/12 bg-white/10 p-4 backdrop-blur">
              <p className="text-xs uppercase tracking-[0.2em] text-violet-100/70">
                Risk score
              </p>
              <div className="mt-3 flex items-center gap-4">
                <div
                  className={`flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br ${riskRing(
                    insight.risk.level
                  )} text-2xl font-semibold text-white shadow-lg`}
                >
                  {insight.risk.score}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">
                    {insight.risk.level} risk
                  </p>
                  <p className="mt-1 max-w-[12rem] text-sm text-violet-50/90">
                    Derived from real permissions, restriction status, and service reach.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-white/12 bg-white/10 p-4 backdrop-blur">
              <p className="text-xs uppercase tracking-[0.2em] text-violet-100/70">
                Actions possible
              </p>
              <p className="mt-3 text-sm leading-6 text-violet-50/90">
                {insight.actionsPossible[0] ?? "No direct attacker action inferred from payload."}
              </p>
            </div>

            <div className="rounded-2xl border border-white/12 bg-white/10 p-4 backdrop-blur">
              <p className="text-xs uppercase tracking-[0.2em] text-violet-100/70">
                Affected assets
              </p>
              <p className="mt-3 text-sm leading-6 text-violet-50/90">
                {insight.affectedAssets[0] ?? "No affected assets inferred from payload."}
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
          {sectionTitle(
            "Blast Radius Flow",
            "This flow is generated from the real payload: repository exposure leads into service permissions, affected assets, and final blast radius."
          )}
          <div className="mt-6 overflow-x-auto pb-2">
            <div className="flex min-w-max items-center gap-4">
              {insight.flow.map((node, index) => (
                <div key={`${node.step}-${node.label}`} className="flex items-center gap-4">
                  <div className={`w-[190px] rounded-2xl border px-4 py-4 sm:w-[220px] ${toneClasses(node.tone)}`}>
                    <p className="text-xs uppercase tracking-[0.18em] opacity-70">
                      {node.step}
                    </p>
                    <p className="mt-2 text-sm font-semibold">{node.label}</p>
                    <p className="mt-1 text-xs leading-5 opacity-90">{node.meta}</p>
                  </div>
                  {index < insight.flow.length - 1 ? (
                    <ArrowRight className="h-5 w-5 text-[#6d28d9]" />
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
          {sectionTitle(
            "Actions Possible",
            "These attacker actions are inferred directly from the payload fields such as SendGrid scopes, Postman roles/workspaces, and OpenAI endpoints."
          )}
          <div className="mt-5 space-y-3">
            {insight.actionsPossible.map((action) => (
              <article
                key={action}
                className="flex gap-3 rounded-2xl border border-gray-200 bg-gray-50 p-4"
              >
                <div className="rounded-xl border border-red-200 bg-red-50 p-2 text-red-700">
                  <Swords className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-gray-900">{action}</h3>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-6">
          {renderFactGrid(
            "Exposure facts",
            <GitBranch className="h-4 w-4" />,
            insight.sourceFacts
          )}
          {renderFactGrid(
            "Identity facts",
            <Fingerprint className="h-4 w-4" />,
            insight.identityFacts
          )}
        </div>

        <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
          {sectionTitle(
            "Permission Reach",
            "Every permission group shown here is computed from the raw JSON payload, not hand-written summaries."
          )}
          <div className="mt-5 grid max-h-[520px] gap-3 overflow-y-auto pr-1 md:grid-cols-2">
            {insight.permissions.map((permission) => (
              <div
                key={`${permission.scope}-${permission.subScope ?? "root"}-${permission.access}`}
                className="rounded-2xl border border-gray-200 bg-gray-50 p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-gray-900">
                      {permission.scope}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      {permission.subScope || "Primary scope"}
                    </p>
                  </div>
                  <span className="rounded-full border border-violet-200 bg-violet-50 px-2.5 py-1 text-[11px] font-semibold text-violet-700">
                    {permission.count} signal{permission.count === 1 ? "" : "s"}
                  </span>
                </div>
                <div className="mt-4 flex items-start gap-2 text-sm text-gray-600">
                  <LockKeyhole className="mt-0.5 h-4 w-4 shrink-0 text-gray-400" />
                  <div>
                    <p>{permission.access}</p>
                    {permission.detail ? (
                      <p className="mt-1 text-xs text-gray-500">{permission.detail}</p>
                    ) : null}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_1fr]">
        <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
          {sectionTitle(
            "Affected Assets",
            "These assets are pulled from the actual JSON fields: scopes, workspaces, organizations, and endpoints."
          )}
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {insight.affectedAssets.map((asset) => (
              <div
                key={asset}
                className="flex gap-3 rounded-2xl border border-gray-200 bg-gray-50 p-4"
              >
                <div className="rounded-xl border border-sky-200 bg-sky-50 p-2 text-sky-700">
                  <Radar className="h-4 w-4" />
                </div>
                <p className="text-sm font-medium text-gray-900">{asset}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
          {sectionTitle(
            "Why This Matters",
            "This summary is generated from normalized payload facts instead of provider-specific hardcoded copy."
          )}
          <div className="mt-5 space-y-3">
            <div className="rounded-2xl border border-gray-200 bg-gray-50 p-4">
              <div className="flex items-center gap-3">
                <ShieldAlert className="h-4 w-4 text-red-600" />
                <h3 className="text-sm font-semibold text-gray-900">
                  Risk is data-backed
                </h3>
              </div>
              <p className="mt-2 text-sm leading-6 text-gray-600">
                {insight.risk.level} blast radius is computed from permission count,
                write capability, and restriction status in the source payload.
              </p>
            </div>
            <div className="rounded-2xl border border-gray-200 bg-gray-50 p-4">
              <div className="flex items-center gap-3">
                <Waypoints className="h-4 w-4 text-violet-600" />
                <h3 className="text-sm font-semibold text-gray-900">
                  Flow comes from payload
                </h3>
              </div>
              <p className="mt-2 text-sm leading-6 text-gray-600">
                Service, permissions, assets, and blast-radius label all come from
                the normalized JSON for the clicked finding.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
