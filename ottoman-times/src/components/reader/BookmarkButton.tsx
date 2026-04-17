"use client";

import { Bookmark, BookmarkCheck } from "lucide-react";
import { useState } from "react";
import { BookmarkItem, useBookmarks } from "./useBookmarks";

interface BookmarkButtonProps {
    article: Omit<BookmarkItem, "savedAt">;
    variant?: "button" | "icon";
    className?: string;
}

export function BookmarkButton({ article, variant = "button", className = "" }: BookmarkButtonProps) {
    const { toggle, has } = useBookmarks();
    const [toast, setToast] = useState<string | null>(null);
    const saved = has(article.id);

    const onClick = () => {
        const nowSaved = toggle(article);
        setToast(nowSaved ? "Gespeichert in Leseliste" : "Aus Leseliste entfernt");
        window.setTimeout(() => setToast(null), 1800);
    };

    if (variant === "icon") {
        return (
            <>
                <button
                    type="button"
                    onClick={onClick}
                    aria-pressed={saved}
                    aria-label={saved ? "Aus Leseliste entfernen" : "In Leseliste speichern"}
                    className={`inline-flex h-9 w-9 items-center justify-center rounded-full border border-border transition-colors hover:border-ottoman-gold ${saved ? "text-ottoman-gold" : "text-muted-foreground"} ${className}`}
                >
                    {saved ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
                </button>
                {toast && <div className="toast" role="status">{toast}</div>}
            </>
        );
    }

    return (
        <>
            <button
                type="button"
                onClick={onClick}
                aria-pressed={saved}
                className={`inline-flex items-center gap-2 rounded border px-3 py-1.5 text-sm font-medium transition-colors ${
                    saved
                        ? "border-ottoman-gold bg-ottoman-gold/10 text-ottoman-red"
                        : "border-border bg-white hover:border-ottoman-gold hover:text-ottoman-red"
                } ${className}`}
            >
                {saved ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
                <span>{saved ? "Gespeichert" : "Speichern"}</span>
            </button>
            {toast && <div className="toast" role="status">{toast}</div>}
        </>
    );
}
