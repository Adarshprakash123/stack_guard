import {
  type OpenaiPayload,
  type PostmanPayload,
  type SendgridPayload,
  type VcsFinding,
} from "@/data/vcs-findings";

type Tone = "critical" | "high" | "medium" | "info";
type RiskLevel = "HIGH" | "MEDIUM" | "LOW";

export type InsightFact = {
  label: string;
  value: string;
  tone?: Tone;
};

export type PermissionEntry = {
  scope: string;
  subScope?: string;
  access: string;
  count: number;
  detail?: string;
};

export type FlowNode = {
  step: "User" | "Service" | "Permissions" | "Assets" | "Risk";
  label: string;
  meta: string;
  tone: Tone;
};

export type NormalizedInsight = {
  service: string;
  tokenType: string;
  permissionsCount: number;
  hasWriteAccess: boolean;
  isRestricted: boolean;
  assets: string[];
  actions: string[];
  permissions: PermissionEntry[];
  identityFacts: InsightFact[];
};

export type BlastRadiusViewModel = {
  title: string;
  headline: string;
  summary: string;
  risk: { level: RiskLevel; score: number };
  blastRadiusLabel: string;
  exposureWindow: string;
  sourceFacts: InsightFact[];
  identityFacts: InsightFact[];
  permissions: PermissionEntry[];
  actionsPossible: string[];
  affectedAssets: string[];
  flow: FlowNode[];
};

function humanizePermission(permission: string) {
  return permission
    .replace(/\./g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

function uniqueStrings(values: string[]) {
  return [...new Set(values.filter(Boolean))];
}

function prefixMatch(list: string[], prefix: string) {
  return list.some((entry) => entry.startsWith(prefix));
}

export function normalizeSendgrid(payload: SendgridPayload): NormalizedInsight {
  const permissions = payload.scopes.map((scope) => ({
    scope: scope.scope,
    subScope: scope.sub_scope || undefined,
    access: scope.access,
    count: scope.permissions.length,
    detail:
      scope.permissions.length > 0
        ? humanizePermission(scope.permissions[0] ?? "")
        : undefined,
  }));

  const assets = uniqueStrings(
    payload.scopes.map((scope) =>
      [scope.scope, scope.sub_scope].filter(Boolean).join(" · ")
    )
  );

  const actions = uniqueStrings(
    [
      payload.raw_scopes.includes("mail.send")
        ? "Send phishing emails from trusted infrastructure"
        : "",
      prefixMatch(payload.raw_scopes, "api_keys.")
        ? "Manage API keys"
        : "",
      prefixMatch(payload.raw_scopes, "user.profile.")
        ? "Modify user data"
        : "",
      prefixMatch(payload.raw_scopes, "teammates.")
        ? "Manage teammate access"
        : "",
      prefixMatch(payload.raw_scopes, "tracking_settings.")
        ? "Change tracking configuration"
        : "",
      prefixMatch(payload.raw_scopes, "suppression.")
        ? "Modify suppression lists"
        : "",
      prefixMatch(payload.raw_scopes, "user.webhooks.")
        ? "Control event and parse webhooks"
        : "",
    ].filter(Boolean)
  );

  return {
    service: "SendGrid",
    tokenType: payload.key_type,
    permissionsCount: payload.total_raw_scopes,
    hasWriteAccess: payload.scopes.some((scope) => scope.access.includes("Write")),
    isRestricted: !payload.key_type.toLowerCase().includes("full access"),
    assets,
    actions,
    permissions,
    identityFacts: [
      { label: "Key type", value: payload.key_type, tone: "critical" },
      {
        label: "2FA required",
        value: payload["2fa_required"] ? "Yes" : "No",
        tone: payload["2fa_required"] ? "info" : "high",
      },
      {
        label: "Total raw scopes",
        value: String(payload.total_raw_scopes),
        tone: "high",
      },
      {
        label: "Grouped scopes",
        value: String(payload.total_scopes),
        tone: "medium",
      },
    ],
  };
}

export function normalizePostman(payload: PostmanPayload): NormalizedInsight {
  const permissions = [
    ...payload.roles.map((role) => ({
      scope: role.scope,
      access: role.permissions,
      count: 1,
      detail: "Role-based access",
    })),
    ...payload.workspaces.map((workspace) => ({
      scope: workspace.name,
      subScope: workspace.visibility,
      access: `${workspace.type} workspace`,
      count: 1,
      detail: workspace.link,
    })),
  ];

  const assets = uniqueStrings([
    ...payload.workspaces.map(
      (workspace) => `${workspace.name} · ${workspace.type} workspace`
    ),
    payload.team_info.domain ? `Team domain · ${payload.team_info.domain}` : "",
    payload.user_info.username ? `User account · ${payload.user_info.username}` : "",
  ]);

  const actions = uniqueStrings([
    payload.roles.length ? "Access team resources" : "",
    payload.workspaces.length
      ? "Access APIs, collections, and environments in accessible workspaces"
      : "",
    payload.user_info.email ? "Act through the exposed user identity" : "",
  ]);

  return {
    service: "Postman",
    tokenType: "User API Key",
    permissionsCount: payload.total_roles + payload.total_workspaces,
    hasWriteAccess: false,
    isRestricted: !payload.roles.some((role) =>
      role.permissions.toLowerCase().includes("all team resources")
    ),
    assets,
    actions,
    permissions,
    identityFacts: [
      { label: "Username", value: payload.user_info.username, tone: "info" },
      { label: "Full name", value: payload.user_info.full_name, tone: "info" },
      { label: "Email", value: payload.user_info.email, tone: "info" },
      {
        label: "Accessible workspaces",
        value: String(payload.total_workspaces),
        tone: payload.total_workspaces > 0 ? "medium" : "info",
      },
    ],
  };
}

function endpointAction(endpoint: string) {
  if (endpoint === "/v1/files") return "Upload and read files";
  if (endpoint === "/v1/responses" || endpoint === "/v1/chat/completions") {
    return "Generate responses";
  }
  if (endpoint === "/v1/assistants") return "Create and manage assistants";
  if (endpoint === "/v1/threads") return "Read and update threads";
  if (endpoint === "/v1/fine_tuning") return "Manage fine-tuning jobs";
  if (endpoint === "/v1/evals") return "Run evals";
  if (endpoint === "/v1/images") return "Generate images";
  if (endpoint === "/v1/audio") return "Process audio requests";
  if (endpoint === "/v1/models") return "Read available model inventory";
  if (endpoint === "/v1/embeddings") return "Generate embeddings";
  if (endpoint === "/v1/moderations") return "Call moderation endpoints";
  return `Access ${endpoint}`;
}

export function normalizeOpenAI(payload: OpenaiPayload): NormalizedInsight {
  const permissions = payload.scopes.map((scope) => ({
    scope: scope.scope,
    access: scope.permission,
    count: scope.endpoints.length,
    detail: scope.endpoints.join(", "),
  }));

  const endpointAssets = payload.scopes.flatMap((scope) => scope.endpoints);
  const assets = uniqueStrings([
    ...payload.organizations.map((org) => `Organization · ${org.title}`),
    ...endpointAssets.map((endpoint) => `Endpoint · ${endpoint}`),
  ]);

  const actions = uniqueStrings(endpointAssets.map(endpointAction));

  return {
    service: "OpenAI",
    tokenType: payload.key_type,
    permissionsCount: payload.total_scopes,
    hasWriteAccess: payload.scopes.some((scope) =>
      scope.permission.includes("Write")
    ),
    isRestricted: payload.is_restricted,
    assets,
    actions,
    permissions,
    identityFacts: [
      { label: "Key type", value: payload.key_type, tone: "high" },
      {
        label: "Restricted",
        value: payload.is_restricted ? "Yes" : "No",
        tone: payload.is_restricted ? "medium" : "critical",
      },
      {
        label: "Organizations",
        value: String(payload.total_organizations),
        tone: "info",
      },
      {
        label: "User info available",
        value: payload.user_info_available ? "Yes" : "No",
        tone: payload.user_info_available ? "info" : "medium",
      },
    ],
  };
}

export function normalizePayload(finding: VcsFinding): NormalizedInsight {
  switch (finding.detectorKey) {
    case "sendgrid":
      return normalizeSendgrid(finding.payload as SendgridPayload);
    case "postman":
      return normalizePostman(finding.payload as PostmanPayload);
    case "openai":
      return normalizeOpenAI(finding.payload as OpenaiPayload);
  }
}

export function calculateRisk(data: NormalizedInsight) {
  let score = 0;

  if (data.service === "SendGrid" && data.permissionsCount > 100) score += 50;
  if (data.hasWriteAccess) score += 30;
  if (!data.isRestricted) score += 20;
  if (data.service === "Postman" && data.assets.length > 1) score += 35;
  if (data.service === "OpenAI" && data.permissionsCount > 5 && data.hasWriteAccess) {
    score += 15;
  }

  if (score > 80) return { level: "HIGH" as const, score };
  if (score > 50) return { level: "MEDIUM" as const, score };
  return { level: "LOW" as const, score };
}

function riskTone(level: RiskLevel): Tone {
  if (level === "HIGH") return "critical";
  if (level === "MEDIUM") return "medium";
  return "info";
}

export function buildBlastRadiusViewModel(
  finding: VcsFinding
): BlastRadiusViewModel {
  const normalized = normalizePayload(finding);
  const risk = calculateRisk(normalized);
  const writeState = normalized.hasWriteAccess ? "Write access present" : "Read-focused access";
  const restrictionState = normalized.isRestricted ? "Restricted access" : "Unrestricted access";

  return {
    title: `${normalized.service} blast radius`,
    headline: `${normalized.service} exposure expands from token access into real service permissions and affected assets.`,
    summary: `${normalized.service} exposes ${normalized.permissionsCount} permission signals, ${normalized.assets.length} affected assets, and ${normalized.actions.length} attacker actions derived from the payload.`,
    risk,
    blastRadiusLabel: `${risk.level} BLAST RADIUS`,
    exposureWindow: `${finding.occurrences} code occurrence${finding.occurrences > 1 ? "s" : ""} in ${finding.gitProvider}`,
    sourceFacts: [
      { label: "Finding ID", value: finding.id.toUpperCase(), tone: "info" },
      { label: "Detector", value: finding.detectorType, tone: "info" },
      { label: "Git provider", value: finding.gitProvider, tone: "info" },
      { label: "Severity", value: finding.severity, tone: finding.severity === "Critical" ? "critical" : "high" },
    ],
    identityFacts: [
      { label: "Service", value: normalized.service, tone: "info" },
      { label: "Token type", value: normalized.tokenType, tone: "high" },
      { label: "Restriction", value: restrictionState, tone: normalized.isRestricted ? "medium" : "critical" },
      { label: "Access mode", value: writeState, tone: normalized.hasWriteAccess ? "critical" : "info" },
      ...normalized.identityFacts,
    ],
    permissions: normalized.permissions,
    actionsPossible: normalized.actions,
    affectedAssets: normalized.assets,
    flow: [
      {
        step: "User",
        label: `Repository exposure in ${finding.gitProvider}`,
        meta: `${finding.occurrences} repository occurrence${finding.occurrences > 1 ? "s" : ""}`,
        tone: "critical",
      },
      {
        step: "Service",
        label: `${normalized.service} · ${normalized.tokenType}`,
        meta: restrictionState,
        tone: normalized.isRestricted ? "medium" : "high",
      },
      {
        step: "Permissions",
        label: `${normalized.permissionsCount} permission signals`,
        meta: writeState,
        tone: normalized.hasWriteAccess ? "critical" : "medium",
      },
      {
        step: "Assets",
        label: normalized.assets.slice(0, 2).join(" / ") || "No assets inferred",
        meta: `${normalized.assets.length} affected asset${normalized.assets.length === 1 ? "" : "s"}`,
        tone: normalized.assets.length > 2 ? "high" : "medium",
      },
      {
        step: "Risk",
        label: `${risk.level} blast radius`,
        meta: `Risk score ${risk.score}`,
        tone: riskTone(risk.level),
      },
    ],
  };
}
