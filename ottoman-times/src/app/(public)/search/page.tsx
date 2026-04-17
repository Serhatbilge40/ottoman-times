import { Header, Footer } from "@/components/layout";
import Image from "next/image";
import Link from "next/link";
import { Search, Filter, Calendar, ChevronDown, X } from "lucide-react";
import { ArticleCard } from "@/components/article";
import type { ArticleWithAuthor } from "@/types/database";

// Mock search results
const mockSearchResults: ArticleWithAuthor[] = [
    {
        id: "1",
        title: "Historische Entdeckung: Neue Funde im Topkapı-Palast enthüllen unbekannte Kapitel",
        slug: "historische-entdeckung-topkapi",
        excerpt: "Archäologen haben bei Restaurierungsarbeiten bedeutende Artefakte entdeckt.",
        content: "",
        featured_image_url: "https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?w=800&h=500&fit=crop",
        author_id: "1",
        category_id: "1",
        status: "published",
        is_featured: false,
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
    },
    {
        id: "2",
        title: "Wirtschaftsbeziehungen: Neue Handelsabkommen stärken regionale Kooperation",
        slug: "wirtschaftsbeziehungen-handelsabkommen",
        excerpt: "Die neuesten Entwicklungen in den bilateralen Handelsbeziehungen.",
        content: "",
        featured_image_url: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=500&fit=crop",
        author_id: "2",
        category_id: "2",
        status: "published",
        is_featured: false,
        is_breaking: false,
        published_at: new Date(Date.now() - 86400000).toISOString(),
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
        excerpt: "Experten analysieren die aktuellen Entwicklungen.",
        content: "",
        featured_image_url: "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=800&h=500&fit=crop",
        author_id: "1",
        category_id: "3",
        status: "published",
        is_featured: false,
        is_breaking: false,
        published_at: new Date(Date.now() - 172800000).toISOString(),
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
];

const categories = [
    { id: "all", name: "Alle" },
    { id: "politik", name: "Politik" },
    { id: "wirtschaft", name: "Wirtschaft" },
    { id: "kultur", name: "Kultur" },
    { id: "welt", name: "Welt" },
    { id: "wissenschaft", name: "Wissenschaft" },
    { id: "meinung", name: "Meinung" },
];

const dateFilters = [
    { id: "all", name: "Alle Zeiträume" },
    { id: "today", name: "Heute" },
    { id: "week", name: "Diese Woche" },
    { id: "month", name: "Diesen Monat" },
    { id: "year", name: "Dieses Jahr" },
];

const sortOptions = [
    { id: "relevance", name: "Relevanz" },
    { id: "newest", name: "Neueste zuerst" },
    { id: "oldest", name: "Älteste zuerst" },
    { id: "popular", name: "Beliebteste" },
];

interface SearchPageProps {
    searchParams: Promise<{ q?: string; category?: string; date?: string; sort?: string }>;
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
    const params = await searchParams;
    const query = params.q || "";
    const selectedCategory = params.category || "all";
    const selectedDate = params.date || "all";
    const selectedSort = params.sort || "relevance";

    // In a real app, this would filter based on query
    const results = query ? mockSearchResults : [];

    return (
        <div className="min-h-screen bg-background ottoman-pattern">
            <Header />

            <main className="max-w-7xl mx-auto px-4 py-8">
                {/* Search Header */}
                <div className="mb-8">
                    <h1 className="font-serif text-3xl font-bold mb-2">Suche</h1>
                    <p className="text-muted-foreground">
                        Durchsuchen Sie unser Archiv mit über 10.000 Artikeln
                    </p>
                </div>

                {/* Search Form */}
                <div className="bg-white rounded-xl border border-border shadow-sm p-6 mb-8">
                    <form className="space-y-4">
                        {/* Main Search Input */}
                        <div className="relative">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
                            <input
                                type="text"
                                name="q"
                                defaultValue={query}
                                placeholder="Artikel, Themen, Autoren oder Schlagwörter suchen..."
                                className="w-full pl-12 pr-4 py-4 text-lg border-2 border-border rounded-lg focus:outline-none focus:border-ottoman-gold transition-colors"
                            />
                            <button
                                type="submit"
                                className="absolute right-2 top-1/2 -translate-y-1/2 btn-primary"
                            >
                                Suchen
                            </button>
                        </div>

                        {/* Filters Row */}
                        <div className="flex flex-wrap gap-3 pt-2">
                            {/* Category Filter */}
                            <div className="relative">
                                <select
                                    name="category"
                                    defaultValue={selectedCategory}
                                    className="appearance-none pl-4 pr-10 py-2.5 border border-border rounded-lg bg-white text-sm font-medium focus:outline-none focus:border-ottoman-gold cursor-pointer"
                                >
                                    {categories.map((cat) => (
                                        <option key={cat.id} value={cat.id}>
                                            {cat.name}
                                        </option>
                                    ))}
                                </select>
                                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" size={16} />
                            </div>

                            {/* Date Filter */}
                            <div className="relative">
                                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
                                <select
                                    name="date"
                                    defaultValue={selectedDate}
                                    className="appearance-none pl-10 pr-10 py-2.5 border border-border rounded-lg bg-white text-sm font-medium focus:outline-none focus:border-ottoman-gold cursor-pointer"
                                >
                                    {dateFilters.map((filter) => (
                                        <option key={filter.id} value={filter.id}>
                                            {filter.name}
                                        </option>
                                    ))}
                                </select>
                                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" size={16} />
                            </div>

                            {/* Sort Filter */}
                            <div className="relative">
                                <select
                                    name="sort"
                                    defaultValue={selectedSort}
                                    className="appearance-none pl-4 pr-10 py-2.5 border border-border rounded-lg bg-white text-sm font-medium focus:outline-none focus:border-ottoman-gold cursor-pointer"
                                >
                                    {sortOptions.map((option) => (
                                        <option key={option.id} value={option.id}>
                                            {option.name}
                                        </option>
                                    ))}
                                </select>
                                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" size={16} />
                            </div>

                            {/* Advanced Search Link */}
                            <button
                                type="button"
                                className="flex items-center gap-2 px-4 py-2.5 text-sm text-ottoman-turquoise hover:underline"
                            >
                                <Filter size={16} />
                                Erweiterte Suche
                            </button>
                        </div>
                    </form>
                </div>

                {/* Active Filters */}
                {(selectedCategory !== "all" || selectedDate !== "all") && (
                    <div className="flex flex-wrap gap-2 mb-6">
                        <span className="text-sm text-muted-foreground">Aktive Filter:</span>
                        {selectedCategory !== "all" && (
                            <Link
                                href={`/search?q=${query}&date=${selectedDate}&sort=${selectedSort}`}
                                className="inline-flex items-center gap-1 px-3 py-1 bg-ottoman-gold/20 text-ottoman-red text-sm rounded-full hover:bg-ottoman-gold/30 transition-colors"
                            >
                                {categories.find(c => c.id === selectedCategory)?.name}
                                <X size={14} />
                            </Link>
                        )}
                        {selectedDate !== "all" && (
                            <Link
                                href={`/search?q=${query}&category=${selectedCategory}&sort=${selectedSort}`}
                                className="inline-flex items-center gap-1 px-3 py-1 bg-ottoman-gold/20 text-ottoman-red text-sm rounded-full hover:bg-ottoman-gold/30 transition-colors"
                            >
                                {dateFilters.find(d => d.id === selectedDate)?.name}
                                <X size={14} />
                            </Link>
                        )}
                        <Link
                            href={`/search?q=${query}`}
                            className="text-sm text-ottoman-turquoise hover:underline ml-2"
                        >
                            Alle Filter zurücksetzen
                        </Link>
                    </div>
                )}

                {/* Results */}
                {query ? (
                    <>
                        {/* Results Header */}
                        <div className="flex items-center justify-between mb-6">
                            <p className="text-muted-foreground">
                                <span className="font-semibold text-foreground">{results.length}</span> Ergebnisse für{" "}
                                <span className="font-semibold text-foreground">„{query}"</span>
                            </p>
                        </div>

                        {results.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {results.map((article) => (
                                    <ArticleCard key={article.id} article={article} />
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-16">
                                <div className="text-6xl mb-4">🔍</div>
                                <h2 className="font-serif text-2xl font-bold mb-2">
                                    Keine Ergebnisse gefunden
                                </h2>
                                <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                                    Leider konnten wir keine Artikel zu Ihrer Suche finden.
                                    Versuchen Sie es mit anderen Suchbegriffen oder Filtern.
                                </p>
                                <Link href="/" className="btn-primary">
                                    Zur Startseite
                                </Link>
                            </div>
                        )}

                        {/* Pagination */}
                        {results.length > 0 && (
                            <div className="flex justify-center gap-2 mt-12">
                                <button className="px-4 py-2 border border-border rounded-lg text-sm font-medium hover:bg-muted transition-colors" disabled>
                                    Zurück
                                </button>
                                <button className="px-4 py-2 bg-ottoman-red text-white rounded-lg text-sm font-medium">
                                    1
                                </button>
                                <button className="px-4 py-2 border border-border rounded-lg text-sm font-medium hover:bg-muted transition-colors">
                                    2
                                </button>
                                <button className="px-4 py-2 border border-border rounded-lg text-sm font-medium hover:bg-muted transition-colors">
                                    3
                                </button>
                                <button className="px-4 py-2 border border-border rounded-lg text-sm font-medium hover:bg-muted transition-colors">
                                    Weiter
                                </button>
                            </div>
                        )}
                    </>
                ) : (
                    /* Empty State - No Query */
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Trending Searches */}
                        <div className="lg:col-span-2">
                            <h2 className="font-serif text-xl font-bold mb-4">Beliebte Suchbegriffe</h2>
                            <div className="flex flex-wrap gap-2">
                                {["Topkapı", "Wirtschaft 2026", "Kulturerbe", "Mittelmeer", "Diplomatische Beziehungen", "Archäologie", "Istanbul", "Handelspolitik"].map((term) => (
                                    <Link
                                        key={term}
                                        href={`/search?q=${encodeURIComponent(term)}`}
                                        className="px-4 py-2 bg-white border border-border rounded-full text-sm hover:border-ottoman-gold hover:bg-ottoman-gold/5 transition-colors"
                                    >
                                        {term}
                                    </Link>
                                ))}
                            </div>

                            {/* Recent Articles */}
                            <h2 className="font-serif text-xl font-bold mt-10 mb-4">Neueste Artikel</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {mockSearchResults.slice(0, 4).map((article) => (
                                    <ArticleCard key={article.id} article={article} variant="horizontal" />
                                ))}
                            </div>
                        </div>

                        {/* Sidebar */}
                        <div className="space-y-6">
                            {/* Browse Categories */}
                            <div className="bg-white rounded-lg border border-border p-6">
                                <h3 className="font-serif text-lg font-bold mb-4">Kategorien durchsuchen</h3>
                                <div className="space-y-2">
                                    {categories.slice(1).map((cat) => (
                                        <Link
                                            key={cat.id}
                                            href={`/category/${cat.id}`}
                                            className="flex items-center justify-between px-3 py-2 rounded-lg hover:bg-muted transition-colors"
                                        >
                                            <span className="font-medium">{cat.name}</span>
                                            <ChevronDown className="-rotate-90" size={16} />
                                        </Link>
                                    ))}
                                </div>
                            </div>

                            {/* Newsletter */}
                            <div className="bg-ottoman-red text-white rounded-lg p-6">
                                <h3 className="font-serif text-lg font-bold mb-2">Newsletter</h3>
                                <p className="text-white/80 text-sm mb-4">
                                    Erhalten Sie täglich die wichtigsten Nachrichten.
                                </p>
                                <input
                                    type="email"
                                    placeholder="E-Mail-Adresse"
                                    className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder:text-white/50 text-sm mb-3"
                                />
                                <button className="w-full btn-gold text-sm">
                                    Abonnieren
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </main>

            <Footer />
        </div>
    );
}
