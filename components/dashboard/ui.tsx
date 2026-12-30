"use client";

import { useEffect, useRef } from "react";
import { danger, primary, secondary } from "@/components/dashboard/styles";

export { card, danger, iconButton, input, primary, secondary } from "@/components/dashboard/styles";

const STATUS: Record<string, [string, string]> = {
  published: ["Published", "bg-green-50 text-green-900 border-green-200"],
  draft: ["Draft", "bg-amber-50 text-amber-900 border-amber-200"],
  scheduled: ["Scheduled", "bg-sky-50 text-sky-900 border-sky-200"],
  unpublished: ["Unpublished", "bg-gray-100 text-gray-800 border-gray-300"],
};

export function StatusBadge({ status, hasDraft }: { status: string; hasDraft?: boolean }) {
  const [text, style] = STATUS[status] ?? [status, ""];
  return (
    <span className="inline-flex flex-wrap gap-1.5">
      <span className={`inline-block text-xs border rounded px-2 py-0.5 ${style}`}>{text}</span>
      {hasDraft && status !== "draft" && status !== "unpublished" && (
        <span className="inline-block text-xs border rounded px-2 py-0.5 bg-amber-50 text-amber-900 border-amber-200">Unpublished changes</span>
      )}
    </span>
  );
}

export function Notice({ kind, children }: { kind: "error" | "success" | "warning"; children: React.ReactNode }) {
  const style = { error: "bg-red-50 border-red-200 text-red-900", success: "bg-green-50 border-green-200 text-green-900", warning: "bg-amber-50 border-amber-200 text-amber-950" }[kind];
  return <div role={kind === "error" ? "alert" : "status"} className={`border rounded px-4 py-3 text-sm leading-relaxed ${style}`}>{children}</div>;
}

export function Modal({ title, onClose, children, wide }: { title: string; onClose: () => void; children: React.ReactNode; wide?: boolean }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (el && !el.open) el.showModal();
  }, []);
  return (
    <dialog
      ref={ref}
      onCancel={(e) => { e.preventDefault(); onClose(); }}
      aria-label={title}
      className={`m-auto w-[calc(100%-2rem)] ${wide ? "max-w-5xl" : "max-w-lg"} max-h-[calc(100dvh-2rem)] rounded-lg p-0 bg-off-white text-bark backdrop:bg-bark/60`}
    >
      <div className="flex items-center justify-between gap-4 px-5 md:px-6 py-4 border-b border-linen sticky top-0 bg-off-white z-10">
        <h2 className="font-serif text-lg">{title}</h2>
        <button type="button" onClick={onClose} className="text-sm underline underline-offset-4 p-1">Close</button>
      </div>
      <div className="p-5 md:p-6">{children}</div>
    </dialog>
  );
}

export function Confirm({ title, children, action, busy, dangerous, onConfirm, onClose }: {
  title: string; children: React.ReactNode; action: string; busy?: boolean; dangerous?: boolean; onConfirm: () => void; onClose: () => void;
}) {
  return (
    <Modal title={title} onClose={onClose}>
      <div className="space-y-4 text-[0.95rem] leading-relaxed">{children}</div>
      <div className="flex flex-wrap justify-end gap-3 mt-6">
        <button type="button" className={secondary} onClick={onClose}>Cancel</button>
        <button type="button" className={dangerous ? danger : primary} disabled={busy} onClick={onConfirm}>{busy ? "Working…" : action}</button>
      </div>
    </Modal>
  );
}
