import { redirect } from "next/navigation";
import Link from "next/link";
import { getSessionUser } from "@/lib/auth/session";
import { getStore } from "@/lib/cms/store";
import { rollbackRevisionAction } from "../actions";
import { History, RotateCcw } from "lucide-react";
import { format } from "date-fns";
import { de } from "date-fns/locale";

export const dynamic = "force-dynamic";

export default async function RevisionsPage() {
    const user = await getSessionUser();
    if (!user) redirect("/admin/login?redirect=/admin/revisions");

    const store = getStore();
    const revs = [...store.revisions].sort((a, b) => b.created_at.localeCompare(a.created_at)).slice(0, 100);

    return (
        <div className="p-6 lg:p-8 max-w-5xl mx-auto">
            <h1 className="font-serif text-3xl font-bold text-ottoman-red mb-6 flex items-center gap-2">
                <History /> Revisionshistorie
            </h1>

            <div className="space-y-2">
                {revs.map((r) => (
                    <article key={r.id} className="rounded-lg border border-border bg-white p-4 flex items-center justify-between">
                        <div className="min-w-0">
                            <Link href={`/admin/articles/${r.article_id}/edit`} className="font-medium hover:text-ottoman-red">
                                {r.title}
                            </Link>
                            <p className="text-xs text-muted-foreground">
                                {r.editor_name ?? "—"} ·
                                {r.change_note ? ` „${r.change_note}" ·` : ""}
                                {" "}
                                {format(new Date(r.created_at), "dd.MM.yyyy HH:mm", { locale: de })}
                            </p>
                        </div>
                        <form action={rollbackRevisionAction.bind(null, r.id)}>
                            <button className="inline-flex items-center gap-1 rounded bg-ottoman-turquoise px-3 py-1 text-xs font-semibold text-white">
                                <RotateCcw size={12} /> Wiederherstellen
                            </button>
                        </form>
                    </article>
                ))}
                {revs.length === 0 && <p className="text-sm text-muted-foreground">Noch keine Revisionen.</p>}
            </div>
        </div>
    );
}
