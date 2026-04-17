import { Header, Footer } from "@/components/layout";
import { ArticleHero, ArticleGrid, ArticleCard } from "@/components/article";
import type { ArticleWithAuthor } from "@/types/database";
import { TrendingUp, Clock } from "lucide-react";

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
        title: "Politische Analyse: Die Zukunft der diplomatischen Beziehungen",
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
            color: "#1B4D5C",
        },
    },
    {
        id: "4",
        title: "Sportliche Höchstleistungen: Lokale Athleten bei internationalen Wettkämpfen",
        slug: "sportliche-hoechstleistungen",
        excerpt: "Unsere Sportler zeigen beeindruckende Leistungen auf der Weltbühne.",
        content: "",
        featured_image_url: "https://images.unsplash.com/photo-1461896836934-ffe467d7d22e?w=800&h=500&fit=crop",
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
            name: "Sport",
            slug: "sport",
            description: null,
            color: "#D4AF37",
        },
    },
    {
        id: "5",
        title: "Internationale Beziehungen: Neue Kooperationen angekündigt",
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
            name: "International",
            slug: "international",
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
            color: "#2C5F2D",
        },
    },
];

const mostReadArticles = mockArticles.slice(0, 4);

export default function HomePage() {
    return (
        <div className="min-h-screen bg-background ottoman-pattern">
            <Header />

            <main className="max-w-7xl mx-auto px-4 py-8">
                {/* Featured Article Hero */}
                <section className="mb-12">
                    <ArticleHero article={mockFeaturedArticle} variant="full" />
                </section>

                {/* Ottoman Divider */}
                <div className="ottoman-divider mb-12">
                    <span className="ottoman-divider-icon">✦</span>
                </div>

                {/* Main Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Articles Section */}
                    <div className="lg:col-span-2">
                        <h2 className="font-serif text-2xl font-bold mb-6 flex items-center gap-2">
                            <Clock className="w-5 h-5 text-ottoman-red" />
                            Aktuelle Nachrichten
                        </h2>
                        <ArticleGrid articles={mockArticles} columns={2} />
                    </div>

                    {/* Sidebar */}
                    <aside className="lg:col-span-1">
                        {/* Most Read */}
                        <div className="bg-white rounded-lg border border-border p-6 mb-6">
                            <h3 className="font-serif text-xl font-bold mb-4 flex items-center gap-2">
                                <TrendingUp className="w-5 h-5 text-ottoman-gold" />
                                Meistgelesen
                            </h3>
                            <div className="space-y-4">
                                {mostReadArticles.map((article, index) => (
                                    <div key={article.id} className="flex gap-3 items-start">
                                        <span className="text-3xl font-serif font-bold text-ottoman-gold/50">
                                            {index + 1}
                                        </span>
                                        <ArticleCard article={article} variant="compact" />
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Newsletter CTA */}
                        <div className="bg-ottoman-red text-white rounded-lg p-6">
                            <h3 className="font-serif text-xl font-bold mb-2">
                                Newsletter abonnieren
                            </h3>
                            <p className="text-white/80 text-sm mb-4">
                                Erhalten Sie die wichtigsten Nachrichten direkt in Ihrem
                                Postfach.
                            </p>
                            <form className="space-y-3">
                                <input
                                    type="email"
                                    placeholder="Ihre E-Mail-Adresse"
                                    className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded text-white placeholder:text-white/50 focus:outline-none focus:border-ottoman-gold"
                                />
                                <button
                                    type="submit"
                                    className="w-full px-4 py-2 bg-ottoman-gold text-ottoman-red-dark font-semibold rounded hover:bg-ottoman-gold-light transition-colors"
                                >
                                    Jetzt abonnieren
                                </button>
                            </form>
                        </div>
                    </aside>
                </div>

                {/* Category Sections */}
                <div className="ottoman-divider my-12">
                    <span className="ottoman-divider-icon">✦</span>
                </div>

                {/* Secondary Articles - Horizontal */}
                <section>
                    <h2 className="font-serif text-2xl font-bold mb-6">
                        Weitere Artikel
                    </h2>
                    <ArticleGrid articles={mockArticles.slice(0, 3)} variant="horizontal" />
                </section>
            </main>

            <Footer />
        </div>
    );
}
