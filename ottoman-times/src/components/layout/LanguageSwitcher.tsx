"use client";

import { Globe } from "lucide-react";
import { useState } from "react";
import { LOCALE_LABELS, locales, type Locale } from "@/lib/i18n/config";
import { useI18n } from "@/lib/i18n/context";

export function LanguageSwitcher({ variant = "header" }: { variant?: "header" | "compact" }) {
    const { locale, setLocale } = useI18n();
    const [open, setOpen] = useState(false);

    return (
        <div className="relative">
            <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-haspopup="listbox"
                aria-expanded={open}
                aria-label="Sprache wählen"
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold uppercase transition-colors ${
                    variant === "header"
                        ? "border-ottoman-gold/40 bg-white hover:border-ottoman-gold"
                        : "border-border hover:border-ottoman-gold"
                }`}
            >
                <Globe className="h-3.5 w-3.5" />
                {locale.toUpperCase()}
            </button>
            {open && (
                <>
                    <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} aria-hidden="true" />
                    <ul
                        role="listbox"
                        className="absolute right-0 z-50 mt-2 w-36 overflow-hidden rounded-lg border border-border bg-white shadow-xl"
                    >
                        {locales.map((l: Locale) => (
                            <li key={l}>
                                <button
                                    type="button"
                                    role="option"
                                    aria-selected={l === locale}
                                    onClick={() => {
                                        setLocale(l);
                                        setOpen(false);
                                    }}
                                    className={`flex w-full items-center justify-between px-3 py-2 text-sm transition-colors hover:bg-ottoman-gold/10 ${
                                        l === locale ? "font-semibold text-ottoman-red" : ""
                                    }`}
                                >
                                    <span>{LOCALE_LABELS[l]}</span>
                                    <span className="text-xs uppercase opacity-60">{l}</span>
                                </button>
                            </li>
                        ))}
                    </ul>
                </>
            )}
        </div>
    );
}
