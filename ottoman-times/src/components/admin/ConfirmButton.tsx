"use client";

import { useTransition } from "react";
import { Trash2 } from "lucide-react";

export function ConfirmButton({
    action,
    label = "Löschen",
    confirmText = "Wirklich löschen?",
    variant = "danger",
}: {
    action: () => Promise<void>;
    label?: string;
    confirmText?: string;
    variant?: "danger" | "muted";
}) {
    const [pending, start] = useTransition();
    const cls =
        variant === "danger"
            ? "text-red-600 hover:bg-red-50"
            : "text-muted-foreground hover:bg-muted";
    return (
        <button
            type="button"
            disabled={pending}
            onClick={() => {
                if (!confirm(confirmText)) return;
                start(async () => {
                    await action();
                });
            }}
            className={`inline-flex items-center gap-1 rounded p-1.5 text-xs font-semibold disabled:opacity-50 ${cls}`}
            title={label}
        >
            <Trash2 size={14} />
            <span className="sr-only">{label}</span>
        </button>
    );
}
