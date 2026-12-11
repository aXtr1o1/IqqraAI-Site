"use client";

import { IconArrowLeft, IconArrowRight, IconCopy } from "@tabler/icons-react";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { getSource } from "@/app/upload/lib/api";
import { STATUS_LABEL, STATUS_TONE } from "@/app/upload/lib/constants";
import { findField, moduleName } from "@/app/upload/lib/sourceEdit";
import type { Source } from "@/app/upload/lib/types";
import { formatDate } from "@/app/upload/lib/utils";
import { Badge, Button, Card, EmptyState, Input, Label, PageHeader, Tabs } from "../components/ui";

type Tab = "modules" | "fields" | "enums" | "relationships" | "records" | "json";
const PAGE_SIZE = 10;

/** Read-only browser for a saved source: metadata tabs plus a paged records view. */
export function SourceDetailScreen({ sourceId }: { sourceId: string }) {
  const [source, setSource] = useState<Source | null | undefined>(undefined);
  const [tab, setTab] = useState<Tab>("modules");
  const [activeId, setActiveId] = useState("");
  const [page, setPage] = useState(0);
  const [query, setQuery] = useState("");

  useEffect(() => {
    let cancelled = false;
    getSource(sourceId)
      .then((s) => {
        if (cancelled) return;
        setSource(s);
        if (s?.modules[0]) setActiveId(s.modules[0].id);
      })
      .catch(() => {
        if (!cancelled) setSource(null);
      });
    return () => {
      cancelled = true;
    };
  }, [sourceId]);

  const active = source?.modules.find((m) => m.id === activeId) ?? source?.modules[0];

  const activeRelationships = useMemo(
    () =>
      active
        ? source?.relationships.filter(
            (r) => r.fromModuleId === active.id || r.toModuleId === active.id
          ) ?? []
        : source?.relationships ?? [],
    [source, active]
  );

  const filteredRecords = useMemo(() => {
    if (!active) return [];
    const q = query.trim().toLowerCase();
    return q ? active.records.filter((r) => JSON.stringify(r).toLowerCase().includes(q)) : active.records;
  }, [active, query]);

  if (source === undefined) return <div className="h-64 animate-pulse rounded-xl bg-raised" />;
  if (source === null)
    return (
      <EmptyState
        icon={<IconArrowLeft size={22} />}
        title="Source not found"
        body="It may have been deleted."
        action={
          <Link href="/upload">
            <Button>Back to sources</Button>
          </Link>
        }
      />
    );

  const pageCount = Math.max(1, Math.ceil(filteredRecords.length / PAGE_SIZE));
  const pageRows = filteredRecords.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);
  const allFields = active ? active.fields.filter((f) => f.included).map((f) => ({ m: active, f })) : [];
  const allEnums = allFields.filter(({ f }) => f.enums.length > 0);
  const cols = active?.fields.filter((f) => f.included).map((f) => f.sourceName) ?? [];

  const visibleModules = active ? [active] : source.modules;
  const visibleRelationships = active
    ? source.relationships.filter((r) => r.fromModuleId === active.id || r.toModuleId === active.id)
    : source.relationships;

  const schemaJson = JSON.stringify(
    {
      source: { id: source.id, name: source.name, type: source.type, status: source.status },
      modules: visibleModules.map((m) => ({
        name: m.name,
        description: m.description,
        fields: m.fields.filter((f) => f.included).map(({ canonicalName, semanticName, dataType, semanticType, description, mandatory, enums }) => ({
          canonicalName,
          semanticName,
          dataType,
          semanticType,
          description,
          mandatory,
          enums: enums.map((e) => ({ value: e.value, description: e.description })),
        })),
      })),
      relationships: visibleRelationships.map((r) => ({
        from: `${moduleName(source, r.fromModuleId)}.${findField(source, r.fromModuleId, r.fromFieldId)?.canonicalName}`,
        to: `${moduleName(source, r.toModuleId)}.${findField(source, r.toModuleId, r.toFieldId)?.canonicalName}`,
        type: r.type,
        description: r.description,
      })),
    },
    null,
    2,
  );

  return (
    <>
      <Link href="/upload" className="mb-3 inline-flex items-center gap-1 text-sm font-semibold text-muted hover:text-text">
        <IconArrowLeft size={15} /> Sources
      </Link>
      <PageHeader
        title={source.name}
        subtitle={`${source.type.toUpperCase()} · created ${formatDate(source.createdAt)} · updated ${formatDate(source.updatedAt)}`}
        actions={<Badge tone={STATUS_TONE[source.status]}>{STATUS_LABEL[source.status]}</Badge>}
      />

      {tab !== "modules" && (
        <>
          <div className="mb-3 flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setTab("modules");
                setPage(0);
              }}
              className="inline-flex items-center gap-1 text-sm font-semibold text-muted hover:text-text"
            >
              <IconArrowLeft size={15} /> Back to modules
            </button>
            {active && <span className="text-sm font-bold text-text">/ {active.name}</span>}
          </div>
          <Tabs
            tabs={[
              { key: "fields", label: "Fields", count: allFields.length },
              { key: "enums", label: "Enums", count: allEnums.reduce((n, { f }) => n + f.enums.length, 0) },
              { key: "relationships", label: "Relationships", count: activeRelationships.length },
              { key: "records", label: "Records" },
              { key: "json", label: "Schema JSON" },
            ]}
            value={tab}
            onChange={(t) => {
              setTab(t);
              setPage(0);
            }}
          />
        </>
      )}

      <div className="mt-5">
        {tab === "modules" && (
          <>
            <div className="mb-3 flex items-center gap-2">
              <h2 className="text-sm font-bold text-text">Modules</h2>
              <Badge>{source.modules.length}</Badge>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
            {source.modules.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  setActiveId(m.id);
                  setPage(0);
                  setTab("fields");
                }}
                className="w-full text-left"
              >
                <Card
                  className={`cursor-pointer p-5 transition-colors ${
                    m.id === active?.id ? "border-accent ring-1 ring-accent" : "hover:border-accent/50"
                  }`}
                >
                <h3 className="text-base font-bold">{m.name}</h3>
                <p className="mt-1 text-sm text-muted">{m.description || "No description"}</p>
                <div className="mt-3 flex gap-2 text-xs">
                  <Badge>{m.fields.filter((f) => f.included).length} fields</Badge>
                  <Badge>{m.recordCount.toLocaleString()} records</Badge>
                  <Badge className="font-mono">{m.sourceRef}</Badge>
                </div>
                </Card>
              </button>
            ))}
          </div>
          </>
        )}

        {tab === "fields" && (
          <Card>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-left text-sm">
                <thead className="text-xs text-muted">
                  <tr>
                    {["Module", "Canonical", "Semantic name", "Type", "Semantic", "Required", "Description"].map((h) => (
                      <th key={h} className="px-4 py-2.5 font-semibold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {allFields.map(({ m, f }) => (
                    <tr key={f.id} className="border-t align-top">
                      <td className="px-4 py-2 text-muted">{m.name}</td>
                      <td className="px-4 py-2 font-mono text-xs">{f.canonicalName}</td>
                      <td className="px-4 py-2 font-semibold">{f.semanticName}</td>
                      <td className="px-4 py-2">
                        <Badge>{f.dataType}</Badge>
                      </td>
                      <td className="px-4 py-2">{f.semanticType ? <Badge tone="primary">{f.semanticType}</Badge> : "—"}</td>
                      <td className="px-4 py-2">{f.mandatory ? <Badge tone="danger">Yes</Badge> : <span className="text-muted">No</span>}</td>
                      <td className="max-w-xs px-4 py-2 text-xs text-muted">{f.description}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        )}

        {tab === "enums" &&
          (allEnums.length === 0 ? (
            <EmptyState icon={<IconCopy size={22} />} title="No enum fields" body="No categorical fields were identified for this source." />
          ) : (
            <div className="grid gap-3 md:grid-cols-2">
              {allEnums.map(({ m, f }) => (
                <Card key={f.id} className="p-4">
                  <div className="mb-2 text-sm font-bold">
                    {m.name} <span className="font-normal text-muted">›</span> <span className="font-mono text-xs">{f.canonicalName}</span>
                  </div>
                  <ul className="space-y-1.5">
                    {f.enums.map((e, idx) => {
                      const val = typeof e === "string" ? e : e.value;
                      const desc = typeof e === "string" ? "" : e.description;
                      const key = typeof e === "string" ? `${f.id}-${idx}` : e.id;
                      return (
                        <li key={key} className="flex gap-2 text-xs">
                          <Badge tone="info">{val}</Badge>
                          {desc && <span className="text-muted">{desc}</span>}
                        </li>
                      );
                    })}
                  </ul>
                </Card>
              ))}
            </div>
          ))}

        {tab === "relationships" &&
          (activeRelationships.length === 0 ? (
            <EmptyState icon={<IconArrowRight size={22} />} title="No relationships" body="This module has no links to other modules." />
          ) : (
            <div className="space-y-3">
              {activeRelationships.map((r) => (
                <Card key={r.id} className="p-4">
                  <div className="flex flex-wrap items-center gap-2 text-sm font-bold">
                    {moduleName(source, r.fromModuleId)}.<span className="font-mono font-semibold">{findField(source, r.fromModuleId, r.fromFieldId)?.canonicalName}</span>
                    <IconArrowRight size={15} className="text-primary" />
                    {moduleName(source, r.toModuleId)}.<span className="font-mono font-semibold">{findField(source, r.toModuleId, r.toFieldId)?.canonicalName}</span>
                    <Badge tone="info">{r.type}</Badge>
                  </div>
                  <p className="mt-1.5 text-sm text-muted">{r.description || "No description"}</p>
                </Card>
              ))}
            </div>
          ))}

        {tab === "records" && active && (
          <div className="min-w-0">
              <Input
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setPage(0);
                }}
                placeholder="Search records…"
                className="mb-3"
              />
              <Card>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="text-muted">
                      <tr>
                        {cols.map((c) => (
                          <th key={c} className="whitespace-nowrap px-3 py-2.5 font-semibold">
                            {c}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {pageRows.map((r, i) => (
                        <tr key={i} className="border-t">
                          {cols.map((c) => (
                            <td key={c} className="max-w-[220px] truncate whitespace-nowrap px-3 py-2 font-mono">
                              {String(r[c] ?? "")}
                            </td>
                          ))}
                        </tr>
                      ))}
                      {pageRows.length === 0 && (
                        <tr>
                          <td colSpan={cols.length || 1} className="px-3 py-8 text-center text-muted">
                            No matching records.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
                <div className="flex items-center justify-between border-t px-3 py-2 text-xs text-muted">
                  <span>
                    {filteredRecords.length.toLocaleString()} records · page {page + 1} of {pageCount}
                  </span>
                  <div className="flex gap-2">
                    <Button size="sm" disabled={page === 0} onClick={() => setPage(page - 1)}>
                      Previous
                    </Button>
                    <Button size="sm" disabled={page + 1 >= pageCount} onClick={() => setPage(page + 1)}>
                      Next
                    </Button>
                  </div>
                </div>
              </Card>
            </div>
        )}

        {tab === "json" && (
          <Card className="relative">
            <button
              onClick={() => navigator.clipboard?.writeText(schemaJson)}
              className="absolute right-3 top-3 flex items-center gap-1 rounded-md border bg-surface px-2 py-1 text-xs font-semibold text-muted hover:text-text"
            >
              <IconCopy size={13} /> Copy
            </button>
            <pre className="max-h-[560px] overflow-auto p-4 font-mono text-xs leading-relaxed">{schemaJson}</pre>
          </Card>
        )}
      </div>
    </>
  );
}
