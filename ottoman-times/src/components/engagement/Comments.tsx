"use client";

import { MessageSquare, Send, Trash2, User } from "lucide-react";
import { FormEvent, useEffect, useState } from "react";
import { formatDistanceToNow } from "date-fns";
import { de } from "date-fns/locale";

const STORAGE_PREFIX = "ottoman-comments:";
const AUTHOR_KEY = "ottoman-comment-author";

interface Comment {
    id: string;
    author: string;
    body: string;
    createdAt: string;
}

function loadComments(articleId: string): Comment[] {
    if (typeof window === "undefined") return [];
    try {
        const raw = window.localStorage.getItem(STORAGE_PREFIX + articleId);
        return raw ? (JSON.parse(raw) as Comment[]) : [];
    } catch {
        return [];
    }
}

function saveComments(articleId: string, comments: Comment[]) {
    window.localStorage.setItem(STORAGE_PREFIX + articleId, JSON.stringify(comments));
}

export function Comments({ articleId }: { articleId: string }) {
    const [comments, setComments] = useState<Comment[]>([]);
    const [author, setAuthor] = useState("");
    const [body, setBody] = useState("");
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setComments(loadComments(articleId));
        setAuthor(window.localStorage.getItem(AUTHOR_KEY) ?? "");
        setMounted(true);
    }, [articleId]);

    const onSubmit = (e: FormEvent) => {
        e.preventDefault();
        const trimmedAuthor = author.trim();
        const trimmedBody = body.trim();
        if (!trimmedAuthor || !trimmedBody) return;
        const comment: Comment = {
            id: crypto.randomUUID(),
            author: trimmedAuthor.slice(0, 40),
            body: trimmedBody.slice(0, 1000),
            createdAt: new Date().toISOString(),
        };
        const next = [comment, ...comments];
        setComments(next);
        saveComments(articleId, next);
        window.localStorage.setItem(AUTHOR_KEY, trimmedAuthor);
        setBody("");
    };

    const onDelete = (id: string) => {
        const next = comments.filter((c) => c.id !== id);
        setComments(next);
        saveComments(articleId, next);
    };

    return (
        <section aria-labelledby="comments-heading" className="rounded-lg border border-border bg-white p-6">
            <header className="mb-4 flex items-center gap-2">
                <MessageSquare className="h-5 w-5 text-ottoman-red" />
                <h2 id="comments-heading" className="font-serif text-xl font-bold">
                    Diskussion
                </h2>
                <span className="text-sm text-muted-foreground">
                    ({mounted ? comments.length : 0})
                </span>
            </header>

            <form onSubmit={onSubmit} className="mb-6 space-y-3">
                <input
                    type="text"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    placeholder="Ihr Name"
                    maxLength={40}
                    required
                    className="w-full rounded border border-border bg-white px-3 py-2 text-sm focus:border-ottoman-gold focus:outline-none focus:ring-2 focus:ring-ottoman-gold/30"
                />
                <textarea
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                    placeholder="Ihre Meinung teilen…"
                    rows={3}
                    maxLength={1000}
                    required
                    className="w-full rounded border border-border bg-white px-3 py-2 text-sm focus:border-ottoman-gold focus:outline-none focus:ring-2 focus:ring-ottoman-gold/30"
                />
                <div className="flex items-center justify-between gap-3">
                    <p className="text-xs text-muted-foreground">
                        Kommentare werden lokal in Ihrem Browser gespeichert.
                    </p>
                    <button
                        type="submit"
                        disabled={!body.trim() || !author.trim()}
                        className="inline-flex items-center gap-2 rounded bg-ottoman-red px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-ottoman-red-dark disabled:opacity-50"
                    >
                        <Send className="h-4 w-4" />
                        Kommentar senden
                    </button>
                </div>
            </form>

            {mounted && comments.length === 0 && (
                <p className="rounded bg-muted p-6 text-center text-sm text-muted-foreground">
                    Noch keine Kommentare. Seien Sie der Erste!
                </p>
            )}

            <ul className="space-y-4">
                {mounted &&
                    comments.map((c) => (
                        <li
                            key={c.id}
                            className="group flex gap-3 rounded border border-border p-4 transition-colors hover:border-ottoman-gold/60"
                        >
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ottoman-gold/20 text-ottoman-red">
                                <User className="h-4 w-4" />
                            </div>
                            <div className="min-w-0 flex-1">
                                <div className="flex items-baseline gap-2">
                                    <p className="font-semibold">{c.author}</p>
                                    <time className="text-xs text-muted-foreground">
                                        {formatDistanceToNow(new Date(c.createdAt), { addSuffix: true, locale: de })}
                                    </time>
                                </div>
                                <p className="mt-1 whitespace-pre-wrap text-sm leading-relaxed">{c.body}</p>
                            </div>
                            <button
                                type="button"
                                onClick={() => onDelete(c.id)}
                                aria-label="Kommentar löschen"
                                className="self-start rounded p-1 text-muted-foreground opacity-0 transition-opacity hover:text-ottoman-red group-hover:opacity-100"
                            >
                                <Trash2 className="h-4 w-4" />
                            </button>
                        </li>
                    ))}
            </ul>
        </section>
    );
}
