"use client";

import { createContext, ReactNode, useCallback, useContext, useEffect, useState } from "react";
import { DEFAULT_LOCALE, LOCALE_COOKIE, Locale, isLocale } from "./config";
import { messages, type MessageKey } from "./messages";

interface I18nCtx {
    locale: Locale;
    setLocale: (l: Locale) => void;
    t: (key: MessageKey, fallback?: string) => string;
}

const Ctx = createContext<I18nCtx | null>(null);

function readCookie(): Locale | null {
    if (typeof document === "undefined") return null;
    const match = document.cookie.match(new RegExp("(?:^|; )" + LOCALE_COOKIE + "=([^;]*)"));
    const value = match ? decodeURIComponent(match[1]) : null;
    return isLocale(value) ? value : null;
}

export function I18nProvider({
    children,
    initialLocale,
}: {
    children: ReactNode;
    initialLocale?: Locale;
}) {
    const [locale, setLocaleState] = useState<Locale>(initialLocale ?? DEFAULT_LOCALE);

    useEffect(() => {
        const fromCookie = readCookie();
        if (fromCookie && fromCookie !== locale) setLocaleState(fromCookie);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    useEffect(() => {
        if (typeof document === "undefined") return;
        document.documentElement.lang = locale;
    }, [locale]);

    const setLocale = useCallback((l: Locale) => {
        setLocaleState(l);
        if (typeof document !== "undefined") {
            document.cookie = `${LOCALE_COOKIE}=${l}; path=/; max-age=${60 * 60 * 24 * 365}; SameSite=Lax`;
        }
    }, []);

    const t = useCallback(
        (key: MessageKey, fallback?: string) => {
            return messages[locale]?.[key] ?? messages[DEFAULT_LOCALE][key] ?? fallback ?? key;
        },
        [locale]
    );

    return <Ctx.Provider value={{ locale, setLocale, t }}>{children}</Ctx.Provider>;
}

export function useI18n(): I18nCtx {
    const ctx = useContext(Ctx);
    if (!ctx) {
        // Render-safe fallback when provider is missing — avoids crashing prerender.
        return {
            locale: DEFAULT_LOCALE,
            setLocale: () => {},
            t: (key, fallback) => messages[DEFAULT_LOCALE][key] ?? fallback ?? key,
        };
    }
    return ctx;
}
