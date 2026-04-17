import { BreakingBanner } from "@/components/layout/BreakingBanner";
import { cookies } from "next/headers";
import { LOCALE_COOKIE, isLocale, DEFAULT_LOCALE } from "@/lib/i18n/config";

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
    const cookieStore = await cookies();
    const raw = cookieStore.get(LOCALE_COOKIE)?.value;
    const locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
    return (
        <>
            <BreakingBanner locale={locale} />
            {children}
        </>
    );
}
