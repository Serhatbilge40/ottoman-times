import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth/session";
import { getStore } from "@/lib/cms/store";
import { addMediaUrlAction, deleteMediaAction } from "../actions";
import { ConfirmButton } from "@/components/admin/ConfirmButton";

export const dynamic = "force-dynamic";

export default async function MediaPage() {
    const user = await getSessionUser();
    if (!user) redirect("/admin/login?redirect=/admin/media");

    const store = getStore();

    return (
        <div className="p-6 lg:p-8 max-w-6xl mx-auto">
            <h1 className="font-serif text-3xl font-bold text-ottoman-red mb-2">Medien-Bibliothek</h1>
            <p className="text-sm text-muted-foreground mb-6">
                Direkter Upload nach Supabase Storage kommt als nächstes. Aktuell können Medien per URL registriert werden.
            </p>

            <form action={addMediaUrlAction} className="mb-6 grid grid-cols-1 md:grid-cols-4 gap-3 rounded-lg border border-border bg-white p-4">
                <input name="url" type="url" required placeholder="https://…" className="md:col-span-2 rounded border border-border px-3 py-2 text-sm font-mono" />
                <input name="alt_text" placeholder="Alt-Text" className="rounded border border-border px-3 py-2 text-sm" />
                <select name="mime_type" className="rounded border border-border px-3 py-2 text-sm">
                    <option value="image/jpeg">image/jpeg</option>
                    <option value="image/png">image/png</option>
                    <option value="image/webp">image/webp</option>
                    <option value="image/gif">image/gif</option>
                    <option value="video/mp4">video/mp4</option>
                </select>
                <input name="caption" placeholder="Bildunterschrift" className="md:col-span-3 rounded border border-border px-3 py-2 text-sm" />
                <button className="rounded bg-ottoman-red px-4 py-2 text-sm font-semibold text-white">Hinzufügen</button>
            </form>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {store.media.map((m) => (
                    <figure key={m.id} className="rounded-lg border border-border bg-white overflow-hidden">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={m.public_url} alt={m.alt_text ?? ""} className="w-full h-40 object-cover" />
                        <figcaption className="p-2 text-xs">
                            <p className="truncate font-medium">{m.filename}</p>
                            <p className="truncate text-muted-foreground">{m.alt_text ?? "–"}</p>
                            <div className="mt-2 flex items-center justify-end">
                                <ConfirmButton action={deleteMediaAction.bind(null, m.id)} confirmText="Medium löschen?" />
                            </div>
                        </figcaption>
                    </figure>
                ))}
                {store.media.length === 0 && (
                    <p className="col-span-full text-center text-sm text-muted-foreground py-12">
                        Noch keine Medien vorhanden.
                    </p>
                )}
            </div>
        </div>
    );
}
