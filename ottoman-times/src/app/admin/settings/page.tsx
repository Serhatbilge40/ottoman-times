import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth/session";
import { getStore } from "@/lib/cms/store";
import { updateSettingsAction } from "../actions";
import { Globe, AlertTriangle } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function SettingsPage() {
    const user = await getSessionUser();
    if (!user) redirect("/admin/login?redirect=/admin/settings");
    if (user.role !== "admin") redirect("/admin/dashboard");

    const { settings } = getStore();

    return (
        <div className="p-6 lg:p-8 max-w-4xl mx-auto">
            <h1 className="font-serif text-3xl font-bold text-ottoman-red mb-6">Einstellungen</h1>

            <form action={updateSettingsAction} className="space-y-6">
                <section className="rounded-lg border border-border bg-white p-4 space-y-3">
                    <h2 className="font-semibold flex items-center gap-2">
                        <Globe size={16} /> Allgemein
                    </h2>
                    <label className="block">
                        <span className="text-sm font-medium">Seitenname</span>
                        <input name="site_name" defaultValue={settings.site_name} className="mt-1 w-full rounded border border-border px-3 py-2 text-sm" />
                    </label>
                    <label className="block">
                        <span className="text-sm font-medium">Standard-Sprache</span>
                        <select name="default_locale" defaultValue={settings.default_locale} className="mt-1 w-full rounded border border-border px-3 py-2 text-sm">
                            <option value="de">Deutsch</option>
                            <option value="tr">Türkçe</option>
                            <option value="en">English</option>
                        </select>
                    </label>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <label>
                            <span className="text-xs font-medium text-muted-foreground">Tagline DE</span>
                            <input name="tagline_de" defaultValue={settings.tagline_de} className="mt-1 w-full rounded border border-border px-3 py-2 text-sm" />
                        </label>
                        <label>
                            <span className="text-xs font-medium text-muted-foreground">Tagline TR</span>
                            <input name="tagline_tr" defaultValue={settings.tagline_tr} className="mt-1 w-full rounded border border-border px-3 py-2 text-sm" />
                        </label>
                        <label>
                            <span className="text-xs font-medium text-muted-foreground">Tagline EN</span>
                            <input name="tagline_en" defaultValue={settings.tagline_en} className="mt-1 w-full rounded border border-border px-3 py-2 text-sm" />
                        </label>
                    </div>
                </section>

                <section className="rounded-lg border border-border bg-white p-4 space-y-3">
                    <h2 className="font-semibold flex items-center gap-2 text-ottoman-red">
                        <AlertTriangle size={16} /> Breaking News Banner
                    </h2>
                    <label className="flex items-center gap-2 text-sm">
                        <input type="checkbox" name="breaking_enabled" defaultChecked={settings.breaking_enabled} />
                        Banner aktivieren
                    </label>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <input name="breaking_text_de" defaultValue={settings.breaking_text_de} placeholder="DE" className="rounded border border-border px-3 py-2 text-sm" />
                        <input name="breaking_text_tr" defaultValue={settings.breaking_text_tr} placeholder="TR" className="rounded border border-border px-3 py-2 text-sm" />
                        <input name="breaking_text_en" defaultValue={settings.breaking_text_en} placeholder="EN" className="rounded border border-border px-3 py-2 text-sm" />
                    </div>
                    <input name="breaking_link" defaultValue={settings.breaking_link} placeholder="Link (optional)" className="w-full rounded border border-border px-3 py-2 text-sm font-mono" />
                </section>

                <section className="rounded-lg border border-border bg-white p-4">
                    <label className="flex items-center gap-2 text-sm">
                        <input type="checkbox" name="maintenance_mode" defaultChecked={settings.maintenance_mode} />
                        Wartungsmodus (Seite für Besucher:innen ausblenden)
                    </label>
                </section>

                <button className="rounded bg-ottoman-red px-6 py-2 text-sm font-semibold text-white hover:bg-ottoman-red-dark">
                    Speichern
                </button>
            </form>
        </div>
    );
}
