import Link from "next/link";
import { publicLoginAction } from "../auth-actions";
import { LogIn } from "lucide-react";

export const metadata = {
    title: "Einloggen · Ottoman Times",
};

export default function LoginPage({
    searchParams,
}: {
    searchParams?: { error?: string; redirect?: string };
}) {
    return (
        <div className="max-w-md mx-auto my-12 px-4">
            <div className="rounded-xl border border-border bg-white p-8 shadow-sm">
                <div className="mb-6 text-center">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-ottoman-turquoise/15 text-ottoman-turquoise mb-2">
                        <LogIn />
                    </div>
                    <h1 className="font-serif text-2xl font-bold">Anmelden</h1>
                </div>

                {searchParams?.error && (
                    <div className="mb-4 rounded border border-red-300 bg-red-50 p-3 text-sm text-red-700">
                        {searchParams.error}
                    </div>
                )}

                <form action={publicLoginAction} className="space-y-3">
                    <input type="hidden" name="redirect" value={searchParams?.redirect ?? "/account"} />
                    <label className="block">
                        <span className="text-sm font-medium">E-Mail</span>
                        <input type="email" name="email" required className="mt-1 w-full rounded border border-border px-3 py-2" />
                    </label>
                    <label className="block">
                        <span className="text-sm font-medium">Passwort</span>
                        <input type="password" name="password" required className="mt-1 w-full rounded border border-border px-3 py-2" />
                    </label>
                    <button type="submit" className="w-full rounded bg-ottoman-red px-4 py-2 font-semibold text-white hover:bg-ottoman-red-dark">
                        Einloggen
                    </button>
                </form>

                <p className="mt-4 text-center text-sm text-muted-foreground">
                    Noch kein Konto?{" "}
                    <Link href="/signup" className="text-ottoman-red hover:underline">
                        Registrieren
                    </Link>
                </p>
                <p className="mt-2 text-center text-xs text-muted-foreground">
                    Im Demo-Modus reichen beliebige Zugangsdaten.
                </p>
            </div>
        </div>
    );
}
