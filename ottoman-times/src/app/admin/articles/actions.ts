"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getStore, slugify, type ArticleRevision } from "@/lib/cms/store";
import { getSessionUser } from "@/lib/auth/session";
import type { ArticleWithAuthor } from "@/types/database";

export type ActionResult<T = undefined> = { ok: true; data?: T } | { ok: false; error: string };

function parseBool(v: FormDataEntryValue | null): boolean {
    return v === "on" || v === "true" || v === "1";
}

function parseString(v: FormDataEntryValue | null): string {
    return typeof v === "string" ? v.trim() : "";
}

function parseNullableString(v: FormDataEntryValue | null): string | null {
    const s = parseString(v);
    return s.length > 0 ? s : null;
}

function ensureUniqueSlug(desired: string, ignoreId?: string): string {
    const store = getStore();
    let slug = desired || `artikel-${Date.now().toString(36)}`;
    let i = 2;
    while (store.articles.some((a) => a.slug === slug && a.id !== ignoreId)) {
        slug = `${desired}-${i++}`;
    }
    return slug;
}

function computeReadingMinutes(content: string): number {
    const words = content.replace(/<[^>]*>/g, "").split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.ceil(words / 200));
}

function formToArticle(
    formData: FormData,
    existing?: ArticleWithAuthor
): ArticleWithAuthor {
    const store = getStore();
    const title = parseString(formData.get("title"));
    const slugInput = parseString(formData.get("slug")) || slugify(title);
    const slug = ensureUniqueSlug(slugInput, existing?.id);
    const categoryId = parseNullableString(formData.get("category_id"));
    const authorId = parseNullableString(formData.get("author_id")) ?? existing?.author_id ?? store.authors[0]?.id ?? null;
    const status = (parseString(formData.get("status")) as "draft" | "published" | "archived") || "draft";
    const content = parseString(formData.get("content"));
    const scheduledRaw = parseNullableString(formData.get("scheduled_for"));

    const article: ArticleWithAuthor = {
        id: existing?.id ?? (globalThis.crypto?.randomUUID?.() ?? `a-${Date.now().toString(36)}`),
        slug,
        title,
        excerpt: parseNullableString(formData.get("excerpt")),
        content,
        featured_image_url: parseNullableString(formData.get("featured_image_url")),
        author_id: authorId,
        category_id: categoryId,
        status,
        is_featured: parseBool(formData.get("is_featured")),
        is_breaking: parseBool(formData.get("is_breaking")),
        views_count: existing?.views_count ?? 0,
        seo_title: parseNullableString(formData.get("meta_title")),
        seo_description: parseNullableString(formData.get("meta_description")),
        scheduled_for: scheduledRaw,
        published_at:
            status === "published"
                ? existing?.published_at ?? new Date().toISOString()
                : existing?.published_at ?? null,
        created_at: existing?.created_at ?? new Date().toISOString(),
        updated_at: new Date().toISOString(),
        author: store.authors.find((a) => a.id === authorId) ?? null,
        category: store.categories.find((c) => c.id === categoryId) ?? null,
        // Multilingual + extended CMS fields
        title_tr: parseNullableString(formData.get("title_tr")),
        title_en: parseNullableString(formData.get("title_en")),
        excerpt_tr: parseNullableString(formData.get("excerpt_tr")),
        excerpt_en: parseNullableString(formData.get("excerpt_en")),
        content_tr: parseNullableString(formData.get("content_tr")),
        content_en: parseNullableString(formData.get("content_en")),
        meta_title: parseNullableString(formData.get("meta_title")),
        meta_description: parseNullableString(formData.get("meta_description")),
        canonical_url: parseNullableString(formData.get("canonical_url")),
        is_premium: parseBool(formData.get("is_premium")),
        language: parseString(formData.get("language")) || "de",
        reading_minutes: computeReadingMinutes(content),
    };

    return article;
}

function snapshot(article: ArticleWithAuthor, editorId: string | null, editorName: string, note: string | null): ArticleRevision {
    return {
        id: globalThis.crypto?.randomUUID?.() ?? `r-${Date.now().toString(36)}`,
        article_id: article.id,
        editor_id: editorId,
        editor_name: editorName,
        title: article.title,
        excerpt: article.excerpt,
        content: article.content,
        change_note: note,
        snapshot: structuredClone(article),
        created_at: new Date().toISOString(),
    };
}

export async function createArticleAction(formData: FormData): Promise<ActionResult<{ id: string; slug: string }>> {
    const user = await getSessionUser();
    if (!user) return { ok: false, error: "Nicht authentifiziert." };
    if (user.role === "reader") return { ok: false, error: "Keine Berechtigung." };

    const title = parseString(formData.get("title"));
    if (!title) return { ok: false, error: "Titel ist erforderlich." };

    const store = getStore();
    const article = formToArticle(formData);
    store.articles.unshift(article);
    store.revisions.unshift(snapshot(article, user.id, user.full_name, "Initiale Version"));

    revalidatePath("/admin/articles");
    revalidatePath("/");
    return { ok: true, data: { id: article.id, slug: article.slug } };
}

export async function updateArticleAction(
    id: string,
    formData: FormData,
    changeNote?: string
): Promise<ActionResult> {
    const user = await getSessionUser();
    if (!user) return { ok: false, error: "Nicht authentifiziert." };
    if (user.role === "reader") return { ok: false, error: "Keine Berechtigung." };

    const store = getStore();
    const idx = store.articles.findIndex((a) => a.id === id);
    if (idx < 0) return { ok: false, error: "Artikel nicht gefunden." };

    const existing = store.articles[idx];
    const updated = formToArticle(formData, existing);
    store.articles[idx] = updated;
    store.revisions.unshift(snapshot(updated, user.id, user.full_name, changeNote ?? null));

    revalidatePath("/admin/articles");
    revalidatePath(`/admin/articles/${id}/edit`);
    revalidatePath(`/article/${updated.slug}`);
    revalidatePath("/");
    return { ok: true };
}

export async function deleteArticleAction(id: string): Promise<ActionResult> {
    const user = await getSessionUser();
    if (!user || user.role === "reader") return { ok: false, error: "Keine Berechtigung." };

    const store = getStore();
    const before = store.articles.length;
    store.articles = store.articles.filter((a) => a.id !== id);
    if (store.articles.length === before) return { ok: false, error: "Artikel nicht gefunden." };

    revalidatePath("/admin/articles");
    return { ok: true };
}

export async function toggleArticleStatusAction(id: string, nextStatus: "draft" | "published" | "archived"): Promise<ActionResult> {
    const user = await getSessionUser();
    if (!user || user.role === "reader") return { ok: false, error: "Keine Berechtigung." };

    const store = getStore();
    const article = store.articles.find((a) => a.id === id);
    if (!article) return { ok: false, error: "Artikel nicht gefunden." };

    article.status = nextStatus;
    if (nextStatus === "published" && !article.published_at) {
        article.published_at = new Date().toISOString();
    }
    article.updated_at = new Date().toISOString();

    revalidatePath("/admin/articles");
    revalidatePath("/");
    return { ok: true };
}

/**
 * Redirect wrapper used by simple form posts (no JS) — redirects to the edit
 * page of the newly created article.
 */
export async function createArticleAndRedirect(formData: FormData): Promise<void> {
    const result = await createArticleAction(formData);
    if (result.ok && result.data) {
        redirect(`/admin/articles/${result.data.id}/edit?created=1`);
    }
    redirect(`/admin/articles?error=${encodeURIComponent(result.ok ? "unknown" : result.error)}`);
}
