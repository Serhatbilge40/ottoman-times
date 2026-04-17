"use client";

import { Mail, Send } from "lucide-react";
import { FormEvent, useState } from "react";

interface NewsletterFormProps {
    variant?: "dark" | "light";
    compact?: boolean;
}

type Status = "idle" | "submitting" | "success" | "error";

export function NewsletterForm({ variant = "dark", compact = false }: NewsletterFormProps) {
    const [email, setEmail] = useState("");
    const [status, setStatus] = useState<Status>("idle");
    const [message, setMessage] = useState<string | null>(null);

    const dark = variant === "dark";

    const onSubmit = async (e: FormEvent) => {
        e.preventDefault();
        if (!/^\S+@\S+\.\S+$/.test(email)) {
            setStatus("error");
            setMessage("Bitte geben Sie eine gültige E-Mail-Adresse ein.");
            return;
        }
        setStatus("submitting");
        setMessage(null);
        try {
            const res = await fetch("/api/newsletter", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email }),
            });
            if (!res.ok) throw new Error(await res.text());
            setStatus("success");
            setMessage("Danke! Sie sind jetzt abonniert.");
            setEmail("");
        } catch {
            setStatus("error");
            setMessage("Etwas ist schiefgelaufen. Bitte versuchen Sie es erneut.");
        }
    };

    if (status === "success") {
        return (
            <div
                role="status"
                className={`flex items-start gap-3 rounded-md p-4 ${
                    dark ? "bg-white/10 text-white" : "bg-ottoman-gold/10 text-charcoal"
                }`}
            >
                <Mail className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
                <div>
                    <p className="font-semibold">Willkommen bei Ottoman Times!</p>
                    <p className="text-sm opacity-90">{message}</p>
                </div>
            </div>
        );
    }

    return (
        <form onSubmit={onSubmit} className={`space-y-3 ${compact ? "flex flex-col sm:flex-row sm:items-start sm:space-y-0 sm:gap-2" : ""}`} noValidate>
            <div className={compact ? "flex-1" : ""}>
                <label htmlFor="newsletter-email" className="sr-only">E-Mail-Adresse</label>
                <input
                    id="newsletter-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                        setEmail(e.target.value);
                        if (status === "error") {
                            setStatus("idle");
                            setMessage(null);
                        }
                    }}
                    placeholder="Ihre E-Mail-Adresse"
                    disabled={status === "submitting"}
                    aria-invalid={status === "error"}
                    className={`w-full rounded border px-4 py-2 transition-colors focus:outline-none focus:ring-2 focus:ring-ottoman-gold ${
                        dark
                            ? "bg-white/10 border-white/20 text-white placeholder:text-white/60"
                            : "bg-white border-border text-foreground placeholder:text-muted-foreground"
                    }`}
                />
                {message && status === "error" && (
                    <p className={`mt-1 text-xs ${dark ? "text-white/90" : "text-red-600"}`}>{message}</p>
                )}
            </div>
            <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex w-full items-center justify-center gap-2 rounded bg-ottoman-gold px-4 py-2 font-semibold text-ottoman-red-dark transition-colors hover:bg-ottoman-gold-light disabled:opacity-60"
            >
                {status === "submitting" ? (
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-ottoman-red-dark border-t-transparent" />
                ) : (
                    <Send className="h-4 w-4" />
                )}
                Jetzt abonnieren
            </button>
        </form>
    );
}
