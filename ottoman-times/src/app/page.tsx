import { Header, Footer } from "@/components/layout";
import { ArticleHero, ArticleGrid, ArticleCard } from "@/components/article";
import type { ArticleWithAuthor } from "@/types/database";
import {
    TrendingUp,
    Clock,
    Calendar,
    Bookmark,
    ChevronRight,
} from "lucide-react";
import Link from "next/link";

// Mock data for demonstration
const mockFeaturedArticle: ArticleWithAuthor = {
    id: "1",
    title: "Historische Entdeckung: Neue Funde im Topkapı-Palast enthüllen unbekannte Kapitel der osmanischen Geschichte",
    slug: "historische-entdeckung-topkapi",
    excerpt: "Archäologen haben bei Restaurierungsarbeiten im Topkapı-Palast bedeutende Artefakte entdeckt, die neue Einblicke in das tägliche Leben am osmanischen Hof gewähren.",
    content: "",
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
        bio: null,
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

const mockArticles: ArticleWithAuthor[] = [
    {
        id: "2",
        title: "Wirtschaftsbeziehungen: Neue Handelsabkommen stärken regionale Kooperation",
        slug: "wirtschaftsbeziehungen-handelsabkommen",
        excerpt: "Die neuesten Entwicklungen in den bilateralen Handelsbeziehungen versprechen wirtschaftliches Wachstum.",
        content: "",
        featured_image_url: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=500&fit=crop",
        author_id: "2",
        category_id: "2",
        status: "published",
        is_featured: false,
        is_breaking: false,
        published_at: new Date(Date.now() - 3600000).toISOString(),
        scheduled_for: null,
        views_count: 823,
        seo_title: null,
        seo_description: null,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        author: {
            id: "2",
            full_name: "Fatma Demir",
            avatar_url: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
            bio: null,
            role: "reporter",
            created_at: new Date().toISOString(),
        },
        category: {
            id: "2",
            name: "Wirtschaft",
            slug: "wirtschaft",
            description: null,
            color: "#2C5F2D",
        },
    },
    {
        id: "3",
        title: "Politische Analyse: Die Zukunft der diplomatischen Beziehungen im Mittelmeerraum",
        slug: "politische-analyse-diplomatie",
        excerpt: "Experten analysieren die aktuellen Entwicklungen und ihre Auswirkungen auf die internationale Politik.",
        content: "",
        featured_image_url: "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=800&h=500&fit=crop",
        author_id: "1",
        category_id: "3",
        status: "published",
        is_featured: false,
        is_breaking: false,
        published_at: new Date(Date.now() - 7200000).toISOString(),
        scheduled_for: null,
        views_count: 1205,
        seo_title: null,
        seo_description: null,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        author: {
            id: "1",
            full_name: "Ahmet Yılmaz",
            avatar_url: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
            bio: null,
            role: "editor",
            created_at: new Date().toISOString(),
        },
        category: {
            id: "3",
            name: "Politik",
            slug: "politik",
            description: null,
            color: "#008B8B",
        },
    },
    {
        id: "4",
        title: "Wissenschaft: Durchbruch in der Archäologie - Antike Handelsrouten kartiert",
        slug: "wissenschaft-archaeologie-handelsrouten",
        excerpt: "Neue Forschungsmethoden ermöglichen erstmals die vollständige Kartierung historischer Handelsrouten.",
        content: "",
        featured_image_url: "https://images.unsplash.com/photo-1461896836934- voices?w=800&h=500&fit=crop",
        author_id: "2",
        category_id: "4",
        status: "published",
        is_featured: false,
        is_breaking: false,
        published_at: new Date(Date.now() - 10800000).toISOString(),
        scheduled_for: null,
        views_count: 567,
        seo_title: null,
        seo_description: null,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        author: {
            id: "2",
            full_name: "Fatma Demir",
            avatar_url: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
            bio: null,
            role: "reporter",
            created_at: new Date().toISOString(),
        },
        category: {
            id: "4",
            name: "Wissenschaft",
            slug: "wissenschaft",
            description: null,
            color: "#6B4C9A",
        },
    },
    {
        id: "5",
        title: "Internationale Beziehungen: Neue Kooperationen zwischen Europa und Nahost",
        slug: "internationale-kooperationen",
        excerpt: "Führende Nationen vereinbaren verstärkte Zusammenarbeit in Schlüsselbereichen.",
        content: "",
        featured_image_url: "https://images.unsplash.com/photo-1526470608268-f674ce90ebd4?w=800&h=500&fit=crop",
        author_id: "1",
        category_id: "5",
        status: "published",
        is_featured: false,
        is_breaking: false,
        published_at: new Date(Date.now() - 14400000).toISOString(),
        scheduled_for: null,
        views_count: 934,
        seo_title: null,
        seo_description: null,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        author: {
            id: "1",
            full_name: "Ahmet Yılmaz",
            avatar_url: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
            bio: null,
            role: "editor",
            created_at: new Date().toISOString(),
        },
        category: {
            id: "5",
            name: "Welt",
            slug: "welt",
            description: null,
            color: "#8B0000",
        },
    },
    {
        id: "6",
        title: "Meinungsbeitrag: Die Bedeutung kultureller Vielfalt in der modernen Gesellschaft",
        slug: "meinung-kulturelle-vielfalt",
        excerpt: "Ein Kommentar über die Herausforderungen und Chancen kultureller Integration.",
        content: "",
        featured_image_url: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&h=500&fit=crop",
        author_id: "2",
        category_id: "6",
        status: "published",
        is_featured: false,
        is_breaking: false,
        published_at: new Date(Date.now() - 18000000).toISOString(),
        scheduled_for: null,
        views_count: 412,
        seo_title: null,
        seo_description: null,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        author: {
            id: "2",
            full_name: "Fatma Demir",
            avatar_url: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
            bio: null,
            role: "reporter",
            created_at: new Date().toISOString(),
        },
        category: {
            id: "6",
            name: "Meinung",
            slug: "meinung",
            description: null,
            color: "#6B4C9A",
        },
    },
];

const mostReadArticles = mockArticles.slice(0, 5);

// On This Day in Ottoman History
const onThisDay = {
    year: 1453,
    event: "Sultan Mehmed II. erobert Konstantinopel und beendet das Byzantinische Reich. Die Stadt wird zur neuen Hauptstadt des Osmanischen Reiches.",
};

// Upcoming Events
const upcomingEvents = [
    { date: "15. Jan", title: "Ausstellung: Osmanische Kalligraphie", location: "Istanbul" },
    { date: "20. Jan", title: "Konferenz: Mittelmeer-Wirtschaft", location: "Ankara" },
    { date: "25. Jan", title: "Kulturabend: Türkische Musik", location: "Berlin" },
];

export default function HomePage() {
    return (
        <div className="min-h-screen bg-background ottoman-pattern">
            <Header />

            <main className="max-w-7xl mx-auto px-4 py-8">
                {/* Featured Article Hero */}
                <section className="mb-10">
                    <ArticleHero article={mockFeaturedArticle} variant="full" />
                </section>

                {/* Secondary Featured Grid */}
                <section className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
                    {mockArticles.slice(0, 3).map((article) => (
                        <ArticleCard key={article.id} article={article} />
                    ))}
                </section>

                {/* İznik Pattern Divider */}
                <div className="iznik-divider mb-10" />

                {/* Main Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Articles Section */}
                    <div className="lg:col-span-2">
                        {/* Top Stories */}
                        <div className="section-header">
                            <Clock className="w-5 h-5 text-ottoman-red" />
                            <h2>Aktuelle Nachrichten</h2>
                        </div>
                        <ArticleGrid articles={mockArticles} columns={2} />

                        {/* Opinion Section */}
                        <div className="mt-12">
                            <div className="section-header">
                                <span className="text-xl">💭</span>
                                <h2>Meinung & Analyse</h2>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {mockArticles.slice(4, 6).map((article) => (
                                    <div key={article.id} className="article-card featured-card rounded-lg p-4">
                                        <span className="category-badge meinung mb-3">Meinung</span>
                                        <h3 className="font-serif font-bold text-lg mb-2 line-clamp-2">
                                            {article.title}
                                        </h3>
                                        <p className="text-muted-foreground text-sm line-clamp-2 mb-3">
                                            {article.excerpt}
                                        </p>
                                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                            <span className="font-medium">{article.author?.full_name}</span>
                                            <span>•</span>
                                            <span className="coffee-icon">8 Min. Lesezeit</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <aside className="lg:col-span-1 space-y-6">
                        {/* Most Read Widget */}
                        <div className="sidebar-widget">
                            <div className="sidebar-widget-header flex items-center gap-2">
                                <TrendingUp size={16} />
                                Meistgelesen
                            </div>
                            <div className="divide-y divide-border">
                                {mostReadArticles.map((article, index) => (
                                    <Link
                                        key={article.id}
                                        href={`/article/${article.slug}`}
                                        className="flex gap-3 p-4 hover:bg-muted/50 transition-colors"
                                    >
                                        <span className="text-2xl font-serif font-bold text-ottoman-gold/60 w-8">
                                            {index + 1}
                                        </span>
                                        <div className="flex-1 min-w-0">
                                            <h4 className="font-medium text-sm line-clamp-2 mb-1">
                                                {article.title}
                                            </h4>
                                            <span className="text-xs text-muted-foreground">
                                                {article.views_count.toLocaleString()} Aufrufe
                                            </span>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>

                        {/* On This Day in Ottoman History */}
                        <div className="on-this-day">
                            <div className="on-this-day-title">
                                <Calendar size={18} />
                                An diesem Tag in der Geschichte
                            </div>
                            <p className="text-3xl font-serif font-bold text-ottoman-red mb-2">
                                {onThisDay.year}
                            </p>
                            <p className="text-sm text-foreground/80 leading-relaxed">
                                {onThisDay.event}
                            </p>
                            <Link
                                href="/archiv/heute"
                                className="inline-flex items-center gap-1 text-sm text-ottoman-turquoise font-medium mt-3 hover:underline"
                            >
                                Mehr erfahren <ChevronRight size={14} />
                            </Link>
                        </div>

                        {/* Upcoming Events */}
                        <div className="sidebar-widget">
                            <div className="sidebar-widget-header flex items-center gap-2">
                                <Calendar size={16} />
                                Veranstaltungen
                            </div>
                            <div className="p-4 space-y-4">
                                {upcomingEvents.map((event, index) => (
                                    <div key={index} className="flex gap-3">
                                        <div className="text-center flex-shrink-0">
                                            <div className="w-12 h-12 rounded bg-ottoman-red/10 flex items-center justify-center">
                                                <span className="text-xs font-bold text-ottoman-red">
                                                    {event.date}
                                                </span>
                                            </div>
                                        </div>
                                        <div>
                                            <h4 className="font-medium text-sm">{event.title}</h4>
                                            <p className="text-xs text-muted-foreground">{event.location}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Newsletter CTA */}
                        <div className="bg-gradient-to-br from-ottoman-red to-ottoman-red-dark text-white rounded-lg p-6">
                            <h3 className="font-serif text-xl font-bold mb-2">
                                Bleiben Sie informiert
                            </h3>
                            <p className="text-white/80 text-sm mb-4">
                                Tägliche Nachrichten und exklusive Analysen direkt in Ihrem Postfach.
                            </p>
                            <form className="space-y-3">
                                <input
                                    type="email"
                                    placeholder="Ihre E-Mail-Adresse"
                                    className="w-full px-4 py-2.5 bg-white/10 border border-white/20 rounded-lg text-white placeholder:text-white/50 focus:outline-none focus:border-ottoman-gold text-sm"
                                />
                                <button
                                    type="submit"
                                    className="w-full btn-gold text-sm"
                                >
                                    Kostenlos abonnieren
                                </button>
                            </form>
                        </div>

                        {/* Editor's Pick */}
                        <div className="sidebar-widget">
                            <div className="sidebar-widget-header flex items-center gap-2 bg-ottoman-gold text-charcoal">
                                <span>🌷</span>
                                Empfehlung der Redaktion
                            </div>
                            <div className="p-4">
                                <span className="category-badge kultur mb-3">Kultur</span>
                                <h4 className="font-serif font-bold mb-2">
                                    Die vergessenen Gärten des Sultans: Eine Reise durch die Geschichte
                                </h4>
                                <p className="text-sm text-muted-foreground mb-3">
                                    Ein faszinierender Einblick in die Gartenkultur des Osmanischen Reiches.
                                </p>
                                <div className="flex items-center justify-between">
                                    <span className="text-xs text-muted-foreground coffee-icon">12 Min.</span>
                                    <button className="p-2 hover:bg-muted rounded-full transition-colors">
                                        <Bookmark size={16} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </aside>
                </div>

                {/* Ottoman Divider */}
                <div className="ottoman-divider my-12">
                    <span className="ottoman-divider-icon">✦ ☽ ✦</span>
                </div>

                {/* Regional Focus Section */}
                <section>
                    <div className="section-header">
                        <span className="text-xl">🌍</span>
                        <h2>Türkei & Mittelmeerraum</h2>
                        <Link
                            href="/category/regional"
                            className="ml-auto text-sm text-ottoman-turquoise hover:underline flex items-center gap-1"
                        >
                            Alle Artikel <ChevronRight size={14} />
                        </Link>
                    </div>
                    <ArticleGrid articles={mockArticles.slice(0, 4)} columns={4} />
                </section>
            </main>

            <Footer />
        </div>
    );
}
