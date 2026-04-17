"use client";

import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "ottoman-bookmarks";

export interface BookmarkItem {
    id: string;
    slug: string;
    title: string;
    excerpt?: string | null;
    imageUrl?: string | null;
    categoryName?: string | null;
    savedAt: string;
}

function readStore(): BookmarkItem[] {
    if (typeof window === "undefined") return [];
    try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        return raw ? (JSON.parse(raw) as BookmarkItem[]) : [];
    } catch {
        return [];
    }
}

function writeStore(items: BookmarkItem[]) {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    window.dispatchEvent(new CustomEvent("ottoman-bookmarks-changed"));
}

export function useBookmarks() {
    const [items, setItems] = useState<BookmarkItem[]>([]);

    useEffect(() => {
        setItems(readStore());
        const handler = () => setItems(readStore());
        window.addEventListener("ottoman-bookmarks-changed", handler);
        window.addEventListener("storage", handler);
        return () => {
            window.removeEventListener("ottoman-bookmarks-changed", handler);
            window.removeEventListener("storage", handler);
        };
    }, []);

    const add = useCallback((item: Omit<BookmarkItem, "savedAt">) => {
        const current = readStore();
        if (current.some((b) => b.id === item.id)) return;
        writeStore([{ ...item, savedAt: new Date().toISOString() }, ...current]);
    }, []);

    const remove = useCallback((id: string) => {
        writeStore(readStore().filter((b) => b.id !== id));
    }, []);

    const toggle = useCallback((item: Omit<BookmarkItem, "savedAt">) => {
        const current = readStore();
        if (current.some((b) => b.id === item.id)) {
            writeStore(current.filter((b) => b.id !== item.id));
            return false;
        }
        writeStore([{ ...item, savedAt: new Date().toISOString() }, ...current]);
        return true;
    }, []);

    const has = useCallback((id: string) => items.some((b) => b.id === id), [items]);

    return { items, add, remove, toggle, has };
}
