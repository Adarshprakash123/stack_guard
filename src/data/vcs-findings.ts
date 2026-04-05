import openaiJson from "@/data/openai.json";
import postmanJson from "@/data/postman.json";
import sendgridJson from "@/data/sendgrid.json";

export type Severity = "Critical" | "High" | "Low";

/** Maps to legend colors on the VCS page */
export type WorkflowKind = "auto_fix" | "ticket" | "rotate" | "vault";
export type DetectorKey = "sendgrid" | "postman" | "openai";
export type SendgridPayload = typeof sendgridJson;
export type PostmanPayload = typeof postmanJson;
export type OpenaiPayload = typeof openaiJson;
export type ProviderPayload = SendgridPayload | PostmanPayload | OpenaiPayload;

export type VcsFinding = {
  id: string;
  severity: Severity;
  detectorType: string;
  detectorKey: DetectorKey;
  payload: ProviderPayload;
  gitProvider: "github" | "gitlab" | "bitbucket";
  secretPreview: string;
  occurrences: number;
  statuses: { kind: WorkflowKind; label: string }[];
};

const detectors: { name: string; key: DetectorKey; payload: ProviderPayload }[] = [
  { name: "sendgrid", key: "sendgrid", payload: sendgridJson },
  { name: "Postman", key: "postman", payload: postmanJson },
  { name: "OpenAI", key: "openai", payload: openaiJson },
];

const statusPresets: VcsFinding["statuses"][] = [
  [{ kind: "auto_fix", label: "Auto fixed" }],
  [{ kind: "ticket", label: "Ticket created" }],
  [{ kind: "rotate", label: "Rotated" }],
  [{ kind: "vault", label: "Moved to vault" }],
  [
    { kind: "auto_fix", label: "Auto fixed" },
    { kind: "ticket", label: "Ticket created" },
  ],
];

function mulberry32(seed: number) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const rnd = mulberry32(42);

function pick<T>(arr: T[]): T {
  return arr[Math.floor(rnd() * arr.length)]!;
}

export const VCS_FINDINGS_SEED: VcsFinding[] = Array.from(
  { length: 178 },
  (_, i) => {
    const det = detectors[i % detectors.length]!;
    const sev: Severity =
      det.key === "sendgrid"
        ? "Critical"
        : det.key === "postman"
          ? "High"
          : "Low";
    const gp = pick([
      "github",
      "gitlab",
      "bitbucket",
    ] as VcsFinding["gitProvider"][]);
    return {
      id: `vcs-${i + 1}`,
      severity: sev,
      detectorType: det.name,
      detectorKey: det.key,
      payload: det.payload,
      gitProvider: gp,
      secretPreview: "•".repeat(12 + (i % 5)),
      occurrences: 5,
      statuses: pick(statusPresets),
    };
  }
);
