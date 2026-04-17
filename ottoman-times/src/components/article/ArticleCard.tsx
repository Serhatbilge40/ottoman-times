"use client";

import Image from "next/image";
import Link from "next/link";
import { format } from "date-fns";
import { de } from "date-fns/locale";
import { Clock, Bookmark } from "lucide-react";
import type { ArticleWithAuthor } from "@/types/database";

interface ArticleCardProps {
    article: ArticleWithAuthor;
    variant?: "default" | "compact" | "horizontal";
}

// Get category-specific badge class
function getCategoryClass(categoryName: string): string {
    const categoryMap: Record<string, string> = {
        wirtschaft: "wirtschaft",
        politik: "politik",
        kultur: "kultur",
        meinung: "meinung",
        sport: "sport",
    };
    return categoryMap[categoryName.toLowerCase()] || "";
}

// Calculate reading time
function getReadingTime(excerpt: string): number {
    const words = excerpt?.split(/\s+/).length || 0;
    return Math.max(2, Math.ceil(words / 50));
}

export function ArticleCard({ article, variant = "default" }: ArticleCardProps) {
    const formattedDate = article.published_at
        ? format(new Date(article.published_at), "dd. MMM yyyy", { locale: de })
        : "";

    const readingTime = getReadingTime(article.excerpt || "");
    const categoryClass = getCategoryClass(article.category?.name || "");

    if (variant === "compact") {
        return (
            <article className="article-card rounded-lg overflow-hidden bg-white hover:shadow-lg transition-all flex-1">
                <Link href={`/article/${article.slug}`} className="flex gap-3 p-3">
                    {article.featured_image_url && (
                        <div className="relative w-20 h-20 flex-shrink-0 rounded overflow-hidden">
                            <Image
                                src={article.featured_image_url}
                                alt={article.title}
                                fill
                                className="object-cover"
                            />
                        </div>
                    )}
                    <div className="flex-1 min-w-0">
                        <h3 className="font-serif font-bold text-sm line-clamp-2 mb-1 hover:text-ottoman-red transition-colors">
                            {article.title}
                        </h3>
                        <p className="text-xs text-muted-foreground">{formattedDate}</p>
                    </div>
                </Link>
            </article>
        );
    }

    if (variant === "horizontal") {
        return (
            <article className="article-card rounded-lg overflow-hidden bg-white">
                <Link href={`/article/${article.slug}`} className="flex gap-5">
                    {article.featured_image_url && (
                        <div className="relative w-40 md:w-48 h-28 md:h-32 flex-shrink-0">
                            <Image
                                src={article.featured_image_url}
                                alt={article.title}
                                fill
                                className="object-cover"
                            />
                        </div>
                    )}
                    <div className="flex-1 py-3 pr-4">
                        {article.category && (
                            <span className={`category-badge ${categoryClass} mb-2`}>
                                {article.category.name}
                            </span>
                        )}
                        <h3 className="font-serif font-bold text-lg line-clamp-2 mb-2 hover:text-ottoman-red transition-colors">
                            {article.title}
                        </h3>
                        {article.excerpt && (
                            <p className="text-muted-foreground text-sm line-clamp-2 hidden md:block">
                                {article.excerpt}
                            </p>
                        )}
                        <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                            {article.author && <span className="font-medium">{article.author.full_name}</span>}
                            <span>•</span>
                            <span>{formattedDate}</span>
                            <span>•</span>
                            <span className="flex items-center gap-1">
                                <Clock size={12} />
                                {readingTime} Min.
                            </span>
                        </div>
                    </div>
                </Link>
            </article>
        );
    }

    // Default variant
    return (
        <article className="article-card rounded-lg overflow-hidden bg-white group">
            <Link href={`/article/${article.slug}`}>
                {article.featured_image_url && (
                    <div className="relative aspect-[16/10] overflow-hidden">
                        <Image
                            src={article.featured_image_url}
                            alt={article.title}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        {article.is_breaking && (
                            <span className="absolute top-3 left-3 bg-ottoman-red text-white text-xs font-bold px-2 py-1 rounded animate-pulse">
                                EILMELDUNG
                            </span>
                        )}
                        {article.is_featured && !article.is_breaking && (
                            <span className="absolute top-3 left-3 bg-ottoman-gold text-charcoal text-xs font-bold px-2 py-1 rounded">
                                🌷 Empfohlen
                            </span>
                        )}
                        {/* Bookmark Button */}
                        <button
                            className="absolute top-3 right-3 p-2 bg-white/90 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white"
                            onClick={(e) => {
                                e.preventDefault();
                                // Handle bookmark
                            }}
                        >
                            <Bookmark size={14} />
                        </button>
                    </div>
                )}
                <div className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                        {article.category && (
                            <span className={`category-badge ${categoryClass}`}>
                                {article.category.name}
                            </span>
                        )}
                        <span className="text-xs text-muted-foreground flex items-center gap-1">
                            <Clock size={12} />
                            {readingTime} Min.
                        </span>
                    </div>
                    <h3 className="font-serif font-bold text-lg line-clamp-2 mb-2 group-hover:text-ottoman-red transition-colors">
                        {article.title}
                    </h3>
                    {article.excerpt && (
                        <p className="text-muted-foreground text-sm line-clamp-2 mb-3">
                            {article.excerpt}
                        </p>
                    )}
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        {article.author?.avatar_url && (
                            <div className="relative w-6 h-6 rounded-full overflow-hidden">
                                <Image
                                    src={article.author.avatar_url}
                                    alt={article.author.full_name || "Author"}
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        )}
                        {article.author && <span className="font-medium">{article.author.full_name}</span>}
                        <span>•</span>
                        <span>{formattedDate}</span>
                    </div>
                </div>
            </Link>
        </article>
    );
}
