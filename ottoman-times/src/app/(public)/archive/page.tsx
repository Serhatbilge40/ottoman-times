import Link from "next/link";
import { getStore } from "@/lib/cms/store";
import { Archive as ArchiveIcon } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function ArchivePage() {
    const store = getStore();
    const published = store.articles.filter((a) => a.status === "published" && a.published_at);

    // Group by YYYY-MM
    const groups = new Map<string, typeof published>();
    for (const a of published) {
        const d = new Date(a.published_at!);
        const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
        if (!groups.has(key)) groups.set(key, []);
        groups.get(key)!.push(a);
    }
    const sortedKeys = [...groups.keys()].sort().reverse();

    const monthNames = [
        "Januar", "Februar", "März", "April", "Mai", "Juni",
        "Juli", "August", "September", "Oktober", "November", "Dezember",
    ];

    return (
        <div className="container mx-auto px-4 py-8 max-w-4xl">
            <header className="mb-8 flex items-center gap-3">
                <ArchiveIcon className="text-ottoman-turquoise" />
                <h1 className="font-serif text-4xl font-bold text-ottoman-red">Archiv</h1>
            </header>

            {sortedKeys.length === 0 && (
                <p className="text-muted-foreground">Noch keine veröffentlichten Artikel.</p>
            )}

            <div className="space-y-8">
                {sortedKeys.map((key) => {
                    const [year, month] = key.split("-");
                    const items = groups.get(key)!;
                    return (
                        <section key={key}>
                            <h2 className="font-serif text-2xl font-bold mb-3 pb-2 border-b border-border">
                                {monthNames[parseInt(month, 10) - 1]} {year}
                                <span className="ml-3 text-sm font-normal text-muted-foreground">{items.length}</span>
                            </h2>
                            <ul className="space-y-2">
                                {items.map((a) => (
                                    <li key={a.id} className="flex items-baseline gap-3">
                                        <time className="text-xs text-muted-foreground tabular-nums">
                                            {new Date(a.published_at!).toLocaleDateString("de-DE", {
                                                day: "2-digit",
                                                month: "2-digit",
                                            })}
                                        </time>
                                        <Link href={`/article/${a.slug}`} className="hover:text-ottoman-red">
                                            {a.title}
                                        </Link>
                                        {a.category && (
                                            <span
                                                className="ml-auto text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full text-white"
                                                style={{ backgroundColor: a.category.color }}
                                            >
                                                {a.category.name}
                                            </span>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        </section>
                    );
                })}
            </div>
        </div>
    );
}
