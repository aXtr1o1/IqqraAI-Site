/**
 * Backend API client for source upload, discovery, semantic analysis, and persistence.
 */
import { SOURCE_STATUS } from "./constants";
import { buildModule } from "./parser";
import type { ApiConfig, ModuleMeta, RelationshipMeta, Source } from "./types";
import { uid } from "./utils";

function buildBackendUrl(path: string): URL {
  const backendBaseUrl = process.env.NEXT_PUBLIC_BACKEND_URL || process.env.NEXT_PUBLIC_API_BASE_URL || "";
  if (backendBaseUrl) {
    return new URL(`${backendBaseUrl}${path}`);
  }
  const origin = typeof window !== "undefined" ? window.location.origin : "http://localhost";
  return new URL(path, origin);
}

// ── Sources ────────────────────────────────────────────────────────────────

export async function listSources(): Promise<Source[]> {
  let clientName = "";
  let userId: number | string = "";
  if (typeof window !== "undefined") {
    const storedUser = window.localStorage.getItem("iqqra_auth_user");
    if (storedUser) {
      try {
        const u = JSON.parse(storedUser);
        if (u.organization) clientName = u.organization;
        if (u.id) userId = u.id;
      } catch {}
    }
    if (!clientName) clientName = window.localStorage.getItem("clientName") || window.localStorage.getItem("userName") || "";
    if (!userId) userId = window.localStorage.getItem("userId") || "";
  }
  const url = buildBackendUrl("/api/source/list");
  if (clientName) url.searchParams.set("client_name", clientName);
  if (userId) url.searchParams.set("user_id", String(userId));
  const res = await fetch(url.toString());
  if (!res.ok) {
    throw new Error(`Failed to fetch sources from backend (${res.status})`);
  }
  const data = await res.json();
  return data && Array.isArray(data.sources) ? (data.sources as Source[]) : [];
}

export async function getSource(id: string): Promise<Source | null> {
  let clientName = "";
  let userId: number | string = "";
  if (typeof window !== "undefined") {
    const storedUser = window.localStorage.getItem("iqqra_auth_user");
    if (storedUser) {
      try {
        const u = JSON.parse(storedUser);
        if (u.organization) clientName = u.organization;
        if (u.id) userId = u.id;
      } catch {}
    }
    if (!clientName) clientName = window.localStorage.getItem("clientName") || window.localStorage.getItem("userName") || "";
    if (!userId) userId = window.localStorage.getItem("userId") || "";
  }
  const url = buildBackendUrl(`/api/source/${encodeURIComponent(id)}`);
  if (clientName) url.searchParams.set("client_name", clientName);
  if (userId) url.searchParams.set("user_id", String(userId));
  const res = await fetch(url.toString());
  if (res.status === 404) {
    return null;
  }
  if (!res.ok) {
    throw new Error(`Failed to fetch source detail from backend (${res.status})`);
  }
  const data = await res.json();
  return data && data.id ? (data as Source) : null;
}

export async function deleteSource(id: string): Promise<void> {
  if (typeof window !== "undefined") {
    let clientName = "";
    const storedUser = window.localStorage.getItem("iqqra_auth_user");
    if (storedUser) {
      try {
        const u = JSON.parse(storedUser);
        if (u.organization) clientName = u.organization;
      } catch {}
    }
    if (!clientName) {
      clientName = window.localStorage.getItem("clientName") || window.localStorage.getItem("userName") || "";
    }

    if (!clientName) {
      throw new Error("Organization name is required to delete a source.");
    }
    const authToken = window.localStorage.getItem("iqqra_auth_token") || "";
    const headers: Record<string, string> = {};
    if (authToken) {
      headers["Authorization"] = `Bearer ${authToken}`;
    }
    const res = await fetch(
      buildBackendUrl(`/api/source/${encodeURIComponent(id)}?client_name=${encodeURIComponent(clientName)}`),
      {
        method: "DELETE",
        headers,
      }
    );
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.detail || `Failed to delete source (HTTP ${res.status})`);
    }
  }
}

// ── Ingest + discovery (steps 1–2) ─────────────────────────────────────────

export async function uploadFileSource(fileOrFiles: File | File[], type: "csv" | "excel", name: string): Promise<Source> {
  const now = new Date().toISOString();
  const files = Array.isArray(fileOrFiles) ? fileOrFiles : [fileOrFiles];
  const primaryFile = files[0];
  const totalBytes = files.reduce((acc, f) => acc + f.size, 0);

  const fileSummaries = files.map((f) => ({ fileName: f.name, sizeBytes: f.size }));
  const connectionConfig = {
    fileName: files.length === 1 ? primaryFile.name : `${files.length} ${type.toUpperCase()} files`,
    sizeBytes: totalBytes,
    files: fileSummaries,
  };

  const defaultName = files.length === 1
    ? primaryFile.name.replace(/\.[^.]+$/, "")
    : `${primaryFile.name.replace(/\.[^.]+$/, "")} (+${files.length - 1} more)`;

  return {
    id: uid("src"),
    name: name || defaultName,
    type,
    status: SOURCE_STATUS.UPLOADED,
    connectionConfig,
    modules: [],
    relationships: [],
    createdAt: now,
    updatedAt: now,
    // Files kept only for the discovery call below; never serialized.
    ...({ __files: files, __file: primaryFile } as object),
  } as Source;
}

export function extractEntityNameFromUrl(rawUrl: string): string {
  try {
    const url = new URL(rawUrl);
    for (const p of ["entity", "table", "model", "resource", "name", "type", "collection", "endpoint"]) {
      const v = url.searchParams.get(p);
      if (v) {
        return v
          .replace(/[^a-zA-Z0-9]+/g, " ")
          .trim()
          .replace(/\b\w/g, (c) => c.toUpperCase());
      }
    }

    const parts = url.pathname.split("/").filter(Boolean);
    const cleanParts = parts
      .map((p) => p.replace(/\.(json|aspx|php|html|jsp|action)$/i, ""))
      .filter((p) => !/^(api|v\d+|rest|v\d+\.\d+|service|services|app)$/i.test(p));

    if (!cleanParts.length) {
      return (url.hostname.replace(/^www\./, "").split(".")[0] || "REST API")
        .replace(/\b\w/g, (c) => c.toUpperCase());
    }

    const generic = new Set([
      "get", "list", "fetch", "query", "search", "all", "getall", "get_all",
      "listall", "list_all", "select", "export", "download", "find", "read", "index"
    ]);

    let target = cleanParts[cleanParts.length - 1];
    const isId = /^\d+$|^[0-9a-fA-F-]{32,}$/.test(target);
    if ((generic.has(target.toLowerCase()) || isId) && cleanParts.length > 1) {
      target = cleanParts[cleanParts.length - 2];
    }

    target = target
      .replace(/^(get|list|fetch|query|select|export|search|find|read)_?/i, "")
      .replace(/(_?(list|all|records|data|details|table))$/i, "");

    const spaced = target
      .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
      .replace(/[^a-zA-Z0-9]+/g, " ")
      .trim();

    return spaced.replace(/\b\w/g, (c) => c.toUpperCase()) || "REST API";
  } catch {
    return "";
  }
}

export async function connectApiSource(config: ApiConfig | ApiConfig[], name: string): Promise<Source> {
  const now = new Date().toISOString();
  const firstUrl = Array.isArray(config) ? config[0]?.url || "" : config.url;
  const dynamicName = name.trim() || extractEntityNameFromUrl(firstUrl) || "REST API";
  return {
    id: uid("src"),
    name: dynamicName,
    type: "api",
    status: SOURCE_STATUS.UPLOADED,
    connectionConfig: config,
    modules: [],
    relationships: [],
    createdAt: now,
    updatedAt: now,
  };
}

export async function testApiConnection(config: ApiConfig): Promise<{
  ok: boolean;
  message: string;
  latencyMs: number;
  top5?: Record<string, unknown>[];
  suggestedName?: string;
  recordCount?: number;
}> {
  if (!config.url?.trim()) {
    return { ok: false, message: "Enter a valid URL to test.", latencyMs: 0 };
  }
  const backendBaseUrl = process.env.NEXT_PUBLIC_BACKEND_URL || process.env.NEXT_PUBLIC_API_BASE_URL || "";
  try {
    const res = await fetch(`${backendBaseUrl}/api/source/test-connection`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ config }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      return { ok: false, message: data.message || `HTTP ${res.status}`, latencyMs: 0 };
    }
    return data;
  } catch (err: unknown) {
    return {
      ok: false,
      message: err instanceof Error ? err.message : "Failed to reach backend connection tester.",
      latencyMs: 0,
    };
  }
}

/** Step 2: discover modules, fields, types and sample rows. */
export async function discoverSource(source: Source): Promise<Source> {
  let modules: ModuleMeta[];
  if (source.type === "api") {
    const rawConfig = source.connectionConfig;
    const configs: ApiConfig[] = Array.isArray(rawConfig)
      ? (rawConfig.filter((c): c is ApiConfig => "url" in c) as ApiConfig[])
      : rawConfig && "url" in rawConfig
      ? [rawConfig as ApiConfig]
      : [];

    if (configs.length > 0) {
      const backendBaseUrl = process.env.NEXT_PUBLIC_BACKEND_URL || process.env.NEXT_PUBLIC_API_BASE_URL || "";
      modules = [];
      for (const apiConfig of configs) {
        if (!apiConfig.url?.trim()) continue;
        const res = await fetch(`${backendBaseUrl}/api/source/fetch-data`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ config: apiConfig }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data.ok) {
          throw new Error(data.message || `HTTP ${res.status}: Failed to fetch realtime API records for ${apiConfig.url}.`);
        }
        const records: Record<string, unknown>[] = data.records || [];
        if (records.length === 0) {
          throw new Error(`Connected to REST API but 0 records were found at ${apiConfig.url}.`);
        }
        const moduleName = data.module?.name || extractEntityNameFromUrl(apiConfig.url) || "REST API";
        const mod = data.module && Array.isArray(data.module.fields) ? data.module : buildModule(moduleName, apiConfig.url, records);
        modules.push(mod);
      }
      if (modules.length === 0) {
        throw new Error("No valid endpoint URLs provided to discover schema.");
      }
    } else {
      throw new Error("REST API endpoint URL is required to discover schema.");
    }
  } else {
    const rawFiles = (source as unknown as { __files?: File[] }).__files;
    const singleFile = (source as unknown as { __file?: File }).__file;
    const filesToDiscover: File[] = rawFiles && rawFiles.length > 0 ? rawFiles : singleFile ? [singleFile] : [];

    if (filesToDiscover.length === 0) {
      throw new Error("The uploaded file(s) are no longer available. Please upload again.");
    }

    modules = [];
    const usedNames = new Set<string>();

    const backendBaseUrl = process.env.NEXT_PUBLIC_BACKEND_URL || process.env.NEXT_PUBLIC_API_BASE_URL || "";

    for (const f of filesToDiscover) {
      try {
        const formData = new FormData();
        formData.append("file", f);
        const endpoint = source.type === "csv" ? "csv" : "excel";
        const res = await fetch(`${backendBaseUrl}/api/source/${endpoint}/upload`, {
          method: "POST",
          body: formData,
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data.ok) {
          throw new Error(data.detail || data.message || `HTTP ${res.status}: Failed to parse ${source.type.toUpperCase()} file.`);
        }
        const discoveredMods: ModuleMeta[] = Array.isArray(data.modules) ? data.modules : data.module ? [data.module] : [];
        for (const mod of discoveredMods) {
          // Disambiguate duplicate module names across multiple files
          let uniqueName = mod.name;
          let counter = 1;
          while (usedNames.has(uniqueName.toLowerCase())) {
            uniqueName = `${mod.name} (${counter++})`;
          }
          usedNames.add(uniqueName.toLowerCase());
          modules.push({ ...mod, name: uniqueName });
        }
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : "Parsing failed";
        throw new Error(`Failed to parse "${f.name}": ${msg}`);
      }
    }
  }
  return { ...source, modules, status: SOURCE_STATUS.DISCOVERED, updatedAt: new Date().toISOString() };
}

// ── Review 1 → Analyze (steps 3–4) ─────────────────────────────────────────

export async function markReviewed(source: Source): Promise<Source> {
  return { ...source, status: SOURCE_STATUS.REVIEWED, updatedAt: new Date().toISOString() };
}

export type AnalysisProgress = (stage: string, pct: number) => void;

export async function runSemanticAnalysis(source: Source, onProgress: AnalysisProgress): Promise<Source> {
  const stages = [
    "Reading module structure",
    "Generating canonical and semantic types",
    "Detecting enum values",
    "Identifying mandatory fields",
    "Inferring relationships",
  ];
  for (let i = 0; i < stages.length; i += 1) {
    onProgress(stages[i], Math.round((i / (stages.length + 1)) * 100));
  }

  const active = source.modules
    .filter((m) => m.included)
    .map((m) => ({ ...m, fields: m.fields.map((f) => ({ ...f })) }));
  let modules = active;
  let relationships: RelationshipMeta[] = source.relationships || [];
  let dbModules = source.dbModules || [];

  // Invoke backend AI agent to generate dynamic module & field descriptions
  onProgress("AI Agent: Generating module & field descriptions...", 85);
  try {
    let clientName = "";
    let userId: number | string = "";
    if (typeof window !== "undefined") {
      clientName =
        window.localStorage.getItem("clientName") ||
        window.localStorage.getItem("loggedInUser") ||
        "";
      const storedUser = window.localStorage.getItem("iqqra_auth_user");
      if (storedUser) {
        try {
          const u = JSON.parse(storedUser);
          if (u.organization) clientName = u.organization;
          if (u.id) userId = u.id;
        } catch {}
      }
      if (!clientName) {
        clientName = window.localStorage.getItem("userName") || "";
      }
      const storedUid = window.localStorage.getItem("userId");
      if (storedUid) userId = storedUid;
    }

    const genUrl = buildBackendUrl("/api/source/generate-descriptions");
    if (clientName) genUrl.searchParams.set("client_name", clientName);
    if (userId) genUrl.searchParams.set("user_id", String(userId));

    const res = await fetch(genUrl.toString(), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        modules,
        client_name: clientName,
        user_id: userId ? Number(userId) : undefined,
      }),
    });
    if (!res.ok) {
      const errText = await res.text().catch(() => "");
      throw new Error(`Semantic analysis failed (${res.status}): ${errText || res.statusText}`);
    }
    const data = await res.json().catch(() => null);
    if (data && Array.isArray(data.modules) && data.modules.length > 0) {
      modules = data.modules;
    }
    if (data && Array.isArray(data.relationships) && data.relationships.length > 0) {
      relationships = data.relationships;
    }
    if (data && Array.isArray(data.dbModules)) {
      dbModules = data.dbModules;
    }
  } catch (err) {
    console.error("Semantic analysis failed:", err);
    throw err;
  }

  onProgress("Finalizing semantic review", 100);

  return { ...source, modules, relationships, dbModules, status: SOURCE_STATUS.ANALYZED, updatedAt: new Date().toISOString() };
}

// ── Review 2 → Save (steps 5–6) ────────────────────────────────────────────

export async function confirmSemantics(source: Source): Promise<Source> {
  return { ...source, status: SOURCE_STATUS.CONFIRMED, updatedAt: new Date().toISOString() };
}

export async function saveSource(source: Source, onProgress: (label: string, pct: number) => void): Promise<Source> {
  const steps = ["Saving source to PostgreSQL", "Saving module and field metadata", "Saving enums and relationships", "Writing data records to PostgreSQL"];
  for (let i = 0; i < steps.length; i += 1) {
    onProgress(steps[i], Math.round((i / steps.length) * 100));
  }

  // Resolve user and organization from session
  let clientName = "";
  let userId: number | string = "";
  let authToken = "";

  if (typeof window !== "undefined") {
    clientName =
      window.localStorage.getItem("clientName") ||
      window.localStorage.getItem("loggedInUser") ||
      "";
    const storedUser = window.localStorage.getItem("iqqra_auth_user");
    if (storedUser) {
      try {
        const u = JSON.parse(storedUser);
        if (u.organization) clientName = u.organization;
        if (u.id) userId = u.id;
      } catch {}
    }
    if (!clientName) {
      clientName = window.localStorage.getItem("userName") || "";
    }
    const storedUid = window.localStorage.getItem("userId");
    if (storedUid) userId = storedUid;
    authToken = window.localStorage.getItem("iqqra_auth_token") || "";

    if (!userId) {
      throw new Error("Active user session not found. Please log in before saving.");
    }
  }

  let savedId = source.id;

  const url = buildBackendUrl("/api/source/save");
  if (clientName) url.searchParams.set("client_name", clientName);
  if (userId) url.searchParams.set("user_id", String(userId));

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  if (authToken) {
    headers["Authorization"] = `Bearer ${authToken}`;
  }

  const payload = {
    ...source,
    client_name: clientName,
    user_id: Number(userId),
    clientName,
    userId: Number(userId),
  };

  const res = await fetch(url.toString(), {
    method: "POST",
    headers,
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: "Database save error" }));
    const msg = err.detail || err.message || `Failed to save source (HTTP ${res.status})`;
    console.error("❌ Backend save error:", msg);
    throw new Error(msg);
  }

  const data = await res.json().catch(() => null);
  if (data && data.source_id) {
    savedId = String(data.source_id);
  }

  onProgress("Done", 100);
  const { __file: _drop, __files: _dropFiles, ...rest } = source as Source & { __file?: File; __files?: File[] };
  void _drop;
  void _dropFiles;
  const saved: Source = { ...rest, id: savedId, status: SOURCE_STATUS.SAVED, updatedAt: new Date().toISOString() };
  return saved;
}

export type { RelationshipMeta };
