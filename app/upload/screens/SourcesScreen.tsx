"use client";

import { IconAlertTriangle, IconApi, IconDatabaseOff, IconFileSpreadsheet, IconFileTypeCsv, IconPlus, IconTrash } from "@tabler/icons-react";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { deleteSource, listSources } from "@/app/upload/lib/api";
import { STATUS_LABEL, STATUS_TONE } from "@/app/upload/lib/constants";
import type { Source, SourceType } from "@/app/upload/lib/types";
import { formatDate } from "@/app/upload/lib/utils";
import { Badge, Button, Card, EmptyState, ErrorNote, PageHeader } from "../components/ui";

const TYPE_ICON: Record<SourceType, typeof IconApi> = { csv: IconFileTypeCsv, excel: IconFileSpreadsheet, api: IconApi };
const TYPE_LABEL: Record<SourceType, string> = { csv: "CSV", excel: "Excel", api: "REST API" };

export function SourcesScreen() {
  const [sources, setSources] = useState<Source[] | null>(null);
  const [pendingDelete, setPendingDelete] = useState<Source | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [error, setError] = useState("");

  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    listSources().then(setSources);
  }, []);

  const closeDeleteModal = useCallback((restoreFocus = true) => {
    setPendingDelete(null);
    if (restoreFocus) {
      window.requestAnimationFrame(() => triggerRef.current?.focus());
    }
  }, []);

  useEffect(() => {
    if (!pendingDelete) return;
    dialogRef.current?.querySelector<HTMLButtonElement>("button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !deletingId) {
        e.preventDefault();
        closeDeleteModal(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [pendingDelete, deletingId, closeDeleteModal]);

  const confirmDelete = async () => {
    if (!pendingDelete || deletingId) return;
    const target = pendingDelete;
    setError("");
    setDeletingId(target.id);
    try {
      const keys = target.modules?.length
        ? target.modules.map((m) => m.name).filter(Boolean)
        : [target.name || target.id];
      for (const key of keys) {
        await deleteSource(key);
      }
      setSources((prev) => prev?.filter((s) => s.id !== target.id) ?? null);
      closeDeleteModal(false);
    } catch (err: unknown) {
      closeDeleteModal(true);
      setError(err instanceof Error ? err.message : "Failed to delete source.");
    } finally {
      setDeletingId(null);
    }
  };

  const totals = sources
    ? {
        sources: sources.length,
        modules: sources.reduce((n, s) => n + s.modules.length, 0),
        fields: sources.reduce((n, s) => n + s.modules.reduce((m, mod) => m + mod.fields.length, 0), 0),
        records: sources.reduce((n, s) => n + s.modules.reduce((m, mod) => m + mod.recordCount, 0), 0),
      }
    : null;

  return (
    <>
      <PageHeader
        title="Sources"
        subtitle="Data sources that Iqqra AI can understand. Each one is described by modules, fields, enums and relationships."
        actions={
          <Link href="/upload/new">
            <Button variant="primary">
              <IconPlus size={16} /> New source
            </Button>
          </Link>
        }
      />

      {/* Bento summary */}
      <div className="mb-6 grid grid-cols-2 gap-3 md:grid-cols-4">
        {(["sources", "modules", "fields", "records"] as const).map((k) => (
          <Card key={k} className="p-4">
            <div className="text-xs font-semibold uppercase tracking-wide text-muted">{k}</div>
            <div className="mt-1 text-2xl font-extrabold">{totals ? totals[k].toLocaleString() : "—"}</div>
          </Card>
        ))}
      </div>

      {error && (
        <div className="mb-4">
          <ErrorNote>{error}</ErrorNote>
        </div>
      )}

      {sources === null && (
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-40 animate-pulse rounded-xl bg-raised" />
          ))}
        </div>
      )}

      {sources?.length === 0 && (
        <EmptyState
          icon={<IconDatabaseOff size={22} />}
          title="No sources yet"
          body="Upload a CSV, an Excel workbook or connect a REST API to create your first source."
          action={
            <Link href="/upload/new">
              <Button variant="primary">
                <IconPlus size={16} /> New source
              </Button>
            </Link>
          }
        />
      )}

      {sources && sources.length > 0 && (
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {sources.map((s, i) => {
            const Icon = TYPE_ICON[s.type];
            const records = s.modules.reduce((n, m) => n + m.recordCount, 0);
            return (
              <div key={s.id} className="schema-source-enter" style={{ animationDelay: `${i * 40}ms` }}>
                <Card className="group relative flex h-full flex-col p-5 transition-colors hover:border-primary-border">
                  <div className="mb-4 flex items-start justify-between gap-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-soft text-primary">
                      <Icon size={20} />
                    </div>
                    <Badge tone={STATUS_TONE[s.status]}>{STATUS_LABEL[s.status]}</Badge>
                  </div>
                  <Link href={`/upload/${s.id}`} className="after:absolute after:inset-0">
                    <h3 className="text-base font-bold leading-snug">{s.name}</h3>
                  </Link>
                  <p className="mt-0.5 text-xs text-muted">
                    {TYPE_LABEL[s.type]} · updated {formatDate(s.updatedAt)}
                  </p>
                  <div className="mt-4 grid grid-cols-3 gap-2 border-t pt-3 text-center">
                    <Stat label="Modules" value={s.modules.length} />
                    <Stat label="Fields" value={s.modules.reduce((n, m) => n + m.fields.length, 0)} />
                    <Stat label="Records" value={records} />
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      triggerRef.current = e.currentTarget;
                      setPendingDelete(s);
                    }}
                    disabled={deletingId === s.id}
                    aria-label={`Delete ${s.name}`}
                    className="relative z-10 mt-3 flex items-center gap-1 self-end text-xs font-semibold text-muted opacity-0 transition-opacity hover:text-danger focus-visible:opacity-100 group-hover:opacity-100 disabled:opacity-50"
                  >
                    <IconTrash size={14} /> {deletingId === s.id ? "Deleting..." : "Delete"}
                  </button>
                </Card>
              </div>
            );
          })}
        </div>
      )}

      {pendingDelete && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-bg/75 p-4 backdrop-blur-[2px]"
          onClick={() => !deletingId && closeDeleteModal(true)}
        >
          <div
            ref={dialogRef}
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="delete-source-title"
            className="w-full max-w-sm overflow-hidden rounded-xl border border-primary-border bg-surface shadow-xl ring-1 ring-primary-soft"
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => {
              if (e.key !== "Tab") return;
              const buttons = dialogRef.current?.querySelectorAll<HTMLButtonElement>("button:not(:disabled)");
              if (!buttons || buttons.length < 2) return;
              const first = buttons[0];
              const last = buttons[buttons.length - 1];
              if (e.shiftKey && document.activeElement === first) {
                e.preventDefault();
                last.focus();
              } else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault();
                first.focus();
              }
            }}
          >
            <div className="p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-primary-border bg-primary-soft text-primary">
                  <IconAlertTriangle size={18} />
                </div>
                <div className="min-w-0">
                  <h2 id="delete-source-title" className="text-sm font-bold text-text">
                    Delete <span className="text-danger">{pendingDelete.name}</span>?
                  </h2>
                  <p className="mt-0.5 text-xs text-muted">
                    This source and its data will be deleted.
                  </p>
                </div>
              </div>
            </div>
            <div className="flex justify-end gap-2 border-t bg-raised px-5 py-3">
              <Button
                type="button"
                variant="secondary"
                size="sm"
                disabled={Boolean(deletingId)}
                onClick={() => closeDeleteModal(true)}
              >
                Cancel
              </Button>
              <Button
                type="button"
                variant="danger"
                size="sm"
                loading={deletingId === pendingDelete.id}
                onClick={confirmDelete}
                className="!border-danger !bg-danger !text-bg hover:!opacity-90"
              >
                Delete
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <div className="text-lg font-extrabold">{value.toLocaleString()}</div>
      <div className="text-xs text-muted">{label}</div>
    </div>
  );
}
