import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth/session";
import { getStore } from "@/lib/cms/store";
import { deleteCommentAction, toggleCommentVisibilityAction } from "../actions";
import { ConfirmButton } from "@/components/admin/ConfirmButton";
import { Eye, EyeOff, MessageSquare } from "lucide-react";
import { format } from "date-fns";
import { de } from "date-fns/locale";

export const dynamic = "force-dynamic";

export default async function CommentsPage() {
    const user = await getSessionUser();
    if (!user) redirect("/admin/login?redirect=/admin/comments");

    const store = getStore();
    const comments = [...store.comments].sort((a, b) => b.created_at.localeCompare(a.created_at));

    return (
        <div className="p-6 lg:p-8 max-w-5xl mx-auto">
            <h1 className="font-serif text-3xl font-bold text-ottoman-red mb-6">Kommentare</h1>

            <div className="space-y-3">
                {comments.map((c) => (
                    <article
                        key={c.id}
                        className={`rounded-lg border border-border bg-white p-4 ${c.is_hidden ? "opacity-60" : ""}`}
                    >
                        <header className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-2 text-sm">
                                <MessageSquare size={14} className="text-ottoman-turquoise" />
                                <span className="font-semibold">{c.author_name}</span>
                                <span className="text-muted-foreground">·</span>
                                <span className="text-muted-foreground">zu „{c.article_title}"</span>
                            </div>
                            <time className="text-xs text-muted-foreground">
                                {format(new Date(c.created_at), "dd.MM.yyyy HH:mm", { locale: de })}
                            </time>
                        </header>
                        <p className="text-sm leading-relaxed">{c.body}</p>
                        <div className="mt-3 flex items-center justify-end gap-2">
                            <form action={toggleCommentVisibilityAction.bind(null, c.id)}>
                                <button className="inline-flex items-center gap-1 rounded border border-border px-2 py-1 text-xs hover:bg-muted">
                                    {c.is_hidden ? <Eye size={12} /> : <EyeOff size={12} />}
                                    {c.is_hidden ? "Einblenden" : "Ausblenden"}
                                </button>
                            </form>
                            <ConfirmButton action={deleteCommentAction.bind(null, c.id)} confirmText="Kommentar löschen?" />
                        </div>
                    </article>
                ))}
                {comments.length === 0 && <p className="text-sm text-muted-foreground">Noch keine Kommentare.</p>}
            </div>
        </div>
    );
}
