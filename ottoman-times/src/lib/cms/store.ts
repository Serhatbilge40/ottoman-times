/**
 * In-memory CMS store used as a fallback when Supabase is not configured.
 *
 * IMPORTANT: This store is process-scoped and resets on server restart.
 * It exists so that the full CMS UI (create / edit / publish / moderate)
 * remains functional in local dev and demo deployments without a real DB.
 *
 * Once Supabase env vars are set, the data layer prefers real queries and
 * this store becomes inert.
 */

import { mockArticles, mockCategories, mockAuthors } from "@/lib/mock-data";
import type { ArticleWithAuthor, Category, Profile, Tag } from "@/types/database";

export interface MediaAsset {
    id: string;
    uploader_id: string | null;
    storage_path: string;
    public_url: string;
    filename: string;
    mime_type: string;
    size_bytes: number;
    alt_text: string | null;
    caption: string | null;
    created_at: string;
}

export interface NewsletterSubscriber {
    id: string;
    email: string;
    language: string;
    confirmed_at: string | null;
    unsubscribed_at: string | null;
    created_at: string;
}

export interface NewsletterCampaign {
    id: string;
    subject: string;
    body_html: string;
    language: string;
    status: "pending" | "sending" | "sent" | "failed";
    recipient_count: number;
    scheduled_for: string | null;
    sent_at: string | null;
    created_at: string;
}

export interface SiteSettings {
    site_name: string;
    tagline_de: string;
    tagline_tr: string;
    tagline_en: string;
    breaking_enabled: boolean;
    breaking_text_de: string;
    breaking_text_tr: string;
    breaking_text_en: string;
    breaking_link: string;
    default_locale: "de" | "tr" | "en";
    maintenance_mode: boolean;
}

export interface ArticleRevision {
    id: string;
    article_id: string;
    editor_id: string | null;
    editor_name: string | null;
    title: string;
    excerpt: string | null;
    content: string | null;
    change_note: string | null;
    snapshot: ArticleWithAuthor;
    created_at: string;
}

export interface AdminComment {
    id: string;
    article_id: string;
    article_title: string;
    author_name: string;
    body: string;
    is_hidden: boolean;
    created_at: string;
}

interface Store {
    articles: ArticleWithAuthor[];
    categories: Category[];
    tags: Tag[];
    authors: Profile[];
    media: MediaAsset[];
    subscribers: NewsletterSubscriber[];
    campaigns: NewsletterCampaign[];
    revisions: ArticleRevision[];
    comments: AdminComment[];
    settings: SiteSettings;
    viewEvents: { article_id: string; created_at: string }[];
}

// Persist the store on globalThis so it survives HMR reloads during dev.
const G = globalThis as typeof globalThis & { __ottomanStore?: Store };

function seed(): Store {
    return {
        articles: structuredClone(mockArticles),
        categories: structuredClone(mockCategories),
        tags: [
            { id: "t-istanbul", slug: "istanbul", name: "Istanbul" },
            { id: "t-sueleyman", slug: "sueleyman", name: "Süleyman I." },
            { id: "t-architektur", slug: "architektur", name: "Architektur" },
            { id: "t-kultur", slug: "kultur-erbe", name: "Kulturerbe" },
            { id: "t-seide", slug: "seidenstrasse", name: "Seidenstraße" },
        ],
        authors: structuredClone(mockAuthors),
        media: [],
        subscribers: [
            {
                id: "sub-1",
                email: "demo@ottoman-times.example",
                language: "de",
                confirmed_at: new Date(Date.now() - 86_400_000 * 3).toISOString(),
                unsubscribed_at: null,
                created_at: new Date(Date.now() - 86_400_000 * 3).toISOString(),
            },
        ],
        campaigns: [],
        revisions: [],
        comments: [
            {
                id: "c-1",
                article_id: mockArticles[0]?.id ?? "1",
                article_title: mockArticles[0]?.title ?? "",
                author_name: "Leserin Anna",
                body: "Sehr spannender Artikel, danke für die tiefgehende Analyse!",
                is_hidden: false,
                created_at: new Date(Date.now() - 3_600_000).toISOString(),
            },
        ],
        settings: {
            site_name: "Ottoman Times",
            tagline_de: "Geschichte trifft Gegenwart",
            tagline_tr: "Tarih, bugünle buluşuyor",
            tagline_en: "Where history meets the present",
            breaking_enabled: false,
            breaking_text_de: "",
            breaking_text_tr: "",
            breaking_text_en: "",
            breaking_link: "",
            default_locale: "de",
            maintenance_mode: false,
        },
        viewEvents: [],
    };
}

export function getStore(): Store {
    if (!G.__ottomanStore) G.__ottomanStore = seed();
    return G.__ottomanStore;
}

export function resetStore() {
    G.__ottomanStore = seed();
}

/** Generate a URL-safe slug from arbitrary input. */
export function slugify(input: string): string {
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
