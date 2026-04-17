export const locales = ["de", "tr", "en"] as const;
export type Locale = (typeof locales)[number];

export const DEFAULT_LOCALE: Locale = "de";
export const LOCALE_COOKIE = "ottoman-locale";

export const LOCALE_LABELS: Record<Locale, string> = {
    de: "Deutsch",
    tr: "Türkçe",
    en: "English",
};

export function isLocale(v: unknown): v is Locale {
    return typeof v === "string" && (locales as readonly string[]).includes(v);
}
