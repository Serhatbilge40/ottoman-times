import { getStore } from "@/lib/cms/store";
import Link from "next/link";
import { Megaphone } from "lucide-react";

export function BreakingBanner({ locale = "de" }: { locale?: "de" | "tr" | "en" }) {
    const { settings } = getStore();
    if (!settings.breaking_enabled) return null;
    const text =
        locale === "tr"
            ? settings.breaking_text_tr
            : locale === "en"
              ? settings.breaking_text_en
              : settings.breaking_text_de;
    if (!text) return null;

    const body = (
        <div className="flex items-center gap-3 px-4 py-2 text-sm">
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white/20 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider">
                <Megaphone size={12} /> Breaking
            </span>
            <span className="truncate">{text}</span>
        </div>
    );

    return (
        <div className="bg-ottoman-red text-white">
            {settings.breaking_link ? (
                <Link href={settings.breaking_link} className="block hover:bg-ottoman-red-dark">
                    {body}
                </Link>
            ) : (
                body
            )}
        </div>
    );
}
