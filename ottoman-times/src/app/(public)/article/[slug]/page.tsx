import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Header, Footer } from "@/components/layout";
import { ArticleCard } from "@/components/article";
import { ReadingProgress, ShareButtons, BookmarkButton, AudioPlayer } from "@/components/reader";
import { LikeButtons, Comments } from "@/components/engagement";
import { OrnamentDivider } from "@/components/ui";
import { format } from "date-fns";
import { de } from "date-fns/locale";
import { Clock, ArrowLeft } from "lucide-react";
import type { ArticleWithAuthor } from "@/types/database";
import { getMockArticleBySlug, mockArticles } from "@/lib/mock-data";
import { getRelatedArticles } from "@/lib/related";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export async function generateMetadata({
    params,
}: {
    params: Promise<{ slug: string }>;
}): Promise<Metadata> {
    const { slug } = await params;
    const article = getMockArticleBySlug(slug) ?? mockArticle;
    const title = article.seo_title ?? article.title;
    const description = article.seo_description ?? article.excerpt ?? undefined;
    const url = `${SITE_URL}/article/${article.slug}`;
    const image = article.featured_image_url ?? undefined;

    return {
        title,
        description,
        alternates: { canonical: url },
        openGraph: {
            type: "article",
            title,
            description,
            url,
            siteName: "Ottoman Times",
            locale: "de_DE",
            images: image ? [{ url: image, width: 1200, height: 630, alt: article.title }] : undefined,
            publishedTime: article.published_at ?? undefined,
            modifiedTime: article.updated_at ?? undefined,
            authors: article.author?.full_name ? [article.author.full_name] : undefined,
            section: article.category?.name ?? undefined,
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
            images: image ? [image] : undefined,
        },
    };
}

// Mock article for demonstration
const mockArticle: ArticleWithAuthor = {
    id: "1",
    title: "Historische Entdeckung: Neue Funde im Topkapı-Palast enthüllen unbekannte Kapitel der osmanischen Geschichte",
    slug: "historische-entdeckung-topkapi",
    excerpt: "Archäologen haben bei Restaurierungsarbeiten im Topkapı-Palast bedeutende Artefakte entdeckt, die neue Einblicke in das tägliche Leben am osmanischen Hof gewähren.",
    content: `
    <p>Bei umfangreichen Restaurierungsarbeiten im weltberühmten Topkapı-Palast in Istanbul haben Archäologen eine Reihe bemerkenswerter Artefakte entdeckt, die neue Einblicke in das tägliche Leben am osmanischen Hof ermöglichen. Die Funde, die auf das 16. Jahrhundert datiert werden, umfassen persönliche Gegenstände, Dokumente und Kunstwerke von unschätzbarem historischem Wert.</p>

    <h2>Die bedeutendsten Entdeckungen</h2>

    <p>Unter den entdeckten Gegenständen befinden sich mehrere illuminierte Manuskripte, die bisher unbekannte Details über die Verwaltung des Reiches unter Sultan Süleyman dem Prächtigen offenbaren. Diese Dokumente bieten Historikern erstmals direkte Einblicke in die Entscheidungsprozesse des osmanischen Diwans.</p>

    <p>Besonders bemerkenswert ist ein vollständig erhaltenes Schmuckset, das vermutlich einer Sultanin gehörte. Die filigranen Goldarbeiten mit Edelsteinen und Perlen zeugen von der hohen Handwerkskunst osmanischer Juweliere.</p>

    <h2>Wissenschaftliche Bedeutung</h2>

    <p>Professor Dr. Mehmet Özkan von der Universität Istanbul betont die außergewöhnliche wissenschaftliche Bedeutung der Funde: "Diese Entdeckungen werden unser Verständnis der osmanischen Hofkultur grundlegend erweitern. Wir haben hier Primärquellen, die bisher völlig unbekannt waren."</p>

    <p>Die Artefakte werden derzeit im Archäologischen Museum Istanbul untersucht und konserviert. Eine Sonderausstellung ist für das kommende Jahr geplant, bei der ausgewählte Stücke erstmals der Öffentlichkeit präsentiert werden sollen.</p>

    <h2>Restaurierungsarbeiten werden fortgesetzt</h2>

    <p>Die Restaurierungsarbeiten im Topkapı-Palast, der seit 1924 als Museum dient und zum UNESCO-Weltkulturerbe gehört, werden noch mehrere Jahre andauern. Experten hoffen auf weitere bedeutende Entdeckungen, da große Teile des weitläufigen Palastkomplexes noch nicht vollständig archäologisch untersucht wurden.</p>
  `,
    featured_image_url: "https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?w=1200&h=600&fit=crop",
    author_id: "1",
    category_id: "1",
    status: "published",
    is_featured: true,
    is_breaking: false,
    published_at: new Date().toISOString(),
    scheduled_for: null,
    views_count: 1542,
    seo_title: null,
    seo_description: null,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    author: {
        id: "1",
        full_name: "Ahmet Yılmaz",
        avatar_url: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
        bio: "Ahmet Yılmaz ist Chefredakteur bei Ottoman Times mit Schwerpunkt auf Kulturgeschichte und Archäologie.",
        role: "editor",
        created_at: new Date().toISOString(),
    },
    category: {
        id: "1",
        name: "Kultur",
        slug: "kultur",
        description: null,
        color: "#8B0000",
    },
};

function calculateReadTime(content: string): number {
    const wordsPerMinute = 200;
    const words = content.replace(/<[^>]*>/g, "").split(/\s+/).length;
    return Math.ceil(words / wordsPerMinute);
}

export default function ArticlePage() {
    const formattedDate = mockArticle.published_at
        ? format(new Date(mockArticle.published_at), "dd. MMMM yyyy, HH:mm 'Uhr'", { locale: de })
        : "";

    const readTime = calculateReadTime(mockArticle.content || "");
    const relatedArticles = getRelatedArticles(mockArticle, mockArticles, 3);

    return (
        <div className="min-h-screen bg-background">
            <ReadingProgress />
            <Header />

            <main>
                {/* Hero Image */}
                {mockArticle.featured_image_url && (
                    <div className="relative h-[50vh] min-h-[400px]">
                        <Image
                            src={mockArticle.featured_image_url}
                            alt={mockArticle.title}
                            fill
                            className="object-cover"
                            priority
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    </div>
                )}

                <article className="max-w-4xl mx-auto px-4 -mt-32 relative z-10">
                    {/* Article Header */}
                    <header className="bg-white rounded-lg shadow-xl p-6 md:p-10 mb-8">
                        {/* Back Link */}
                        <Link
                            href="/"
                            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-ottoman-red mb-4 transition-colors"
                        >
                            <ArrowLeft size={16} />
                            Zurück zur Startseite
                        </Link>

                        {/* Category */}
                        {mockArticle.category && (
                            <Link href={`/category/${mockArticle.category.slug}`}>
                                <span className="category-badge mb-4">
                                    {mockArticle.category.name}
                                </span>
                            </Link>
                        )}

                        {/* Title */}
                        <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-4">
                            {mockArticle.title}
                        </h1>

                        {/* Excerpt */}
                        {mockArticle.excerpt && (
                            <p className="text-xl text-muted-foreground mb-6">
                                {mockArticle.excerpt}
                            </p>
                        )}

                        {/* Meta Info */}
                        <div className="flex flex-wrap items-center gap-4 pb-6 border-b border-border">
                            {/* Author */}
                            {mockArticle.author && (
                                <Link
                                    href={`/author/${mockArticle.author.id}`}
                                    className="flex items-center gap-3 hover:text-ottoman-red transition-colors"
                                >
                                    {mockArticle.author.avatar_url && (
                                        <div className="relative w-12 h-12 rounded-full overflow-hidden">
                                            <Image
                                                src={mockArticle.author.avatar_url}
                                                alt={mockArticle.author.full_name || "Author"}
                                                fill
                                                className="object-cover"
                                            />
                                        </div>
                                    )}
                                    <div>
                                        <p className="font-medium">{mockArticle.author.full_name}</p>
                                        <p className="text-sm text-muted-foreground">
                                            {mockArticle.author.role === "editor" ? "Redakteur" : "Reporter"}
                                        </p>
                                    </div>
                                </Link>
                            )}

                            <div className="flex items-center gap-4 text-sm text-muted-foreground ml-auto">
                                <span>{formattedDate}</span>
                                <span className="flex items-center gap-1">
                                    <Clock size={14} />
                                    {readTime} Min. Lesezeit
                                </span>
                            </div>
                        </div>

                        {/* Share + Bookmark */}
                        <div className="flex flex-wrap items-center justify-between gap-4 pt-4">
                            <ShareButtons
                                title={mockArticle.title}
                                description={mockArticle.excerpt ?? undefined}
                            />
                            <BookmarkButton
                                article={{
                                    id: mockArticle.id,
                                    slug: mockArticle.slug,
                                    title: mockArticle.title,
                                    excerpt: mockArticle.excerpt,
                                    imageUrl: mockArticle.featured_image_url,
                                    categoryName: mockArticle.category?.name ?? null,
                                }}
                            />
                        </div>
                    </header>

                    {/* Article Content */}
                    <div data-article-body className="bg-white rounded-lg shadow-lg p-6 md:p-10 mb-8">
                        <div className="mb-6">
                            <AudioPlayer html={mockArticle.content ?? ""} title={mockArticle.title} lang="de-DE" />
                        </div>
                        <div
                            className="article-content prose prose-lg max-w-none"
                            dangerouslySetInnerHTML={{ __html: mockArticle.content || "" }}
                        />
                    </div>

                    {/* Reactions */}
                    <div className="mb-8">
                        <LikeButtons articleId={mockArticle.id} />
                    </div>

                    {/* Author Bio */}
                    {mockArticle.author && (
                        <div className="bg-muted rounded-lg p-6 mb-8">
                            <div className="flex items-start gap-4">
                                {mockArticle.author.avatar_url && (
                                    <div className="relative w-16 h-16 rounded-full overflow-hidden flex-shrink-0">
                                        <Image
                                            src={mockArticle.author.avatar_url}
                                            alt={mockArticle.author.full_name || "Author"}
                                            fill
                                            className="object-cover"
                                        />
                                    </div>
                                )}
                                <div>
                                    <h3 className="font-serif font-bold text-lg mb-1">
                                        {mockArticle.author.full_name}
                                    </h3>
                                    {mockArticle.author.bio && (
                                        <p className="text-muted-foreground text-sm">
                                            {mockArticle.author.bio}
                                        </p>
                                    )}
                                    <Link
                                        href={`/author/${mockArticle.author.id}`}
                                        className="text-ottoman-red text-sm font-medium hover:underline mt-2 inline-block"
                                    >
                                        Alle Artikel von {mockArticle.author.full_name}
                                    </Link>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Comments */}
                    <div className="mb-8">
                        <Comments articleId={mockArticle.id} />
                    </div>
                </article>

                {/* Related Articles */}
                <section className="max-w-7xl mx-auto px-4 py-12">
                    <OrnamentDivider icon="star" className="mb-8" />
                    <h2 className="font-serif text-2xl font-bold mb-6">
                        Ähnliche Artikel
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {relatedArticles.map((article) => (
                            <ArticleCard key={article.id} article={article} />
                        ))}
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}
