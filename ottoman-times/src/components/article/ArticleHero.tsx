import Image from "next/image";
import Link from "next/link";
import { format } from "date-fns";
import { de } from "date-fns/locale";
import { Clock, Play } from "lucide-react";
import type { ArticleWithAuthor } from "@/types/database";

interface ArticleHeroProps {
    article: ArticleWithAuthor;
    variant?: "full" | "split";
}

function getReadingTime(content: string): number {
    const words = content?.split(/\s+/).length || 0;
    return Math.max(3, Math.ceil(words / 200));
}

export function ArticleHero({ article, variant = "full" }: ArticleHeroProps) {
    const formattedDate = article.published_at
        ? format(new Date(article.published_at), "dd. MMMM yyyy", { locale: de })
        : "";

    const readingTime = getReadingTime(article.content || article.excerpt || "");

    if (variant === "split") {
        return (
            <article className="grid md:grid-cols-2 gap-8 items-center">
                {article.featured_image_url && (
                    <div className="relative aspect-[4/3] rounded-lg overflow-hidden shadow-xl">
                        <Image
                            src={article.featured_image_url}
                            alt={article.title}
                            fill
                            className="object-cover"
                            priority
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                    </div>
                )}
                <div className="space-y-4">
                    {article.category && (
                        <span className="category-badge">{article.category.name}</span>
                    )}
                    <Link href={`/article/${article.slug}`}>
                        <h2 className="font-serif text-3xl md:text-4xl font-bold leading-tight hover:text-ottoman-red transition-colors">
                            {article.title}
                        </h2>
                    </Link>
                    {article.excerpt && (
                        <p className="text-muted-foreground text-lg leading-relaxed">{article.excerpt}</p>
                    )}
                    <div className="flex items-center gap-4 text-sm text-muted-foreground pt-2">
                        {article.author?.avatar_url && (
                            <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-ottoman-gold">
                                <Image
                                    src={article.author.avatar_url}
                                    alt={article.author.full_name || "Author"}
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        )}
                        <div>
                            {article.author && (
                                <p className="font-semibold text-foreground">
                                    {article.author.full_name}
                                </p>
                            )}
                            <div className="flex items-center gap-2 text-xs">
                                <span>{formattedDate}</span>
                                <span>•</span>
                                <span className="flex items-center gap-1">
                                    <Clock size={12} />
                                    {readingTime} Min. Lesezeit
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </article>
        );
    }

    // Full variant - large hero with cinematic overlay
    return (
        <article className="relative aspect-[21/9] min-h-[450px] rounded-xl overflow-hidden group shadow-2xl">
            {article.featured_image_url && (
                <Image
                    src={article.featured_image_url}
                    alt={article.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    priority
                />
            )}

            {/* Cinematic Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent" />

            {/* Ottoman Decorative Corner */}
            <div className="absolute top-0 left-0 w-32 h-32 opacity-30">
                <div className="absolute top-4 left-4 w-16 h-16 border-t-2 border-l-2 border-ottoman-gold" />
            </div>
            <div className="absolute bottom-0 right-0 w-32 h-32 opacity-30">
                <div className="absolute bottom-4 right-4 w-16 h-16 border-b-2 border-r-2 border-ottoman-gold" />
            </div>

            {/* Content */}
            <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-10">
                <div className="max-w-3xl">
                    {/* Badges */}
                    <div className="flex items-center gap-2 mb-4">
                        {article.is_breaking && (
                            <span className="bg-ottoman-red text-white text-xs font-bold px-3 py-1.5 rounded animate-pulse tracking-wider">
                                EILMELDUNG
                            </span>
                        )}
                        {article.category && (
                            <span className="bg-ottoman-gold text-charcoal text-xs font-bold px-3 py-1.5 rounded tracking-wider">
                                {article.category.name.toUpperCase()}
                            </span>
                        )}
                        {article.is_featured && (
                            <span className="bg-white/20 backdrop-blur-sm text-white text-xs font-bold px-3 py-1.5 rounded tracking-wider">
                                🌷 EMPFEHLUNG
                            </span>
                        )}
                    </div>

                    {/* Title */}
                    <Link href={`/article/${article.slug}`}>
                        <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-4 hover:text-ottoman-gold transition-colors drop-shadow-lg">
                            {article.title}
                        </h2>
                    </Link>

                    {/* Excerpt */}
                    {article.excerpt && (
                        <p className="text-white/90 text-lg md:text-xl mb-6 line-clamp-2 drop-shadow-md max-w-2xl">
                            {article.excerpt}
                        </p>
                    )}

                    {/* Meta Info */}
                    <div className="flex flex-wrap items-center gap-4 text-white/80 text-sm">
                        {article.author?.avatar_url && (
                            <div className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-ottoman-gold/50">
                                <Image
                                    src={article.author.avatar_url}
                                    alt={article.author.full_name || "Author"}
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        )}
                        {article.author && (
                            <span className="font-semibold">{article.author.full_name}</span>
                        )}
                        <span className="text-white/50">|</span>
                        <span>{formattedDate}</span>
                        <span className="text-white/50">|</span>
                        <span className="flex items-center gap-1">
                            <Clock size={14} />
                            {readingTime} Min. Lesezeit
                        </span>
                    </div>
                </div>

                {/* Play Button for Video Articles */}
                {false && (
                    <button className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors group">
                        <Play size={32} className="text-white ml-1" />
                    </button>
                )}
            </div>
        </article>
    );
}
