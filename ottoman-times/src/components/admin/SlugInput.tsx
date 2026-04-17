"use client";

import { useEffect, useState } from "react";

function slugify(input: string): string {
    return input
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9\s-]/g, "")
        .trim()
        .replace(/\s+/g, "-")
        .replace(/-+/g, "-")
        .slice(0, 80);
}

export function SlugInput({
    nameField = "title",
    slugField = "slug",
    defaultTitle = "",
    defaultSlug = "",
}: {
    nameField?: string;
    slugField?: string;
    defaultTitle?: string;
    defaultSlug?: string;
}) {
    const [title, setTitle] = useState(defaultTitle);
    const [slug, setSlug] = useState(defaultSlug);
    const [manual, setManual] = useState(defaultSlug.length > 0);

    useEffect(() => {
        if (!manual) setSlug(slugify(title));
    }, [title, manual]);

    return (
        <>
            <div>
                <label className="mb-1 block text-sm font-medium">Titel *</label>
                <input
                    type="text"
                    name={nameField}
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full rounded border border-border bg-white px-3 py-2 text-lg font-serif focus:border-ottoman-gold focus:outline-none"
                    placeholder="Artikel-Titel"
                />
            </div>
            <div>
                <label className="mb-1 block text-sm font-medium">
                    Slug
                    <span className="ml-2 text-xs text-muted-foreground">/article/{slug || "—"}</span>
                </label>
                <input
                    type="text"
                    name={slugField}
                    value={slug}
                    onChange={(e) => {
                        setManual(true);
                        setSlug(slugify(e.target.value));
                    }}
                    className="w-full rounded border border-border bg-white px-3 py-2 text-sm font-mono focus:border-ottoman-gold focus:outline-none"
                />
            </div>
        </>
    );
}
