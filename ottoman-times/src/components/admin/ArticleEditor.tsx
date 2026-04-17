"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Code2, Eye, FileText } from "lucide-react";
import { marked } from "marked";
import TurndownService from "turndown";
import { RichEditor } from "./RichEditor";

marked.setOptions({ gfm: true, breaks: false });
const turndown = new TurndownService({ headingStyle: "atx", codeBlockStyle: "fenced" });

interface Props {
    name: string;
    defaultValue?: string;
    placeholder?: string;
}

type Mode = "rich" | "markdown" | "preview";

export function ArticleEditor({ name, defaultValue = "", placeholder }: Props) {
    const [mode, setMode] = useState<Mode>("rich");
    const [html, setHtml] = useState(defaultValue);
    const mdCache = useRef<string | null>(null);

    const markdown = useMemo(() => {
        if (mode === "markdown" && mdCache.current !== null) return mdCache.current;
        return turndown.turndown(html || "");
    }, [html, mode]);

    useEffect(() => {
        if (mode !== "markdown") mdCache.current = null;
    }, [mode]);

    const onMarkdownChange = (md: string) => {
        mdCache.current = md;
        const rendered = marked.parse(md, { async: false }) as string;
        setHtml(rendered);
    };

    return (
        <div className="space-y-2">
            <div className="flex items-center gap-2">
                <ModeBtn active={mode === "rich"} onClick={() => setMode("rich")} icon={<FileText size={14} />}>
                    Rich-Text
                </ModeBtn>
                <ModeBtn active={mode === "markdown"} onClick={() => setMode("markdown")} icon={<Code2 size={14} />}>
                    Markdown
                </ModeBtn>
                <ModeBtn active={mode === "preview"} onClick={() => setMode("preview")} icon={<Eye size={14} />}>
                    Vorschau
                </ModeBtn>
            </div>

            {mode === "rich" && <RichEditor value={html} onChange={setHtml} placeholder={placeholder} />}

            {mode === "markdown" && (
                <textarea
                    value={markdown}
                    onChange={(e) => onMarkdownChange(e.target.value)}
                    rows={20}
                    className="w-full rounded-lg border border-border bg-white p-4 font-mono text-sm focus:border-ottoman-gold focus:outline-none"
                    placeholder="# Überschrift&#10;&#10;Ihr Markdown-Inhalt…"
                />
            )}

            {mode === "preview" && (
                <div
                    className="prose prose-lg max-w-none rounded-lg border border-border bg-white p-6"
                    dangerouslySetInnerHTML={{ __html: html || "<p class='text-muted-foreground'>Kein Inhalt.</p>" }}
                />
            )}

            <input type="hidden" name={name} value={html} />
        </div>
    );
}

function ModeBtn({
    active,
    onClick,
    icon,
    children,
}: {
    active: boolean;
    onClick: () => void;
    icon: React.ReactNode;
    children: React.ReactNode;
}) {
    return (
        <button
            type="button"
            onClick={onClick}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
                active
                    ? "border-ottoman-red bg-ottoman-red text-white"
                    : "border-border bg-white hover:border-ottoman-gold"
            }`}
        >
            {icon}
            {children}
        </button>
    );
}
