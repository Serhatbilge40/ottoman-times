import { redirect } from "next/navigation";
import Link from "next/link";
import { getSessionUser } from "@/lib/auth/session";
import { getStore } from "@/lib/cms/store";
import { TrendingUp, Eye, FileText, Users } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AnalyticsPage() {
    const user = await getSessionUser();
    if (!user) redirect("/admin/login?redirect=/admin/analytics");

    const store = getStore();
    const totalViews = store.articles.reduce((s, a) => s + (a.views_count ?? 0), 0);
    const topArticles = [...store.articles]
        .filter((a) => a.status === "published")
        .sort((a, b) => (b.views_count ?? 0) - (a.views_count ?? 0))
        .slice(0, 10);

    const now = Date.now();
    const last7d = store.viewEvents.filter((e) => now - Date.parse(e.created_at) < 7 * 86_400_000).length;
    const last30d = store.viewEvents.filter((e) => now - Date.parse(e.created_at) < 30 * 86_400_000).length;

    return (
        <div className="p-6 lg:p-8 max-w-6xl mx-auto">
            <h1 className="font-serif text-3xl font-bold text-ottoman-red mb-6">Analytics</h1>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <StatCard icon={<Eye className="text-ottoman-turquoise" />} label="Gesamtaufrufe" value={totalViews} />
                <StatCard icon={<TrendingUp className="text-ottoman-green" />} label="7 Tage" value={last7d} />
                <StatCard icon={<TrendingUp className="text-ottoman-gold" />} label="30 Tage" value={last30d} />
                <StatCard
                    icon={<FileText className="text-ottoman-red" />}
                    label="Veröffentlicht"
                    value={store.articles.filter((a) => a.status === "published").length}
                />
                <StatCard
                    icon={<Users className="text-ottoman-turquoise" />}
                    label="Abonnent:innen"
                    value={store.subscribers.filter((s) => s.confirmed_at && !s.unsubscribed_at).length}
                />
                <StatCard
                    icon={<FileText className="text-ottoman-gold" />}
                    label="Entwürfe"
                    value={store.articles.filter((a) => a.status === "draft").length}
                />
            </div>

            <section className="rounded-lg border border-border bg-white overflow-hidden">
                <header className="border-b border-border bg-muted px-4 py-3 flex items-center justify-between">
                    <h2 className="font-semibold">Top 10 Artikel</h2>
                </header>
                <table className="w-full text-sm">
                    <thead className="text-left text-muted-foreground">
                        <tr>
                            <th className="px-4 py-2 font-medium">#</th>
                            <th className="px-4 py-2 font-medium">Titel</th>
                            <th className="px-4 py-2 font-medium">Kategorie</th>
                            <th className="px-4 py-2 font-medium text-right">Aufrufe</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                        {topArticles.map((a, i) => (
                            <tr key={a.id}>
                                <td className="px-4 py-2 text-muted-foreground">{i + 1}</td>
                                <td className="px-4 py-2">
                                    <Link href={`/admin/articles/${a.id}/edit`} className="hover:text-ottoman-red">
                                        {a.title}
                                    </Link>
                                </td>
                                <td className="px-4 py-2 text-xs">{a.category?.name ?? "—"}</td>
                                <td className="px-4 py-2 text-right font-semibold">{(a.views_count ?? 0).toLocaleString("de-DE")}</td>
                            </tr>
                        ))}
                        {topArticles.length === 0 && (
                            <tr>
                                <td colSpan={4} className="px-4 py-8 text-center text-muted-foreground">
                                    Noch keine Daten.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </section>
        </div>
    );
}

function StatCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: number }) {
    return (
        <div className="rounded-lg border border-border bg-white p-4">
            <div className="flex items-center gap-2 mb-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted">{icon}</div>
                <p className="text-xs text-muted-foreground">{label}</p>
            </div>
            <p className="text-2xl font-bold">{value.toLocaleString("de-DE")}</p>
        </div>
    );
}
