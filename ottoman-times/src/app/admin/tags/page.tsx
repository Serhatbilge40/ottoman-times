import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth/session";
import { getStore } from "@/lib/cms/store";
import { createTagAction, deleteTagAction } from "../actions";
import { ConfirmButton } from "@/components/admin/ConfirmButton";
import { Tag as TagIcon } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function TagsPage() {
    const user = await getSessionUser();
    if (!user) redirect("/admin/login?redirect=/admin/tags");

    const store = getStore();

    return (
        <div className="p-6 lg:p-8 max-w-4xl mx-auto">
            <h1 className="font-serif text-3xl font-bold text-ottoman-red mb-6">Tags</h1>

            <form action={createTagAction} className="mb-6 flex gap-2 rounded-lg border border-border bg-white p-4">
                <input name="name" required placeholder="Neuer Tag" className="flex-1 rounded border border-border px-3 py-2 text-sm" />
                <input name="slug" placeholder="slug (optional)" className="w-48 rounded border border-border px-3 py-2 text-sm font-mono" />
                <button className="rounded bg-ottoman-red px-4 py-2 text-sm font-semibold text-white">Hinzufügen</button>
            </form>

            <div className="flex flex-wrap gap-2">
                {store.tags.map((t) => (
                    <div
                        key={t.id}
                        className="inline-flex items-center gap-2 rounded-full bg-white border border-border px-3 py-1.5 text-sm"
                    >
                        <TagIcon size={14} className="text-ottoman-turquoise" />
                        <span>{t.name}</span>
                        <span className="text-xs text-muted-foreground font-mono">#{t.slug}</span>
                        <ConfirmButton action={deleteTagAction.bind(null, t.id)} confirmText={`Tag „${t.name}" löschen?`} />
                    </div>
                ))}
                {store.tags.length === 0 && (
                    <p className="text-sm text-muted-foreground">Noch keine Tags vorhanden.</p>
                )}
            </div>
        </div>
    );
}
