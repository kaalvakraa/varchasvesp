"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { api } from "@/lib/client-api";
import { errorText } from "@/lib/error-text";
import { Alert, Badge, Button, Card, Field, Input, Select, Stat } from "../ui";

export interface CockpitTask { id: string; key: string; title: string; standard: boolean; required: boolean; status: string; ownerId: string | null; owner: string | null; dueOn: string | null; overdue: boolean; note: string | null; completedBy: string | null }
export interface CockpitPaper { id: string; title: string; reference: string | null; fileId: string | null; file: string | null; required: boolean; status: string; preparedBy: string | null; preparer: string | null; reviewer: string | null; reviewNote: string | null }
export interface Cockpit {
  period: string; closed: { at: string } | null; missingStandard: number; tasks: CockpitTask[]; workpapers: CockpitPaper[]; waiting: { key: string; count: number; href: string }[];
  progress: { tasksTotal: number; tasksDone: number; tasksOpenRequired: number; papersTotal: number; papersReviewed: number; papersOpenRequired: number; percent: number; ready: boolean };
}

const NS = ["closeCockpit.errors", "close.errors"];
const toBase64 = (file: File) => new Promise<string>((resolve, reject) => {
  const r = new FileReader();
  r.onload = () => resolve(String(r.result).split(",")[1] ?? "");
  r.onerror = () => reject(r.error);
  r.readAsDataURL(file);
});

/** The month-end close: the steps people tick off, the working papers kept for the month, and what the books are still waiting on. */
export function CloseCockpit({ cockpit, members, meId, can }: { cockpit: Cockpit; members: { userId: string; name: string }[]; meId: string; can: { edit: boolean; create: boolean; approve: boolean } }) {
  const t = useTranslations();
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const locked = !!cockpit.closed;
  const p = cockpit.progress;

  async function act(fn: () => Promise<unknown>) {
    setBusy(true); setError(null);
    try { await fn(); router.refresh(); } catch (err) { setError(errorText(t, err, NS)); } finally { setBusy(false); }
  }
  const val = (f: FormData, k: string) => String(f.get(k) ?? "").trim();
  const patchTask = (id: string, body: object) => act(() => api(`/close/tasks/${id}`, { method: "PATCH", body }));

  function addTask(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    void act(async () => { await api("/close/tasks", { body: { period: cockpit.period, title: val(f, "title"), required: f.get("required") === "on", ...(val(f, "owner") ? { ownerId: val(f, "owner") } : {}), ...(val(f, "due") ? { dueOn: val(f, "due") } : {}) } }); form.reset(); });
  }
  function addPaper(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const file = f.get("file");
    void act(async () => {
      let fileId: string | undefined;
      if (file instanceof File && file.size) fileId = (await api<{ id: string }>("/files", { body: { name: file.name, contentType: file.type || "application/pdf", base64: await toBase64(file) } })).id;
      await api("/close/workpapers", { body: { period: cockpit.period, title: val(f, "title"), ...(val(f, "reference") ? { reference: val(f, "reference") } : {}), ...(fileId ? { fileId } : {}), required: f.get("required") === "on" } });
      form.reset();
    });
  }
  const review = (id: string, decision: "review" | "unreview") => act(async () => {
    const note = decision === "unreview" ? window.prompt(t("closeCockpit.unreviewWhy")) : null;
    if (decision === "unreview" && !note?.trim()) return;
    await api(`/close/workpapers/${id}/review`, { body: { decision, note } });
  });
  const taskTone = (s: string) => (s === "done" ? "success" : s === "skipped" ? "neutral" : "warning") as "success" | "neutral" | "warning";

  return (
    <div className="flex flex-col gap-4">
      <Card>
        <form className="flex flex-wrap items-end gap-3">
          <Field label={t("close.month")}><Input name="period" type="month" defaultValue={cockpit.period} className="w-56" /></Field>
          <Button type="submit" variant="outline">{t("common.apply")}</Button>
          <Link href={`/accounts/close?period=${cockpit.period}`} className="py-2 text-sm font-medium text-primary hover:underline">{t("closeCockpit.openChecklist")}</Link>
          <span className="ml-auto">{locked ? <Badge tone="success">{t("closeCockpit.closed")}</Badge> : p.ready ? <Badge tone="success">{t("closeCockpit.ready")}</Badge> : <Badge tone="warning">{t("closeCockpit.waitingOn", { count: p.tasksOpenRequired + p.papersOpenRequired })}</Badge>}</span>
        </form>
      </Card>
      {error ? <Alert>{error}</Alert> : null}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat label={t("closeCockpit.progress")} value={`${p.percent}%`} tone={p.ready ? "success" : "primary"} />
        <Stat label={t("closeCockpit.steps")} value={`${p.tasksDone}/${p.tasksTotal}`} note={t("closeCockpit.openRequired", { count: p.tasksOpenRequired })} />
        <Stat label={t("closeCockpit.papers")} value={`${p.papersReviewed}/${p.papersTotal}`} note={t("closeCockpit.openRequired", { count: p.papersOpenRequired })} />
        <Stat label={t("closeCockpit.books")} value={String(cockpit.waiting.reduce((s, w) => s + w.count, 0))} note={t("closeCockpit.booksNote")} />
      </div>

      <Card className="p-0">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-4 py-2">
          <h2 className="text-sm font-semibold">{t("closeCockpit.stepsTitle")}</h2>
          {can.edit && !locked && cockpit.missingStandard ? <Button size="sm" variant="outline" disabled={busy} onClick={() => void act(() => api("/close/cockpit/seed", { body: { period: cockpit.period } }))}>{t("closeCockpit.setUp", { count: cockpit.missingStandard })}</Button> : null}
        </div>
        {cockpit.tasks.length ? (
          <ul className="divide-y divide-border">
            {cockpit.tasks.map((k) => (
              <li key={k.id} className="flex flex-col gap-1.5 px-4 py-2.5 text-sm">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="min-w-0 flex-1 basis-56 font-medium break-words">{k.title}</span>
                  {!k.required ? <Badge tone="neutral">{t("closeCockpit.optional")}</Badge> : null}
                  <Badge tone={taskTone(k.status)}>{t(`closeCockpit.status.${k.status}`)}</Badge>
                </div>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
                  <span>{k.owner ? t("closeCockpit.ownedBy", { name: k.owner }) : t("closeCockpit.noOwner")}</span>
                  {k.dueOn ? <span className={k.overdue ? "font-semibold text-danger" : ""}>{t("closeCockpit.dueOn", { date: k.dueOn })}</span> : null}
                  {k.completedBy && k.status !== "open" ? <span>{t("closeCockpit.by", { name: k.completedBy })}</span> : null}
                  {k.note ? <span className="break-words">{k.note}</span> : null}
                </div>
                {can.edit && !locked ? (
                  <div className="flex flex-wrap items-center gap-2">
                    {k.status === "open" ? <Button size="sm" disabled={busy} onClick={() => void patchTask(k.id, { status: "done" })}>{t("closeCockpit.markDone")}</Button> : <Button size="sm" variant="outline" disabled={busy} onClick={() => void patchTask(k.id, { status: "open" })}>{t("closeCockpit.reopenStep")}</Button>}
                    {k.status === "open" ? <Button size="sm" variant="outline" disabled={busy} onClick={() => { const note = window.prompt(t("closeCockpit.skipWhy")); if (note?.trim()) void patchTask(k.id, { status: "skipped", note: note.trim() }); }}>{t("closeCockpit.skip")}</Button> : null}
                    <Select aria-label={t("closeCockpit.owner")} value={k.ownerId ?? ""} onChange={(e) => void patchTask(k.id, { ownerId: e.target.value || null })} className="w-44">
                      <option value="">{t("closeCockpit.noOwner")}</option>{members.map((m) => <option key={m.userId} value={m.userId}>{m.name}</option>)}
                    </Select>
                    <Input aria-label={t("closeCockpit.due")} type="date" defaultValue={k.dueOn ?? ""} onBlur={(e) => { if ((e.target.value || null) !== k.dueOn) void patchTask(k.id, { dueOn: e.target.value || null }); }} className="w-40" />
                    {!k.standard ? <Button size="sm" variant="outline" disabled={busy} onClick={() => void act(() => api(`/close/tasks/${k.id}`, { method: "DELETE" }))}>{t("closeCockpit.remove")}</Button> : null}
                  </div>
                ) : null}
              </li>
            ))}
          </ul>
        ) : <p className="px-4 py-6 text-sm text-muted">{t("closeCockpit.noSteps")}</p>}
        {can.edit && !locked ? (
          <form onSubmit={addTask} className="flex flex-wrap items-end gap-3 border-t border-border px-4 py-3">
            <Field label={t("closeCockpit.newStep")}><Input name="title" required maxLength={120} className="w-64" /></Field>
            <Field label={t("closeCockpit.owner")}><Select name="owner" className="w-44"><option value="">{t("closeCockpit.noOwner")}</option>{members.map((m) => <option key={m.userId} value={m.userId}>{m.name}</option>)}</Select></Field>
            <Field label={t("closeCockpit.due")}><Input name="due" type="date" className="w-40" /></Field>
            <label className="flex items-center gap-2 py-2 text-sm"><input type="checkbox" name="required" defaultChecked className="size-4 accent-primary" />{t("closeCockpit.required")}</label>
            <Button type="submit" variant="outline" disabled={busy}>{t("closeCockpit.addStep")}</Button>
          </form>
        ) : null}
      </Card>

      <Card className="p-0">
        <h2 className="border-b border-border px-4 py-2 text-sm font-semibold">{t("closeCockpit.papersTitle")}</h2>
        {cockpit.workpapers.length ? (
          <ul className="divide-y divide-border">
            {cockpit.workpapers.map((w) => (
              <li key={w.id} className="flex flex-col gap-1.5 px-4 py-2.5 text-sm">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="min-w-0 flex-1 basis-56 font-medium break-words">{w.title}</span>
                  {!w.required ? <Badge tone="neutral">{t("closeCockpit.optional")}</Badge> : null}
                  <Badge tone={w.status === "reviewed" ? "success" : "warning"}>{t(`closeCockpit.paper.${w.status}`)}</Badge>
                </div>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
                  {w.fileId ? <a href={`/api/files/${w.fileId}`} className="font-medium text-primary hover:underline">{w.file ?? t("closeCockpit.openFile")}</a> : null}
                  {w.reference ? <span className="break-words">{w.reference}</span> : null}
                  <span>{t("closeCockpit.preparedBy", { name: w.preparer ?? "-" })}</span>
                  {w.reviewer ? <span>{t("closeCockpit.reviewedBy", { name: w.reviewer })}</span> : null}
                  {w.reviewNote ? <span className="break-words">{w.reviewNote}</span> : null}
                </div>
                {!locked && can.approve ? (
                  <div className="flex flex-wrap gap-2">
                    {w.status === "prepared" ? <Button size="sm" disabled={busy || w.preparedBy === meId} onClick={() => void review(w.id, "review")}>{t("closeCockpit.review")}</Button> : <Button size="sm" variant="outline" disabled={busy} onClick={() => void review(w.id, "unreview")}>{t("closeCockpit.unreview")}</Button>}
                    {w.status === "prepared" && w.preparedBy === meId ? <span className="py-1 text-xs text-muted">{t("closeCockpit.otherReviews")}</span> : null}
                  </div>
                ) : null}
              </li>
            ))}
          </ul>
        ) : <p className="px-4 py-6 text-sm text-muted">{t("closeCockpit.noPapers")}</p>}
        {can.create && !locked ? (
          <form onSubmit={addPaper} className="flex flex-wrap items-end gap-3 border-t border-border px-4 py-3">
            <Field label={t("closeCockpit.paperTitle")}><Input name="title" required maxLength={120} className="w-56" /></Field>
            <Field label={t("closeCockpit.reference")}><Input name="reference" maxLength={200} className="w-56" /></Field>
            <Field label={t("closeCockpit.file")}><Input name="file" type="file" accept="application/pdf,image/png,image/jpeg,image/webp" className="w-64" /></Field>
            <label className="flex items-center gap-2 py-2 text-sm"><input type="checkbox" name="required" defaultChecked className="size-4 accent-primary" />{t("closeCockpit.required")}</label>
            <Button type="submit" variant="outline" disabled={busy}>{t("closeCockpit.addPaper")}</Button>
          </form>
        ) : null}
      </Card>

      <Card className="p-0">
        <h2 className="border-b border-border px-4 py-2 text-sm font-semibold">{t("closeCockpit.booksTitle")}</h2>
        <ul className="divide-y divide-border">
          {cockpit.waiting.map((w) => (
            <li key={w.key} className="flex flex-wrap items-center gap-3 px-4 py-2.5 text-sm">
              <span className="min-w-0 flex-1 basis-56">{t(`closeCockpit.waiting.${w.key}`)}</span>
              {w.count ? <Badge tone="warning">{w.count}</Badge> : <Badge tone="success">{t("close.clear")}</Badge>}
              {w.count ? <Link href={w.href} className="font-medium text-primary hover:underline">{t("closeCockpit.goFix")}</Link> : null}
            </li>
          ))}
        </ul>
      </Card>
      <p className="text-xs text-muted">{t("closeCockpit.footnote")}</p>
    </div>
  );
}
