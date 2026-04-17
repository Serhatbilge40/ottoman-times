"use server";

import { revalidatePath } from "next/cache";
import { getStore, slugify } from "@/lib/cms/store";
import { getSessionUser } from "@/lib/auth/session";

function str(v: FormDataEntryValue | null): string {
    return typeof v === "string" ? v.trim() : "";
}

function nullable(v: FormDataEntryValue | null): string | null {
    const s = str(v);
    return s.length > 0 ? s : null;
}

function bool(v: FormDataEntryValue | null): boolean {
    return v === "on" || v === "true" || v === "1";
}

async function guard() {
    const user = await getSessionUser();
    if (!user) throw new Error("UNAUTHENTICATED");
    if (user.role === "reader") throw new Error("FORBIDDEN");
    return user;
}

async function guardAdmin() {
    const user = await guard();
    if (user.role !== "admin") throw new Error("FORBIDDEN");
    return user;
}

/* ---------- Categories ---------- */

export async function createCategoryAction(formData: FormData) {
    await guard();
    const store = getStore();
    const name = str(formData.get("name"));
    if (!name) return;
    const slug = slugify(str(formData.get("slug")) || name);
    if (store.categories.some((c) => c.slug === slug)) return;
    store.categories.push({
        id: globalThis.crypto?.randomUUID?.() ?? `c-${Date.now().toString(36)}`,
        name,
        slug,
        description: nullable(formData.get("description")),
        color: str(formData.get("color")) || "#8B0000",
    });
    revalidatePath("/admin/categories");
}

export async function updateCategoryAction(id: string, formData: FormData) {
    await guard();
    const store = getStore();
    const cat = store.categories.find((c) => c.id === id);
    if (!cat) return;
    cat.name = str(formData.get("name")) || cat.name;
    cat.slug = slugify(str(formData.get("slug")) || cat.slug);
    cat.description = nullable(formData.get("description"));
    cat.color = str(formData.get("color")) || cat.color;
    revalidatePath("/admin/categories");
}

export async function deleteCategoryAction(id: string) {
    await guard();
    const store = getStore();
    store.categories = store.categories.filter((c) => c.id !== id);
    store.articles.forEach((a) => {
        if (a.category_id === id) {
            a.category_id = null;
            a.category = null;
        }
    });
    revalidatePath("/admin/categories");
}

/* ---------- Tags ---------- */

export async function createTagAction(formData: FormData) {
    await guard();
    const store = getStore();
    const name = str(formData.get("name"));
    if (!name) return;
    const slug = slugify(str(formData.get("slug")) || name);
    if (store.tags.some((t) => t.slug === slug)) return;
    store.tags.push({
        id: globalThis.crypto?.randomUUID?.() ?? `t-${Date.now().toString(36)}`,
        name,
        slug,
    });
    revalidatePath("/admin/tags");
}

export async function deleteTagAction(id: string) {
    await guard();
    const store = getStore();
    store.tags = store.tags.filter((t) => t.id !== id);
    revalidatePath("/admin/tags");
}

/* ---------- Users / Roles ---------- */

export async function updateUserRoleAction(id: string, role: string) {
    await guardAdmin();
    const store = getStore();
    const profile = store.authors.find((a) => a.id === id);
    if (!profile) return;
    if (role === "reporter" || role === "editor" || role === "admin") {
        profile.role = role;
    }
    revalidatePath("/admin/users");
}

/* ---------- Comments moderation ---------- */

export async function toggleCommentVisibilityAction(id: string) {
    await guard();
    const store = getStore();
    const c = store.comments.find((x) => x.id === id);
    if (!c) return;
    c.is_hidden = !c.is_hidden;
    revalidatePath("/admin/comments");
}

export async function deleteCommentAction(id: string) {
    await guard();
    const store = getStore();
    store.comments = store.comments.filter((c) => c.id !== id);
    revalidatePath("/admin/comments");
}

/* ---------- Newsletter ---------- */

export async function createNewsletterCampaignAction(formData: FormData) {
    await guard();
    const store = getStore();
    const subject = str(formData.get("subject"));
    const body = str(formData.get("body_html"));
    if (!subject || !body) return;
    store.campaigns.unshift({
        id: globalThis.crypto?.randomUUID?.() ?? `n-${Date.now().toString(36)}`,
        subject,
        body_html: body,
        language: str(formData.get("language")) || "de",
        status: "pending",
        recipient_count: store.subscribers.filter((s) => s.confirmed_at && !s.unsubscribed_at).length,
        scheduled_for: nullable(formData.get("scheduled_for")),
        sent_at: null,
        created_at: new Date().toISOString(),
    });
    revalidatePath("/admin/newsletter");
}

export async function markCampaignSentAction(id: string) {
    await guard();
    const store = getStore();
    const camp = store.campaigns.find((c) => c.id === id);
    if (!camp) return;
    camp.status = "sent";
    camp.sent_at = new Date().toISOString();
    revalidatePath("/admin/newsletter");
}

export async function deleteSubscriberAction(id: string) {
    await guard();
    const store = getStore();
    store.subscribers = store.subscribers.filter((s) => s.id !== id);
    revalidatePath("/admin/newsletter");
}

/* ---------- Site settings ---------- */

export async function updateSettingsAction(formData: FormData) {
    await guardAdmin();
    const store = getStore();
    store.settings = {
        ...store.settings,
        site_name: str(formData.get("site_name")) || store.settings.site_name,
        tagline_de: str(formData.get("tagline_de")),
        tagline_tr: str(formData.get("tagline_tr")),
        tagline_en: str(formData.get("tagline_en")),
        breaking_enabled: bool(formData.get("breaking_enabled")),
        breaking_text_de: str(formData.get("breaking_text_de")),
        breaking_text_tr: str(formData.get("breaking_text_tr")),
        breaking_text_en: str(formData.get("breaking_text_en")),
        breaking_link: str(formData.get("breaking_link")),
        default_locale: (str(formData.get("default_locale")) as "de" | "tr" | "en") || "de",
        maintenance_mode: bool(formData.get("maintenance_mode")),
    };
    revalidatePath("/admin/settings");
    revalidatePath("/");
}

/* ---------- Media ---------- */

export async function addMediaUrlAction(formData: FormData) {
    const user = await guard();
    const store = getStore();
    const url = str(formData.get("url"));
    if (!url) return;
    store.media.unshift({
        id: globalThis.crypto?.randomUUID?.() ?? `m-${Date.now().toString(36)}`,
        uploader_id: user.id,
        storage_path: url,
        public_url: url,
        filename: url.split("/").pop() ?? "datei",
        mime_type: str(formData.get("mime_type")) || "image/jpeg",
        size_bytes: 0,
        alt_text: nullable(formData.get("alt_text")),
        caption: nullable(formData.get("caption")),
        created_at: new Date().toISOString(),
    });
    revalidatePath("/admin/media");
}

export async function deleteMediaAction(id: string) {
    await guard();
    const store = getStore();
    store.media = store.media.filter((m) => m.id !== id);
    revalidatePath("/admin/media");
}

/* ---------- Revisions ---------- */

export async function rollbackRevisionAction(revisionId: string) {
    const user = await guard();
    const store = getStore();
    const rev = store.revisions.find((r) => r.id === revisionId);
    if (!rev) return;
    const idx = store.articles.findIndex((a) => a.id === rev.article_id);
    if (idx < 0) return;
    const snap = structuredClone(rev.snapshot);
    snap.updated_at = new Date().toISOString();
    store.articles[idx] = snap;
    store.revisions.unshift({
        id: globalThis.crypto?.randomUUID?.() ?? `r-${Date.now().toString(36)}`,
        article_id: rev.article_id,
        editor_id: user.id,
        editor_name: user.full_name,
        title: snap.title,
        excerpt: snap.excerpt,
        content: snap.content,
        change_note: `Rollback zu Revision vom ${new Date(rev.created_at).toLocaleString("de-DE")}`,
        snapshot: structuredClone(snap),
        created_at: new Date().toISOString(),
    });
    revalidatePath("/admin/revisions");
    revalidatePath(`/admin/articles/${rev.article_id}/edit`);
}
