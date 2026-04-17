"use client";

import { Eye, Pencil, Trash2, Archive, CheckCircle2, FileEdit } from "lucide-react";
import Link from "next/link";
import { useTransition } from "react";
import { deleteArticleAction, toggleArticleStatusAction } from "./actions";

export function ArticleListActions({
    id,
    slug,
    status,
}: {
    id: string;
    slug: string;
    status: string;
}) {
    const [isPending, startTransition] = useTransition();

    const onDelete = () => {
        if (!confirm("Diesen Artikel wirklich löschen? Diese Aktion kann nicht rückgängig gemacht werden.")) return;
        startTransition(async () => {
            await deleteArticleAction(id);
        });
    };

    const onToggle = (next: "draft" | "published" | "archived") => {
        startTransition(async () => {
            await toggleArticleStatusAction(id, next);
        });
    };

    return (
        <div className="flex items-center justify-end gap-1">
            <Link
                href={`/article/${slug}`}
                target="_blank"
                title="Ansehen"
                className="rounded p-1.5 text-muted-foreground hover:bg-muted hover:text-ottoman-turquoise"
            >
                <Eye size={16} />
            </Link>
            <Link
                href={`/admin/articles/${id}/edit`}
                title="Bearbeiten"
                className="rounded p-1.5 text-muted-foreground hover:bg-muted hover:text-ottoman-gold"
            >
                <Pencil size={16} />
            </Link>
            {status !== "published" && (
                <button
                    type="button"
                    title="Veröffentlichen"
                    onClick={() => onToggle("published")}
                    disabled={isPending}
                    className="rounded p-1.5 text-muted-foreground hover:bg-muted hover:text-ottoman-green disabled:opacity-50"
                >
                    <CheckCircle2 size={16} />
                </button>
            )}
            {status === "published" && (
                <button
                    type="button"
                    title="Zurück auf Entwurf"
                    onClick={() => onToggle("draft")}
                    disabled={isPending}
                    className="rounded p-1.5 text-muted-foreground hover:bg-muted disabled:opacity-50"
                >
                    <FileEdit size={16} />
                </button>
            )}
            {status !== "archived" && (
                <button
                    type="button"
                    title="Archivieren"
                    onClick={() => onToggle("archived")}
                    disabled={isPending}
                    className="rounded p-1.5 text-muted-foreground hover:bg-muted disabled:opacity-50"
                >
                    <Archive size={16} />
                </button>
            )}
            <button
                type="button"
                title="Löschen"
                onClick={onDelete}
                disabled={isPending}
                className="rounded p-1.5 text-muted-foreground hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
            >
                <Trash2 size={16} />
            </button>
        </div>
    );
}
