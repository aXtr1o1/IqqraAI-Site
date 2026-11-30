"use client";

import { IconApi, IconCloudUpload, IconFileSpreadsheet, IconFileTypeCsv, IconPlugConnected, IconPlus, IconTrash, IconX } from "@tabler/icons-react";
import { useRef, useState } from "react";
import { connectApiSource, extractEntityNameFromUrl, testApiConnection, uploadFileSource } from "@/app/upload/lib/api";
import type { ApiConfig, Source, SourceType } from "@/app/upload/lib/types";
import { cx, formatBytes } from "@/app/upload/lib/utils";
import { Button, Card, ErrorNote, Input, Label, Select, Textarea } from "../components/ui";

const TABS: { key: SourceType; label: string; icon: typeof IconApi }[] = [
  { key: "csv", label: "CSV file", icon: IconFileTypeCsv },
  { key: "excel", label: "Excel workbook", icon: IconFileSpreadsheet },
  { key: "api", label: "REST API", icon: IconApi },
];

const ACCEPT: Record<"csv" | "excel", string> = {
  csv: ".csv,text/csv",
  excel: ".xlsx,.xls",
};

const EMPTY_API: ApiConfig = { url: "", method: "POST", authType: "none", authValue: "", headers: [{ key: "", value: "" }], recordsPath: "", body: "" };

/** Step 1 — Ingest. Emits an `uploaded` Source; discovery happens in the next step. */
export function SourceInputScreen({ onSubmit }: { onSubmit: (source: Source) => void }) {
  const [type, setType] = useState<SourceType>("csv");
  const [name, setName] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [dragging, setDragging] = useState(false);
  const [endpoints, setEndpoints] = useState<ApiConfig[]>([EMPTY_API]);
  const [tests, setTests] = useState<Record<number, { ok: boolean; message: string; latencyMs: number } | null>>({});
  const [testingIndex, setTestingIndex] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const switchType = (t: SourceType) => {
    setType(t);
    setFiles([]);
    setName("");
    setError("");
  };

  const pickFiles = (incoming: FileList | File[] | null | undefined) => {
    if (!incoming || incoming.length === 0) return;
    const incomingList = Array.from(incoming);
    const validExtRegex = type === "csv" ? /\.csv$/i : /\.(xlsx|xls)$/i;

    const validFiles: File[] = [];
    const skippedNames: string[] = [];
    const existingKeys = new Set(files.map((f) => `${f.name}-${f.size}`));

    for (const f of incomingList) {
      if (!validExtRegex.test(f.name) || f.size === 0) {
        skippedNames.push(f.name);
        continue;
      }
      const key = `${f.name}-${f.size}`;
      if (existingKeys.has(key)) continue;
      existingKeys.add(key);
      validFiles.push(f);
    }

    if (validFiles.length > 0) {
      const nextFiles = [...files, ...validFiles];
      setFiles(nextFiles);
      if (!name || files.length === 0) {
        setName(nextFiles.length === 1 ? nextFiles[0].name.replace(/\.[^.]+$/, "") : `${nextFiles[0].name.replace(/\.[^.]+$/, "")} (+${nextFiles.length - 1} more)`);
      }
    }

    if (skippedNames.length > 0) {
      setError(`Skipped ${skippedNames.length} invalid or empty file(s): ${skippedNames.slice(0, 3).join(", ")}`);
    } else {
      setError("");
    }

    if (inputRef.current) inputRef.current.value = "";
  };

  const removeFile = (idx: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== idx));
  };

  const updateEndpoint = (idx: number, patch: Partial<ApiConfig>) => {
    setEndpoints((prev) => prev.map((item, i) => (i === idx ? { ...item, ...patch } : item)));
  };

  const addEndpoint = () => {
    setEndpoints((prev) => [...prev, { ...EMPTY_API, headers: [{ key: "", value: "" }] }]);
  };

  const removeEndpoint = (idx: number) => {
    if (endpoints.length <= 1) return;
    setEndpoints((prev) => prev.filter((_, i) => i !== idx));
    setTests((prev) => {
      const next = { ...prev };
      delete next[idx];
      return next;
    });
  };

  const canSubmit =
    name.trim().length > 0 &&
    (type === "api" ? endpoints.some((e) => e.url.trim().length > 0) : files.length > 0);

  const submit = async () => {
    if (!name.trim()) {
      setError("Source name is mandatory. Please enter a source name.");
      return;
    }
    setBusy(true);
    setError("");

    try {
      if (type === "api") {
        const cleanEndpoints = endpoints
          .filter((e) => e.url.trim().length > 0)
          .map((e) => ({
            ...e,
            headers: e.headers.filter((h) => h.key.trim() !== ""),
          }));

        if (cleanEndpoints.length === 0) {
          setError("Please provide at least one valid endpoint URL.");
          setBusy(false);
          return;
        }

        const source = await connectApiSource(
          cleanEndpoints.length === 1 ? cleanEndpoints[0] : cleanEndpoints,
          name.trim()
        );
        onSubmit(source);
      } else {
        const source = await uploadFileSource(files, type, name.trim());
        onSubmit(source);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not create the source.");
      setBusy(false);
    }
  };

  const runTest = async (idx: number) => {
    const targetEndpoint = endpoints[idx];
    if (!targetEndpoint || !targetEndpoint.url.trim()) return;

    setTestingIndex(idx);
    const cleanApi = { ...targetEndpoint, headers: targetEndpoint.headers.filter((h) => h.key.trim() !== "") };
    const res = await testApiConnection(cleanApi);
    setTests((prev) => ({ ...prev, [idx]: res }));
    if (res.ok && res.suggestedName && !name.trim()) {
      setName(res.suggestedName);
    }
    setTestingIndex(null);
  };

  return (
    <div>
      <h2 className="text-xl font-extrabold">Add a data source</h2>
      <p className="mt-1 text-sm text-muted">Choose how your data arrives. The structure is discovered in the next step.</p>

      <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-3">
        {TABS.map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            onClick={() => switchType(key)}
            className={cx(
              "flex items-center gap-3 rounded-xl border p-3.5 text-left transition-colors",
              type === key ? "border-primary-border bg-primary-soft" : "bg-surface hover:bg-raised",
            )}
          >
            <Icon size={22} className={type === key ? "text-primary" : "text-muted"} />
            <span className="text-sm font-bold">{label}</span>
          </button>
        ))}
      </div>

      <Card className="mt-4 p-5">
                <div className="mb-5">
          <Label hint={<span className="text-xs font-mono font-medium text-amber-500">Required</span>}>
            Source name <span className="text-red-500">*</span>
          </Label>
          <Input
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (error && e.target.value.trim()) setError("");
            }}
            placeholder="e.g. Facility Management"
            required
            className={!name.trim() && error ? "border-danger focus:border-danger" : ""}
          />
        </div>

        {type !== "api" ? (
          <>
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragging(true);
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragging(false);
                pickFiles(e.dataTransfer.files);
              }}
              onClick={() => inputRef.current?.click()}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && inputRef.current?.click()}
              className={cx(
                "flex cursor-pointer flex-col items-center rounded-xl border-2 border-dashed px-6 py-12 text-center transition-colors",
                dragging ? "drop-active" : "hover:bg-raised",
              )}
            >
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-lg bg-primary-soft text-primary">
                <IconCloudUpload size={24} />
              </div>
              <p className="text-sm font-bold">
                {type === "csv" ? "Drag and drop your CSV files here" : "Drag and drop your Excel workbooks here"}
              </p>
              <p className="mt-1 text-xs text-muted">
                {type === "csv" ? "or click to browse — .csv (multiple files supported)" : "or click to browse — .xlsx or .xls (multiple files supported)"}
              </p>
              <input
                ref={inputRef}
                type="file"
                multiple
                accept={type === "csv" ? ACCEPT.csv : ACCEPT.excel}
                className="hidden"
                onChange={(e) => pickFiles(e.target.files)}
              />
            </div>

            {files.length > 0 && (
              <div className="mt-3 space-y-2">
                <div className="flex items-center justify-between px-1 text-xs text-muted">
                  <span className="font-semibold">
                    {files.length} file{files.length === 1 ? "" : "s"} selected ({formatBytes(files.reduce((a, f) => a + f.size, 0))})
                  </span>
                  <button
                    type="button"
                    onClick={() => setFiles([])}
                    className="text-xs text-muted hover:text-text"
                  >
                    Clear all
                  </button>
                </div>
                <div className="max-h-56 space-y-1.5 overflow-y-auto">
                  {files.map((f, idx) => (
                    <div
                      key={`${f.name}-${idx}`}
                      className="flex items-center justify-between rounded-lg border bg-raised px-3 py-2 text-sm"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        {f.name.toLowerCase().endsWith(".csv") ? (
                          <IconFileTypeCsv size={18} className="shrink-0 text-primary" />
                        ) : (
                          <IconFileSpreadsheet size={18} className="shrink-0 text-primary" />
                        )}
                        <span className="truncate font-semibold">{f.name}</span>
                        <span className="shrink-0 text-xs text-muted">{formatBytes(f.size)}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFile(idx)}
                        aria-label="Remove file"
                        className="shrink-0 ml-2 text-muted hover:text-text"
                      >
                        <IconX size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="space-y-6">
            {endpoints.map((api, idx) => (
              <div
                key={idx}
                className={cx("space-y-4", idx > 0 && "pt-6 border-t border-border/60")}
              >
                {endpoints.length > 1 && (
                  <div className="flex items-center justify-between pb-1">
                    <span className="text-xs font-mono font-bold uppercase tracking-wider text-muted">
                      Endpoint {idx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeEndpoint(idx)}
                      className="flex items-center gap-1 text-xs text-muted hover:text-danger transition-colors"
                      aria-label={`Remove endpoint ${idx + 1}`}
                    >
                      <IconTrash size={14} /> Remove
                    </button>
                  </div>
                )}

                <div className="grid gap-4 sm:grid-cols-[110px_1fr]">
                  <div>
                    <Label>Method</Label>
                    <Select
                      value={api.method}
                      onChange={(e) => updateEndpoint(idx, { method: e.target.value as "GET" | "POST" })}
                      options={["POST", "GET"]}
                    />
                  </div>
                  <div>
                    <Label>Endpoint URL</Label>
                    <Input
                      value={api.url}
                      onChange={(e) => updateEndpoint(idx, { url: e.target.value })}
                      onBlur={() => {
                        if (!name.trim() && api.url.trim()) {
                          const derived = extractEntityNameFromUrl(api.url.trim());
                          if (derived) setName(derived);
                        }
                      }}
                      placeholder="https://api.example.com/v1/records"
                    />
                  </div>
                </div>

                <div>
                  <Label
                    hint={
                      <button
                        type="button"
                        onClick={() => updateEndpoint(idx, { headers: [...api.headers, { key: "", value: "" }] })}
                        className="flex items-center gap-1 text-xs font-semibold text-primary"
                      >
                        <IconPlus size={13} /> Add header
                      </button>
                    }
                  >
                    Headers
                  </Label>
                  {api.headers.length === 0 && <p className="text-xs text-muted">No custom headers.</p>}
                  <div className="space-y-2">
                    {api.headers.map((h, i) => (
                      <div key={i} className="flex gap-2">
                        <Input
                          value={h.key}
                          placeholder="Header"
                          onChange={(e) =>
                            updateEndpoint(idx, {
                              headers: api.headers.map((x, j) => (j === i ? { ...x, key: e.target.value } : x)),
                            })
                          }
                        />
                        <Input
                          value={h.value}
                          placeholder="Value"
                          onChange={(e) =>
                            updateEndpoint(idx, {
                              headers: api.headers.map((x, j) => (j === i ? { ...x, value: e.target.value } : x)),
                            })
                          }
                        />
                        <button
                          type="button"
                          aria-label="Remove header"
                          onClick={() => updateEndpoint(idx, { headers: api.headers.filter((_, j) => j !== i) })}
                          className="px-1 text-muted hover:text-danger"
                        >
                          <IconX size={16} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  {api.method === "POST" && (
                    <div className="mb-4">
                      <Label hint={<span className="text-xs text-muted">JSON payload</span>}>Request body (JSON)</Label>
                      <Textarea
                        rows={4}
                        value={api.body || ""}
                        onChange={(e) => updateEndpoint(idx, { body: e.target.value })}
                        placeholder={'{\n  "data": {\n    "PageIndex": 1,\n    "PageSize": 100\n  }\n}'}
                        spellCheck={false}
                        className="font-mono text-xs !resize-none h-28"
                        style={{ resize: "none" }}
                      />
                    </div>
                  )}
                  <Label>Records path (optional)</Label>
                  <Input
                    value={api.recordsPath}
                    onChange={(e) => updateEndpoint(idx, { recordsPath: e.target.value })}
                    placeholder="e.g. data.items"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <div className="flex items-center gap-3">
                    <Button onClick={() => runTest(idx)} loading={testingIndex === idx} disabled={!api.url.trim()}>
                      <IconPlugConnected size={16} /> Test connection
                    </Button>
                    {tests[idx] && (
                      <span className={cx("text-sm font-semibold", tests[idx]!.ok ? "text-success" : "text-danger")}>
                        {tests[idx]!.message}
                        {tests[idx]!.ok && <span className="ml-1 font-normal text-muted">({tests[idx]!.latencyMs} ms)</span>}
                      </span>
                    )}
                  </div>

                  {idx === endpoints.length - 1 && (
                    <Button
                      type="button"
                      variant="secondary"
                      onClick={addEndpoint}
                      className="flex items-center gap-1.5 text-xs font-semibold"
                      title="Add another endpoint"
                    >
                      <IconPlus size={16} /> Add endpoint
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {error && (
          <div className="mt-4">
            <ErrorNote>{error}</ErrorNote>
          </div>
        )}
      </Card>

      <div className="mt-5 flex justify-end">
        <Button variant="primary" onClick={submit} disabled={!canSubmit} loading={busy}>
          Continue to discovery
        </Button>
      </div>
    </div>
  );
}
