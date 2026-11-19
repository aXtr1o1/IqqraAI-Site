/**
 * Mock API layer. Every screen talks to the "backend" only through these
 * functions, so REST or GraphQL can replace this file without touching the UI.
 * State lives in memory and is mirrored to localStorage for the demo.
 */
import { SOURCE_STATUS } from "./constants";
import { buildModule, discoverFromFile } from "./parser";
import type { ApiConfig, ModuleMeta, RelationshipMeta, Source } from "./types";
import { sleep, uid } from "./utils";

const STORAGE_KEY = "nanosoft-schema-sources-v1";
const STORED_ROWS_PER_MODULE = 100; // keep localStorage small; real backend stores everything

let store: Source[] | null = null;

function load(): Source[] {
  if (store) return store;
  try {
    const raw = typeof window !== "undefined" ? window.localStorage.getItem(STORAGE_KEY) : null;
    if (raw) {
      store = JSON.parse(raw) as Source[];
      return store;
    }
  } catch {
    /* empty */
  }
  store = [];
  persist();
  return store;
}

function persist() {
  if (!store || typeof window === "undefined") return;
  try {
    const slim = store.map((s) => ({
      ...s,
      modules: s.modules.map((m) => ({ ...m, records: m.records.slice(0, STORED_ROWS_PER_MODULE) })),
    }));
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(slim));
  } catch {
    /* storage full or blocked — in-memory copy still works */
  }
}

const clone = <T,>(v: T): T => structuredClone(v);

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
  const backendBaseUrl = process.env.NEXT_PUBLIC_BACKEND_URL || process.env.NEXT_PUBLIC_API_BASE_URL || "";
  if (backendBaseUrl) {
    try {
      const url = new URL(`${backendBaseUrl}/api/source/list`);
      if (clientName) url.searchParams.set("client_name", clientName);
      if (userId) url.searchParams.set("user_id", String(userId));
      const res = await fetch(url.toString());
      if (res.ok) {
        const data = await res.json();
        if (data && Array.isArray(data.sources)) {
          return data.sources as Source[];
        }
      }
    } catch (e) {
      console.warn("Could not fetch sources from backend DB:", e);
    }
  }
  return clone(load()).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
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
  const backendBaseUrl = process.env.NEXT_PUBLIC_BACKEND_URL || process.env.NEXT_PUBLIC_API_BASE_URL || "";
  if (backendBaseUrl) {
    try {
      const url = new URL(`${backendBaseUrl}/api/source/${encodeURIComponent(id)}`);
      if (clientName) url.searchParams.set("client_name", clientName);
      if (userId) url.searchParams.set("user_id", String(userId));
      const res = await fetch(url.toString());
      if (res.ok) {
        const data = await res.json();
        if (data && data.id) {
          return data as Source;
        }
      }
    } catch (e) {
      console.warn("Could not fetch source detail from backend DB:", e);
    }
  }
  const found = load().find((s) => s.id === id);
  return found ? clone(found) : null;
}

export async function deleteSource(id: string): Promise<void> {
  await sleep(150);
  store = load().filter((s) => s.id !== id);
  persist();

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

    if (clientName) {
      try {
        const backendBaseUrl = process.env.NEXT_PUBLIC_BACKEND_URL || process.env.NEXT_PUBLIC_API_BASE_URL || "";
        const serviceKey = id.toLowerCase().replace(/[^a-z0-9_]+/g, "_");
        await fetch(`${backendBaseUrl}/api/source/${encodeURIComponent(serviceKey)}?client_name=${encodeURIComponent(clientName)}`, {
          method: "DELETE",
        });
      } catch (err) {
        console.warn("Could not delete source from backend:", err);
      }
    }
  }
}

// ── Ingest + discovery (steps 1–2) ─────────────────────────────────────────

export async function uploadFileSource(file: File, type: "csv" | "excel", name: string): Promise<Source> {
  await sleep(500); // pretend upload
  const now = new Date().toISOString();
  return {
    id: uid("src"),
    name: name || file.name,
    type,
    status: SOURCE_STATUS.UPLOADED,
    connectionConfig: { fileName: file.name, sizeBytes: file.size },
    modules: [],
    relationships: [],
    createdAt: now,
    updatedAt: now,
    // File kept only for the discovery call below; never serialized.
    ...({ __file: file } as object),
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

export async function connectApiSource(config: ApiConfig, name: string): Promise<Source> {
  await sleep(500);
  const now = new Date().toISOString();
  const dynamicName = name.trim() || extractEntityNameFromUrl(config.url) || "REST API";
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
  top5?: any[];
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
  } catch (err: any) {
    return { ok: false, message: err?.message || "Failed to reach backend connection tester.", latencyMs: 0 };
  }
}

/** Step 2: discover modules, fields, types and sample rows. */
export async function discoverSource(source: Source): Promise<Source> {
  let modules: ModuleMeta[];
  const file = (source as unknown as { __file?: File }).__file;
  if (source.type === "api") {
    const apiConfig = source.connectionConfig as ApiConfig;
    if (apiConfig?.url && process.env.NEXT_PUBLIC_USE_MOCKS !== "true") {
      const backendBaseUrl = process.env.NEXT_PUBLIC_BACKEND_URL || process.env.NEXT_PUBLIC_API_BASE_URL || "";
      const res = await fetch(`${backendBaseUrl}/api/source/fetch-data`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ config: apiConfig }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        throw new Error(data.message || `HTTP ${res.status}: Failed to fetch realtime API records.`);
      }
      const records: Record<string, unknown>[] = data.records || [];
      if (records.length === 0) {
        throw new Error("Connected to REST API but 0 records were found at the specified endpoint/path.");
      }
      const moduleName = data.module?.name || source.name || extractEntityNameFromUrl(apiConfig.url) || "REST API";
      modules = data.module && Array.isArray(data.module.fields) ? [data.module] : [buildModule(moduleName, apiConfig.url, records)];
    } else {
      throw new Error("REST API endpoint URL is required to discover schema.");
    }
  } else if (file) {
    modules = await discoverFromFile(file, source.type);
  } else {
    throw new Error("The uploaded file is no longer available. Please upload it again.");
  }
  return { ...source, modules, status: SOURCE_STATUS.DISCOVERED, updatedAt: new Date().toISOString() };
}

// ── Review 1 → Analyze (steps 3–4) ─────────────────────────────────────────

export async function markReviewed(source: Source): Promise<Source> {
  await sleep(250);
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
    await sleep(400);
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

    const backendBaseUrl = process.env.NEXT_PUBLIC_BACKEND_URL || process.env.NEXT_PUBLIC_API_BASE_URL || "";
    const genUrl = new URL(`${backendBaseUrl}/api/source/generate-descriptions`);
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
    if (res.ok) {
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
    }
  } catch (err) {
    console.warn("AI description agent not reached, using structural descriptions:", err);
  }

  onProgress("Finalizing semantic review", 100);
  await sleep(300);

  return { ...source, modules, relationships, dbModules, status: SOURCE_STATUS.ANALYZED, updatedAt: new Date().toISOString() };
}

// ── Review 2 → Save (steps 5–6) ────────────────────────────────────────────

export async function confirmSemantics(source: Source): Promise<Source> {
  await sleep(250);
  return { ...source, status: SOURCE_STATUS.CONFIRMED, updatedAt: new Date().toISOString() };
}

export async function saveSource(source: Source, onProgress: (label: string, pct: number) => void): Promise<Source> {
  const steps = ["Saving source to PostgreSQL", "Saving module and field metadata", "Saving enums and relationships", "Writing data records to PostgreSQL"];
  for (let i = 0; i < steps.length; i += 1) {
    onProgress(steps[i], Math.round((i / steps.length) * 100));
    await sleep(250);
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

  const backendBaseUrl = process.env.NEXT_PUBLIC_BACKEND_URL || process.env.NEXT_PUBLIC_API_BASE_URL || "";
  let savedId = source.id;

  const url = new URL(`${backendBaseUrl}/api/source/save`);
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
  const { __file: _drop, ...rest } = source as Source & { __file?: File };
  void _drop;
  const saved: Source = { ...rest, id: savedId, status: SOURCE_STATUS.SAVED, updatedAt: new Date().toISOString() };
  const list = load().filter((s) => s.id !== saved.id);
  store = [saved, ...list];
  persist();
  return clone(saved);
}

export type { RelationshipMeta };
