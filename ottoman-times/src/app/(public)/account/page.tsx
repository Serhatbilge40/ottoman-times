import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth/session";
import { signOutAction } from "@/app/admin/auth-actions";
import { User, LogOut, Shield, BookOpen } from "lucide-react";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function AccountPage() {
    const user = await getSessionUser();
    if (!user) redirect("/login?redirect=/account");

    return (
        <div className="max-w-3xl mx-auto my-8 px-4">
            <div className="flex items-center justify-between mb-6">
                <h1 className="font-serif text-3xl font-bold text-ottoman-red flex items-center gap-2">
                    <User /> Mein Konto
                </h1>
                <form action={signOutAction}>
                    <button className="inline-flex items-center gap-1 rounded border border-border px-3 py-1.5 text-sm hover:bg-muted">
                        <LogOut size={14} /> Abmelden
                    </button>
                </form>
            </div>

            <section className="rounded-lg border border-border bg-white p-6 mb-4">
                <div className="flex items-center gap-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-ottoman-red/10 text-ottoman-red">
                        <User size={28} />
                    </div>
                    <div>
                        <p className="font-semibold text-lg">{user.full_name}</p>
                        <p className="text-sm text-muted-foreground">{user.email}</p>
                        <p className="mt-1 inline-flex items-center gap-1 rounded-full bg-muted px-2 py-0.5 text-xs font-semibold">
                            <Shield size={10} /> {user.role}
                        </p>
                    </div>
                </div>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <Link
                    href="/"
                    className="rounded-lg border border-border bg-white p-5 hover:border-ottoman-gold transition-colors"
                >
                    <BookOpen className="mb-2 text-ottoman-turquoise" />
                    <p className="font-semibold">Neueste Artikel</p>
                    <p className="text-sm text-muted-foreground">Entdecke aktuelle Geschichten.</p>
                </Link>
                {user.role !== "reader" && (
                    <Link
                        href="/admin/dashboard"
                        className="rounded-lg border border-border bg-white p-5 hover:border-ottoman-gold transition-colors"
                    >
                        <Shield className="mb-2 text-ottoman-red" />
                        <p className="font-semibold">Admin-Bereich</p>
                        <p className="text-sm text-muted-foreground">Artikel verwalten und Analysen ansehen.</p>
                    </Link>
                )}
            </section>

            <p className="text-xs text-muted-foreground text-center">
                Weitere Funktionen (Lesezeichen, Kommentar-Historie, Benachrichtigungen) folgen.
            </p>
        </div>
    );
}
