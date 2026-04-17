import Link from "next/link";
import { Plus, FileText, Eye, TrendingUp, Star, Zap } from "lucide-react";
import { getStore } from "@/lib/cms/store";
import { getSessionUser } from "@/lib/auth/session";
import { redirect } from "next/navigation";
import { ArticleListActions } from "./ArticleListActions";
import { format } from "date-fns";
import { de } from "date-fns/locale";

export const dynamic = "force-dynamic";

interface SearchParams {
    status?: string;
    q?: string;
    category?: string;
    created?: string;
    error?: string;
}

export default async function AdminArticlesPage({
    searchParams,
}: {
    searchParams: Promise<SearchParams>;
}) {
    const user = await getSessionUser();
    if (!user) redirect("/admin/login?redirect=/admin/articles");

    const sp = await searchParams;
    const store = getStore();

    let articles = [...store.articles];
    if (sp.status && sp.status !== "all") {
        articles = articles.filter((a) => a.status === sp.status);
    }
    if (sp.category) {
        articles = articles.filter((a) => a.category?.slug === sp.category);
    }
    if (sp.q) {
        const q = sp.q.toLowerCase();
        articles = articles.filter(
            (a) => a.title.toLowerCase().includes(q) || (a.excerpt ?? "").toLowerCase().includes(q)
        );
    }
    articles.sort((a, b) => (b.updated_at ?? "").localeCompare(a.updated_at ?? ""));

    const counts = {
        all: store.articles.length,
        published: store.articles.filter((a) => a.status === "published").length,
        draft: store.articles.filter((a) => a.status === "draft").length,
        archived: store.articles.filter((a) => a.status === "archived").length,
    };

    return (
        <div className="p-6 lg:p-8 max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h1 className="font-serif text-3xl font-bold text-ottoman-red">Artikel</h1>
                    <p className="text-sm text-muted-foreground mt-1">
                        {counts.all} Artikel · {counts.published} veröffentlicht · {counts.draft} Entwürfe
                    </p>
                </div>
                <Link
                    href="/admin/articles/new"
                    className="inline-flex items-center gap-2 rounded-lg bg-ottoman-red px-4 py-2 text-sm font-semibold text-white hover:bg-ottoman-red-dark transition-colors"
                >
                    <Plus size={16} />
                    Neuer Artikel
                </Link>
            </div>

            {sp.created && (
                <div className="mb-4 rounded border border-ottoman-green/40 bg-ottoman-green/10 p-3 text-sm text-ottoman-green">
                    Artikel wurde erstellt.
                </div>
            )}
            {sp.error && (
                <div className="mb-4 rounded border border-red-300 bg-red-50 p-3 text-sm text-red-700">
                    Fehler: {sp.error}
                </div>
            )}

            <form className="mb-6 flex flex-wrap items-center gap-3 rounded-lg border border-border bg-white p-4">
                <input
                    type="search"
                    name="q"
                    defaultValue={sp.q ?? ""}
                    placeholder="Suchen nach Titel…"
                    className="flex-1 min-w-[200px] rounded border border-border px-3 py-2 text-sm focus:border-ottoman-gold focus:outline-none"
                />
                <select name="status" defaultValue={sp.status ?? "all"} className="rounded border border-border px-3 py-2 text-sm">
                    <option value="all">Alle Status</option>
                    <option value="published">Veröffentlicht</option>
                    <option value="draft">Entwurf</option>
                    <option value="scheduled">Geplant</option>
                    <option value="archived">Archiviert</option>
                </select>
                <select name="category" defaultValue={sp.category ?? ""} className="rounded border border-border px-3 py-2 text-sm">
                    <option value="">Alle Kategorien</option>
                    {store.categories.map((c) => (
                        <option key={c.id} value={c.slug}>
                            {c.name}
                        </option>
                    ))}
                </select>
                <button type="submit" className="rounded bg-ottoman-turquoise px-4 py-2 text-sm font-semibold text-white hover:opacity-90">
                    Filtern
                </button>
            </form>

            <div className="rounded-lg border border-border bg-white overflow-hidden">
                <table className="w-full text-sm">
                    <thead className="bg-muted text-left">
                        <tr>
                            <th className="px-4 py-3 font-semibold">Titel</th>
                            <th className="px-4 py-3 font-semibold hidden md:table-cell">Kategorie</th>
                            <th className="px-4 py-3 font-semibold hidden lg:table-cell">Autor</th>
                            <th className="px-4 py-3 font-semibold">Status</th>
                            <th className="px-4 py-3 font-semibold hidden lg:table-cell">Aktualisiert</th>
                            <th className="px-4 py-3 font-semibold text-right">Aktionen</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                        {articles.length === 0 && (
                            <tr>
                                <td colSpan={6} className="px-4 py-16 text-center text-muted-foreground">
                                    <FileText className="mx-auto mb-3 h-10 w-10 opacity-40" />
                                    Keine Artikel gefunden.
                                </td>
                            </tr>
                        )}
                        {articles.map((a) => (
                            <tr key={a.id} className="hover:bg-muted/40 transition-colors">
                                <td className="px-4 py-3">
                                    <div className="flex items-start gap-2">
                                        {a.is_featured && <Star size={14} className="mt-1 shrink-0 text-ottoman-gold" />}
                                        {a.is_breaking && <Zap size={14} className="mt-1 shrink-0 text-ottoman-red" />}
                                        <div>
                                            <Link href={`/admin/articles/${a.id}/edit`} className="font-medium hover:text-ottoman-red">
                                                {a.title}
                                            </Link>
                                            <p className="text-xs text-muted-foreground truncate max-w-md">/{a.slug}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-4 py-3 hidden md:table-cell">
                                    {a.category ? (
                                        <span
                                            className="inline-block rounded-full px-2 py-0.5 text-xs font-semibold text-white"
                                            style={{ backgroundColor: a.category.color ?? "#8B0000" }}
                                        >
                                            {a.category.name}
                                        </span>
                                    ) : (
                                        <span className="text-xs text-muted-foreground">—</span>
                                    )}
                                </td>
                                <td className="px-4 py-3 hidden lg:table-cell">{a.author?.full_name ?? "—"}</td>
                                <td className="px-4 py-3">
                                    <StatusBadge status={a.status} />
                                </td>
                                <td className="px-4 py-3 hidden lg:table-cell text-xs text-muted-foreground">
                                    {a.updated_at ? format(new Date(a.updated_at), "dd.MM.yyyy HH:mm", { locale: de }) : "—"}
                                </td>
                                <td className="px-4 py-3 text-right">
                                    <ArticleListActions id={a.id} slug={a.slug} status={a.status} />
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Card icon={<Eye className="text-ottoman-turquoise" />} label="Gesamtaufrufe">
                    {store.articles.reduce((s, a) => s + (a.views_count ?? 0), 0).toLocaleString("de-DE")}
                </Card>
                <Card icon={<TrendingUp className="text-ottoman-green" />} label="Veröffentlicht">
                    {counts.published}
                </Card>
                <Card icon={<FileText className="text-ottoman-gold" />} label="Entwürfe">
                    {counts.draft}
                </Card>
            </div>
        </div>
    );
}

function StatusBadge({ status }: { status: string }) {
    const map: Record<string, { label: string; cls: string }> = {
        published: { label: "Veröffentlicht", cls: "bg-ottoman-green/15 text-ottoman-green" },
        draft: { label: "Entwurf", cls: "bg-ottoman-gold/20 text-[#8a6a12]" },
        scheduled: { label: "Geplant", cls: "bg-ottoman-turquoise/15 text-ottoman-turquoise" },
        archived: { label: "Archiviert", cls: "bg-muted text-muted-foreground" },
    };
    const m = map[status] ?? map.draft;
    return <span className={`inline-block rounded-full px-2 py-0.5 text-xs font-semibold ${m.cls}`}>{m.label}</span>;
}

function Card({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
    return (
        <div className="rounded-lg border border-border bg-white p-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">{icon}</div>
            <div>
                <p className="text-xs text-muted-foreground">{label}</p>
                <p className="text-lg font-bold">{children}</p>
            </div>
        </div>
    );
}
