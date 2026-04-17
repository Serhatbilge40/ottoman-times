"use client";

import { Facebook, Link as LinkIcon, Mail, Share2, Twitter } from "lucide-react";
import { useCallback, useState } from "react";

interface ShareButtonsProps {
    title: string;
    url?: string;
    description?: string;
    variant?: "row" | "vertical";
}

export function ShareButtons({ title, url, description, variant = "row" }: ShareButtonsProps) {
    const [toast, setToast] = useState<string | null>(null);

    const shareUrl = url ?? (typeof window !== "undefined" ? window.location.href : "");

    const showToast = (message: string) => {
        setToast(message);
        window.setTimeout(() => setToast(null), 2000);
    };

    const handleNative = useCallback(async () => {
        if (typeof navigator === "undefined") return;
        if ("share" in navigator) {
            try {
                await (navigator as Navigator).share({ title, text: description, url: shareUrl });
                return;
            } catch {
                // user cancelled — fall through to copy
            }
        }
        try {
            await navigator.clipboard.writeText(shareUrl);
            showToast("Link kopiert");
        } catch {
            /* ignore */
        }
    }, [title, description, shareUrl]);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(shareUrl);
            showToast("Link kopiert");
        } catch {
            showToast("Kopieren fehlgeschlagen");
        }
    };

    const encoded = encodeURIComponent(shareUrl);
    const encodedTitle = encodeURIComponent(title);
    const layout = variant === "vertical" ? "flex-col" : "flex-row flex-wrap";

    return (
        <>
            <div className={`flex ${layout} items-center gap-2`} aria-label="Artikel teilen">
                <button
                    type="button"
                    onClick={handleNative}
                    className="inline-flex items-center gap-2 rounded border border-border bg-white px-3 py-1.5 text-sm font-medium transition-colors hover:border-ottoman-gold hover:text-ottoman-red"
                    aria-label="Artikel teilen"
                >
                    <Share2 className="h-4 w-4" />
                    <span>Teilen</span>
                </button>

                <a
                    href={`https://twitter.com/intent/tweet?url=${encoded}&text=${encodedTitle}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-ottoman-gold hover:text-ottoman-turquoise"
                    aria-label="Auf X/Twitter teilen"
                >
                    <Twitter className="h-4 w-4" />
                </a>

                <a
                    href={`https://www.facebook.com/sharer/sharer.php?u=${encoded}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-ottoman-gold hover:text-ottoman-turquoise"
                    aria-label="Auf Facebook teilen"
                >
                    <Facebook className="h-4 w-4" />
                </a>

                <a
                    href={`mailto:?subject=${encodedTitle}&body=${encoded}`}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-ottoman-gold hover:text-ottoman-turquoise"
                    aria-label="Per E-Mail teilen"
                >
                    <Mail className="h-4 w-4" />
                </a>

                <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-ottoman-gold hover:text-ottoman-turquoise"
                    aria-label="Link kopieren"
                >
                    <LinkIcon className="h-4 w-4" />
                </button>
            </div>

            {toast && <div className="toast" role="status">{toast}</div>}
        </>
    );
}
