import Link from "next/link";
import { publicSignupAction } from "../auth-actions";
import { UserPlus } from "lucide-react";

export const metadata = {
    title: "Registrieren · Ottoman Times",
};

export default function SignupPage({
    searchParams,
}: {
    searchParams?: { error?: string };
}) {
    return (
        <div className="max-w-md mx-auto my-12 px-4">
            <div className="rounded-xl border border-border bg-white p-8 shadow-sm">
                <div className="mb-6 text-center">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-ottoman-red/10 text-ottoman-red mb-2">
                        <UserPlus />
                    </div>
                    <h1 className="font-serif text-2xl font-bold">Leser:in werden</h1>
                    <p className="text-sm text-muted-foreground mt-1">
                        Kostenlos registrieren und Lesezeichen setzen, kommentieren und den Newsletter abonnieren.
                    </p>
                </div>

                {searchParams?.error && (
                    <div className="mb-4 rounded border border-red-300 bg-red-50 p-3 text-sm text-red-700">
                        {searchParams.error}
                    </div>
                )}

                <form action={publicSignupAction} className="space-y-3">
                    <label className="block">
                        <span className="text-sm font-medium">Vollständiger Name</span>
                        <input name="full_name" required className="mt-1 w-full rounded border border-border px-3 py-2" />
                    </label>
                    <label className="block">
                        <span className="text-sm font-medium">E-Mail</span>
                        <input type="email" name="email" required className="mt-1 w-full rounded border border-border px-3 py-2" />
                    </label>
                    <label className="block">
                        <span className="text-sm font-medium">Passwort (min. 8 Zeichen)</span>
                        <input type="password" name="password" required minLength={8} className="mt-1 w-full rounded border border-border px-3 py-2" />
                    </label>
                    <button type="submit" className="w-full rounded bg-ottoman-red px-4 py-2 font-semibold text-white hover:bg-ottoman-red-dark">
                        Account erstellen
                    </button>
                </form>

                <p className="mt-4 text-center text-sm text-muted-foreground">
                    Schon registriert?{" "}
                    <Link href="/login" className="text-ottoman-red hover:underline">
                        Einloggen
                    </Link>
                </p>
            </div>
        </div>
    );
}
