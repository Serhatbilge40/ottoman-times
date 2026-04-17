"use client";

import { Heart, ThumbsUp, Flame, Lightbulb, Frown } from "lucide-react";
import { useEffect, useState } from "react";

export type Reaction = "like" | "love" | "insightful" | "fire" | "sad";

const REACTIONS: { key: Reaction; icon: typeof Heart; label: string; color: string }[] = [
    { key: "like", icon: ThumbsUp, label: "Gefällt mir", color: "text-ottoman-turquoise" },
    { key: "love", icon: Heart, label: "Liebe", color: "text-ottoman-red" },
    { key: "insightful", icon: Lightbulb, label: "Aufschlussreich", color: "text-ottoman-gold" },
    { key: "fire", icon: Flame, label: "Stark", color: "text-[#E07020]" },
    { key: "sad", icon: Frown, label: "Traurig", color: "text-[#6B4C9A]" },
];

const STORAGE_PREFIX = "ottoman-reactions:";

interface Counts {
    counts: Record<Reaction, number>;
    mine: Reaction | null;
}

function readCounts(articleId: string): Counts {
    if (typeof window === "undefined") {
        return { counts: emptyCounts(), mine: null };
    }
    try {
        const raw = window.localStorage.getItem(STORAGE_PREFIX + articleId);
        if (!raw) return { counts: seedCounts(articleId), mine: null };
        return JSON.parse(raw) as Counts;
    } catch {
        return { counts: emptyCounts(), mine: null };
    }
}

function emptyCounts(): Record<Reaction, number> {
    return { like: 0, love: 0, insightful: 0, fire: 0, sad: 0 };
}

/** Seed deterministic-but-varied initial counts so the UI doesn't look empty. */
function seedCounts(articleId: string): Record<Reaction, number> {
    let hash = 0;
    for (let i = 0; i < articleId.length; i++) hash = (hash * 31 + articleId.charCodeAt(i)) | 0;
    const base = Math.abs(hash) % 200;
    return {
        like: base + 12,
        love: Math.floor(base / 2) + 3,
        insightful: Math.floor(base / 3) + 2,
        fire: Math.floor(base / 4) + 1,
        sad: Math.floor(base / 8),
    };
}

function writeCounts(articleId: string, value: Counts) {
    window.localStorage.setItem(STORAGE_PREFIX + articleId, JSON.stringify(value));
}

interface LikeButtonsProps {
    articleId: string;
}

export function LikeButtons({ articleId }: LikeButtonsProps) {
    const [state, setState] = useState<Counts>({ counts: emptyCounts(), mine: null });
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setState(readCounts(articleId));
        setMounted(true);
    }, [articleId]);

    const onReact = (r: Reaction) => {
        setState((prev) => {
            const counts = { ...prev.counts };
            if (prev.mine === r) {
                counts[r] = Math.max(0, counts[r] - 1);
                const next = { counts, mine: null };
                writeCounts(articleId, next);
                return next;
            }
            if (prev.mine) counts[prev.mine] = Math.max(0, counts[prev.mine] - 1);
            counts[r] = counts[r] + 1;
            const next = { counts, mine: r };
            writeCounts(articleId, next);
            return next;
        });
    };

    const total = Object.values(state.counts).reduce((a, b) => a + b, 0);

    return (
        <div className="rounded-lg border border-border bg-white p-4">
            <div className="flex items-center justify-between mb-3">
                <p className="text-sm font-semibold">Wie fanden Sie diesen Artikel?</p>
                {mounted && <span className="text-xs text-muted-foreground">{total.toLocaleString()} Reaktionen</span>}
            </div>
            <div className="flex flex-wrap gap-2">
                {REACTIONS.map((r) => {
                    const Icon = r.icon;
                    const active = state.mine === r.key;
                    return (
                        <button
                            key={r.key}
                            type="button"
                            onClick={() => onReact(r.key)}
                            aria-pressed={active}
                            aria-label={r.label}
                            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-medium transition-all ${
                                active
                                    ? "border-ottoman-gold bg-ottoman-gold/10 scale-105"
                                    : "border-border bg-white hover:border-ottoman-gold"
                            }`}
                        >
                            <Icon className={`h-4 w-4 ${active ? r.color : "text-muted-foreground"}`} />
                            <span className={active ? r.color : "text-foreground"}>
                                {mounted ? state.counts[r.key].toLocaleString() : 0}
                            </span>
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
