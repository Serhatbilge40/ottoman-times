import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth/session";
import { getStore } from "@/lib/cms/store";
import {
    createCategoryAction,
    deleteCategoryAction,
    updateCategoryAction,
} from "../actions";
import { ConfirmButton } from "@/components/admin/ConfirmButton";

export const dynamic = "force-dynamic";

export default async function CategoriesPage() {
    const user = await getSessionUser();
    if (!user) redirect("/admin/login?redirect=/admin/categories");

    const store = getStore();
    const counts = new Map<string, number>();
    store.articles.forEach((a) => {
        if (a.category_id) counts.set(a.category_id, (counts.get(a.category_id) ?? 0) + 1);
    });

    return (
        <div className="p-6 lg:p-8 max-w-6xl mx-auto">
            <h1 className="font-serif text-3xl font-bold text-ottoman-red mb-6">Kategorien</h1>

            <section className="rounded-lg border border-border bg-white p-4 mb-6">
                <h2 className="font-semibold mb-3">Neue Kategorie</h2>
                <form action={createCategoryAction} className="grid grid-cols-1 md:grid-cols-4 gap-3">
                    <input
                        name="name"
                        required
                        placeholder="Name"
                        className="rounded border border-border px-3 py-2 text-sm"
                    />
                    <input
                        name="slug"
                        placeholder="slug (optional)"
                        className="rounded border border-border px-3 py-2 text-sm font-mono"
                    />
                    <input
                        name="color"
                        type="color"
                        defaultValue="#8B0000"
                        className="h-10 w-full rounded border border-border"
                    />
                    <button
                        type="submit"
                        className="rounded bg-ottoman-red px-4 py-2 text-sm font-semibold text-white hover:bg-ottoman-red-dark"
                    >
                        Hinzufügen
                    </button>
                    <textarea
                        name="description"
                        placeholder="Beschreibung (optional)"
                        rows={2}
                        className="md:col-span-4 rounded border border-border px-3 py-2 text-sm"
                    />
                </form>
            </section>

            <div className="rounded-lg border border-border bg-white overflow-hidden">
                <table className="w-full text-sm">
                    <thead className="bg-muted text-left">
                        <tr>
                            <th className="px-4 py-3">Farbe</th>
                            <th className="px-4 py-3">Name</th>
                            <th className="px-4 py-3">Slug</th>
                            <th className="px-4 py-3">Artikel</th>
                            <th className="px-4 py-3 text-right">Aktionen</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                        {store.categories.map((c) => (
                            <tr key={c.id}>
                                <td className="px-4 py-3">
                                    <span className="inline-block h-6 w-6 rounded border" style={{ backgroundColor: c.color }} />
                                </td>
                                <td className="px-4 py-3 font-medium">{c.name}</td>
                                <td className="px-4 py-3 text-xs font-mono">{c.slug}</td>
                                <td className="px-4 py-3">{counts.get(c.id) ?? 0}</td>
                                <td className="px-4 py-3">
                                    <div className="flex items-center justify-end gap-2">
                                        <form
                                            action={updateCategoryAction.bind(null, c.id)}
                                            className="flex items-center gap-1"
                                        >
                                            <input name="name" defaultValue={c.name} className="w-32 rounded border border-border px-2 py-1 text-xs" />
                                            <input name="slug" defaultValue={c.slug} className="w-24 rounded border border-border px-2 py-1 text-xs font-mono" />
                                            <input name="color" type="color" defaultValue={c.color} className="h-6 w-8" />
                                            <button className="rounded bg-ottoman-turquoise px-2 py-1 text-xs font-semibold text-white">
                                                Speichern
                                            </button>
                                        </form>
                                        <ConfirmButton
                                            action={deleteCategoryAction.bind(null, c.id)}
                                            confirmText={`Kategorie „${c.name}" löschen?`}
                                        />
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
