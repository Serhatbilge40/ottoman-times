import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth/session";
import { getStore } from "@/lib/cms/store";
import {
    createNewsletterCampaignAction,
    deleteSubscriberAction,
    markCampaignSentAction,
} from "../actions";
import { ConfirmButton } from "@/components/admin/ConfirmButton";
import { Mail, Send, Users } from "lucide-react";
import { format } from "date-fns";
import { de } from "date-fns/locale";

export const dynamic = "force-dynamic";

export default async function NewsletterPage() {
    const user = await getSessionUser();
    if (!user) redirect("/admin/login?redirect=/admin/newsletter");

    const store = getStore();
    const confirmed = store.subscribers.filter((s) => s.confirmed_at && !s.unsubscribed_at);

    return (
        <div className="p-6 lg:p-8 max-w-6xl mx-auto">
            <h1 className="font-serif text-3xl font-bold text-ottoman-red mb-6">Newsletter</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <StatCard icon={<Users className="text-ottoman-turquoise" />} label="Abonnent:innen" value={confirmed.length} />
                <StatCard icon={<Mail className="text-ottoman-gold" />} label="Gesamt" value={store.subscribers.length} />
                <StatCard icon={<Send className="text-ottoman-green" />} label="Kampagnen" value={store.campaigns.length} />
            </div>

            <section className="mb-8 rounded-lg border border-border bg-white p-4">
                <h2 className="font-semibold mb-3">Neue Kampagne</h2>
                <form action={createNewsletterCampaignAction} className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <input name="subject" required placeholder="Betreff" className="md:col-span-2 rounded border border-border px-3 py-2 text-sm" />
                    <select name="language" className="rounded border border-border px-3 py-2 text-sm">
                        <option value="de">Deutsch</option>
                        <option value="tr">Türkçe</option>
                        <option value="en">English</option>
                    </select>
                    <textarea name="body_html" required rows={6} placeholder="HTML-Inhalt" className="md:col-span-3 rounded border border-border px-3 py-2 text-sm font-mono" />
                    <input type="datetime-local" name="scheduled_for" className="rounded border border-border px-3 py-2 text-sm" />
                    <button className="md:col-span-2 rounded bg-ottoman-red px-4 py-2 text-sm font-semibold text-white">
                        Kampagne erstellen
                    </button>
                </form>
            </section>

            <section className="mb-8">
                <h2 className="font-semibold mb-3">Kampagnen</h2>
                <div className="space-y-2">
                    {store.campaigns.map((c) => (
                        <article key={c.id} className="flex items-center justify-between rounded-lg border border-border bg-white p-4">
                            <div>
                                <p className="font-medium">{c.subject}</p>
                                <p className="text-xs text-muted-foreground">
                                    {c.language.toUpperCase()} · {c.recipient_count} Empfänger:innen ·
                                    {c.sent_at
                                        ? ` gesendet ${format(new Date(c.sent_at), "dd.MM.yyyy HH:mm", { locale: de })}`
                                        : c.scheduled_for
                                          ? ` geplant ${format(new Date(c.scheduled_for), "dd.MM.yyyy HH:mm", { locale: de })}`
                                          : " Entwurf"}
                                </p>
                            </div>
                            <div className="flex items-center gap-2">
                                <StatusPill status={c.status} />
                                {c.status !== "sent" && (
                                    <form action={markCampaignSentAction.bind(null, c.id)}>
                                        <button className="rounded bg-ottoman-green px-3 py-1 text-xs font-semibold text-white">
                                            Als gesendet markieren
                                        </button>
                                    </form>
                                )}
                            </div>
                        </article>
                    ))}
                    {store.campaigns.length === 0 && <p className="text-sm text-muted-foreground">Keine Kampagnen.</p>}
                </div>
            </section>

            <section>
                <h2 className="font-semibold mb-3">Abonnent:innen</h2>
                <div className="rounded-lg border border-border bg-white overflow-hidden">
                    <table className="w-full text-sm">
                        <thead className="bg-muted text-left">
                            <tr>
                                <th className="px-4 py-3">E-Mail</th>
                                <th className="px-4 py-3">Sprache</th>
                                <th className="px-4 py-3">Status</th>
                                <th className="px-4 py-3">Seit</th>
                                <th className="px-4 py-3 text-right"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {store.subscribers.map((s) => (
                                <tr key={s.id}>
                                    <td className="px-4 py-3 font-mono text-xs">{s.email}</td>
                                    <td className="px-4 py-3 uppercase text-xs">{s.language}</td>
                                    <td className="px-4 py-3 text-xs">
                                        {s.unsubscribed_at
                                            ? "Abgemeldet"
                                            : s.confirmed_at
                                              ? "Bestätigt"
                                              : "Unbestätigt"}
                                    </td>
                                    <td className="px-4 py-3 text-xs text-muted-foreground">
                                        {format(new Date(s.created_at), "dd.MM.yyyy", { locale: de })}
                                    </td>
                                    <td className="px-4 py-3 text-right">
                                        <ConfirmButton action={deleteSubscriberAction.bind(null, s.id)} confirmText="Entfernen?" />
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>
        </div>
    );
}

function StatCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: number }) {
    return (
        <div className="rounded-lg border border-border bg-white p-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">{icon}</div>
            <div>
                <p className="text-xs text-muted-foreground">{label}</p>
                <p className="text-xl font-bold">{value}</p>
            </div>
        </div>
    );
}

function StatusPill({ status }: { status: string }) {
    const map: Record<string, string> = {
        pending: "bg-ottoman-gold/20 text-[#8a6a12]",
        sending: "bg-ottoman-turquoise/15 text-ottoman-turquoise",
        sent: "bg-ottoman-green/15 text-ottoman-green",
        failed: "bg-red-100 text-red-700",
    };
    return (
        <span className={`inline-block rounded-full px-2 py-0.5 text-xs font-semibold ${map[status] ?? "bg-muted"}`}>
            {status}
        </span>
    );
}
