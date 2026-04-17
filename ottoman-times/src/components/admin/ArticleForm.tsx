"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Save, ArrowLeft, Calendar, Search as SearchIcon, Languages } from "lucide-react";
import type { ArticleWithAuthor, Category, Profile } from "@/types/database";
import { ArticleEditor } from "@/components/admin/ArticleEditor";
import { SlugInput } from "@/components/admin/SlugInput";
import { createArticleAction, updateArticleAction } from "@/app/admin/articles/actions";

interface Props {
    mode: "create" | "edit";
    article?: ArticleWithAuthor & Record<string, unknown>;
    categories: Category[];
    authors: Profile[];
}

type Tab = "content" | "i18n" | "seo" | "settings";

export function ArticleForm({ mode, article, categories, authors }: Props) {
    const router = useRouter();
    const [tab, setTab] = useState<Tab>("content");
    const [error, setError] = useState<string | null>(null);
    const [isPending, startTransition] = useTransition();

    const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError(null);
        const fd = new FormData(e.currentTarget);
        startTransition(async () => {
            if (mode === "create") {
                const res = await createArticleAction(fd);
                if (!res.ok) return setError(res.error);
                router.push(`/admin/articles/${res.data!.id}/edit?created=1`);
            } else if (article) {
                const res = await updateArticleAction(article.id, fd, String(fd.get("change_note") ?? ""));
                if (!res.ok) return setError(res.error);
                router.refresh();
            }
        });
    };

    const a = article;

    return (
        <form onSubmit={onSubmit} className="p-6 lg:p-8 max-w-6xl mx-auto">
            <div className="mb-6 flex items-center justify-between">
                <div>
                    <Link
                        href="/admin/articles"
                        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-ottoman-red"
                    >
                        <ArrowLeft size={14} /> Zurück zur Liste
                    </Link>
                    <h1 className="font-serif text-3xl font-bold text-ottoman-red mt-1">
                        {mode === "create" ? "Neuer Artikel" : "Artikel bearbeiten"}
                    </h1>
                </div>
                <div className="flex items-center gap-2">
                    <button
                        type="submit"
                        disabled={isPending}
                        className="inline-flex items-center gap-2 rounded-lg bg-ottoman-red px-4 py-2 text-sm font-semibold text-white hover:bg-ottoman-red-dark disabled:opacity-50"
                    >
                        <Save size={16} />
                        {isPending ? "Speichern…" : "Speichern"}
                    </button>
                </div>
            </div>

            {error && (
                <div className="mb-4 rounded border border-red-300 bg-red-50 p-3 text-sm text-red-700">{error}</div>
            )}

            {/* Tabs */}
            <div className="mb-6 flex flex-wrap gap-2 border-b border-border">
                <TabBtn active={tab === "content"} onClick={() => setTab("content")}>
                    Inhalt
                </TabBtn>
                <TabBtn active={tab === "i18n"} onClick={() => setTab("i18n")} icon={<Languages size={14} />}>
                    Übersetzungen
                </TabBtn>
                <TabBtn active={tab === "seo"} onClick={() => setTab("seo")} icon={<SearchIcon size={14} />}>
                    SEO
                </TabBtn>
                <TabBtn active={tab === "settings"} onClick={() => setTab("settings")}>
                    Einstellungen
                </TabBtn>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6">
                <div className="space-y-4">
                    {tab === "content" && (
                        <>
                            <SlugInput defaultTitle={a?.title ?? ""} defaultSlug={a?.slug ?? ""} />
                            <div>
                                <label className="mb-1 block text-sm font-medium">Teaser / Excerpt</label>
                                <textarea
                                    name="excerpt"
                                    defaultValue={a?.excerpt ?? ""}
                                    rows={2}
                                    maxLength={280}
                                    className="w-full rounded border border-border bg-white px-3 py-2 text-sm focus:border-ottoman-gold focus:outline-none"
                                    placeholder="Kurze Zusammenfassung für Vorschauen (max. 280 Zeichen)"
                                />
                            </div>
                            <div>
                                <label className="mb-1 block text-sm font-medium">Inhalt *</label>
                                <ArticleEditor name="content" defaultValue={(a?.content as string) ?? ""} placeholder="Artikel schreiben…" />
                            </div>
                        </>
                    )}

                    {tab === "i18n" && (
                        <div className="space-y-6">
                            <LangBlock lang="tr" label="Türkisch" a={a} />
                            <LangBlock lang="en" label="Englisch" a={a} />
                            <p className="text-xs text-muted-foreground">
                                Leer gelassene Felder fallen auf die deutsche Version zurück.
                            </p>
                        </div>
                    )}

                    {tab === "seo" && (
                        <div className="space-y-4">
                            <div>
                                <label className="mb-1 block text-sm font-medium">Meta-Titel</label>
                                <input
                                    type="text"
                                    name="meta_title"
                                    maxLength={70}
                                    defaultValue={(a?.meta_title as string) ?? ""}
                                    className="w-full rounded border border-border px-3 py-2 text-sm"
                                    placeholder="Max. 60–70 Zeichen für optimale Suchmaschinen-Darstellung"
                                />
                            </div>
                            <div>
                                <label className="mb-1 block text-sm font-medium">Meta-Beschreibung</label>
                                <textarea
                                    name="meta_description"
                                    rows={3}
                                    maxLength={170}
                                    defaultValue={(a?.meta_description as string) ?? ""}
                                    className="w-full rounded border border-border px-3 py-2 text-sm"
                                    placeholder="150–160 Zeichen"
                                />
                            </div>
                            <div>
                                <label className="mb-1 block text-sm font-medium">Canonical URL</label>
                                <input
                                    type="url"
                                    name="canonical_url"
                                    defaultValue={(a?.canonical_url as string) ?? ""}
                                    className="w-full rounded border border-border px-3 py-2 text-sm font-mono"
                                    placeholder="https://ottoman-times.example/article/…"
                                />
                            </div>
                            <SeoPreview
                                title={(a?.meta_title as string) || a?.title || "Artikel-Titel"}
                                description={(a?.meta_description as string) || a?.excerpt || "Beschreibung…"}
                                slug={a?.slug ?? "slug"}
                            />
                        </div>
                    )}

                    {tab === "settings" && (
                        <div className="space-y-4">
                            <div>
                                <label className="mb-1 block text-sm font-medium">Änderungs-Notiz (für Revisionen)</label>
                                <input
                                    type="text"
                                    name="change_note"
                                    placeholder="z. B. Typo korrigiert"
                                    className="w-full rounded border border-border px-3 py-2 text-sm"
                                />
                            </div>
                        </div>
                    )}
                </div>

                {/* Sidebar */}
                <aside className="space-y-4">
                    <section className="rounded-lg border border-border bg-white p-4 space-y-3">
                        <h3 className="text-sm font-semibold">Veröffentlichung</h3>
                        <div>
                            <label className="mb-1 block text-xs text-muted-foreground">Status</label>
                            <select
                                name="status"
                                defaultValue={a?.status ?? "draft"}
                                className="w-full rounded border border-border bg-white px-2 py-1.5 text-sm"
                            >
                                <option value="draft">Entwurf</option>
                                <option value="published">Veröffentlicht</option>
                                <option value="archived">Archiviert</option>
                            </select>
                        </div>
                        <div>
                            <label className="mb-1 flex items-center gap-1 text-xs text-muted-foreground">
                                <Calendar size={12} /> Geplant für
                            </label>
                            <input
                                type="datetime-local"
                                name="scheduled_for"
                                defaultValue={toLocalDT(a?.scheduled_for as string | null | undefined)}
                                className="w-full rounded border border-border bg-white px-2 py-1.5 text-sm"
                            />
                        </div>
                        <label className="flex items-center gap-2 text-sm">
                            <input type="checkbox" name="is_featured" defaultChecked={a?.is_featured === true} />
                            Featured
                        </label>
                        <label className="flex items-center gap-2 text-sm">
                            <input type="checkbox" name="is_breaking" defaultChecked={a?.is_breaking === true} />
                            Breaking News
                        </label>
                        <label className="flex items-center gap-2 text-sm">
                            <input type="checkbox" name="is_premium" defaultChecked={a?.is_premium === true} />
                            Premium
                        </label>
                    </section>

                    <section className="rounded-lg border border-border bg-white p-4 space-y-3">
                        <h3 className="text-sm font-semibold">Kategorie & Autor</h3>
                        <div>
                            <label className="mb-1 block text-xs text-muted-foreground">Kategorie</label>
                            <select
                                name="category_id"
                                defaultValue={a?.category_id ?? ""}
                                className="w-full rounded border border-border bg-white px-2 py-1.5 text-sm"
                            >
                                <option value="">— auswählen —</option>
                                {categories.map((c) => (
                                    <option key={c.id} value={c.id}>
                                        {c.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="mb-1 block text-xs text-muted-foreground">Autor</label>
                            <select
                                name="author_id"
                                defaultValue={a?.author_id ?? ""}
                                className="w-full rounded border border-border bg-white px-2 py-1.5 text-sm"
                            >
                                {authors.map((au) => (
                                    <option key={au.id} value={au.id}>
                                        {au.full_name}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="mb-1 block text-xs text-muted-foreground">Primärsprache</label>
                            <select
                                name="language"
                                defaultValue={(a?.language as string) ?? "de"}
                                className="w-full rounded border border-border bg-white px-2 py-1.5 text-sm"
                            >
                                <option value="de">Deutsch</option>
                                <option value="tr">Türkçe</option>
                                <option value="en">English</option>
                            </select>
                        </div>
                    </section>

                    <section className="rounded-lg border border-border bg-white p-4 space-y-2">
                        <h3 className="text-sm font-semibold">Titelbild</h3>
                        <input
                            type="url"
                            name="featured_image_url"
                            defaultValue={a?.featured_image_url ?? ""}
                            placeholder="https://…"
                            className="w-full rounded border border-border px-2 py-1.5 text-xs font-mono"
                        />
                        {a?.featured_image_url && (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={a.featured_image_url} alt="" className="mt-2 rounded w-full" />
                        )}
                    </section>
                </aside>
            </div>
        </form>
    );
}

function LangBlock({ lang, label, a }: { lang: "tr" | "en"; label: string; a?: Record<string, unknown> }) {
    return (
        <div className="rounded-lg border border-border bg-white p-4 space-y-3">
            <h3 className="font-semibold">{label}</h3>
            <input
                type="text"
                name={`title_${lang}`}
                defaultValue={(a?.[`title_${lang}`] as string) ?? ""}
                placeholder="Titel"
                className="w-full rounded border border-border px-3 py-2 text-sm"
            />
            <textarea
                name={`excerpt_${lang}`}
                defaultValue={(a?.[`excerpt_${lang}`] as string) ?? ""}
                placeholder="Teaser"
                rows={2}
                className="w-full rounded border border-border px-3 py-2 text-sm"
            />
            <textarea
                name={`content_${lang}`}
                defaultValue={(a?.[`content_${lang}`] as string) ?? ""}
                placeholder="Inhalt (HTML oder Markdown erlaubt — wird übernommen)"
                rows={10}
                className="w-full rounded border border-border px-3 py-2 text-sm font-mono"
            />
        </div>
    );
}

function SeoPreview({ title, description, slug }: { title: string; description: string; slug: string }) {
    return (
        <div className="rounded-lg border border-border bg-muted/50 p-4">
            <p className="text-xs uppercase text-muted-foreground mb-2">Google-Vorschau</p>
            <p className="text-[#202124] font-medium line-clamp-1">{title}</p>
            <p className="text-xs text-ottoman-green">ottoman-times.example/article/{slug}</p>
            <p className="text-sm text-[#4d5156] line-clamp-2">{description}</p>
        </div>
    );
}

function TabBtn({
    active,
    onClick,
    icon,
    children,
}: {
    active: boolean;
    onClick: () => void;
    icon?: React.ReactNode;
    children: React.ReactNode;
}) {
    return (
        <button
            type="button"
            onClick={onClick}
            className={`inline-flex items-center gap-1.5 border-b-2 px-4 py-2 text-sm font-semibold transition-colors ${
                active
                    ? "border-ottoman-red text-ottoman-red"
                    : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
        >
            {icon}
            {children}
        </button>
    );
}

function toLocalDT(iso: string | null | undefined): string {
    if (!iso) return "";
    const d = new Date(iso);
    const pad = (n: number) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}
