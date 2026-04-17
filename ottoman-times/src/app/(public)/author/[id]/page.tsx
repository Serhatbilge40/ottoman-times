import Image from "next/image";
import { Header, Footer } from "@/components/layout";
import { ArticleGrid } from "@/components/article";
import { Twitter, Mail, Globe } from "lucide-react";
import type { Profile, ArticleWithAuthor } from "@/types/database";

// Mock data
const mockAuthor: Profile = {
    id: "1",
    full_name: "Ahmet Yılmaz",
    avatar_url: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
    bio: "Ahmet Yılmaz ist Chefredakteur bei Ottoman Times mit über 15 Jahren Erfahrung im Journalismus. Er spezialisiert sich auf Kulturgeschichte, Archäologie und die Bewahrung des osmanischen Erbes. Seine Arbeiten wurden in zahlreichen internationalen Publikationen veröffentlicht.",
    role: "editor",
    created_at: new Date().toISOString(),
};

const mockArticles: ArticleWithAuthor[] = [
    {
        id: "1",
        title: "Historische Entdeckung: Neue Funde im Topkapı-Palast",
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
        author: mockAuthor,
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
        title: "Osmanische Architektur: Die verborgenen Schätze Istanbuls",
        slug: "osmanische-architektur-istanbul",
        excerpt: "Eine Reise durch die architektonischen Meisterwerke der osmanischen Epoche.",
        content: "",
        featured_image_url: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=800&h=500&fit=crop",
        author_id: "1",
        category_id: "1",
        status: "published",
        is_featured: false,
        is_breaking: false,
        published_at: new Date(Date.now() - 86400000).toISOString(),
        scheduled_for: null,
        views_count: 987,
        seo_title: null,
        seo_description: null,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        author: mockAuthor,
        category: {
            id: "1",
            name: "Kultur",
            slug: "kultur",
            description: null,
            color: "#8B0000",
        },
    },
];

export default function AuthorPage() {
    return (
        <div className="min-h-screen bg-background ottoman-pattern">
            <Header />

            <main className="max-w-7xl mx-auto px-4 py-8">
                {/* Author Profile Header */}
                <header className="bg-white rounded-lg shadow-lg p-8 mb-10">
                    <div className="flex flex-col md:flex-row gap-8 items-start">
                        {/* Avatar */}
                        {mockAuthor.avatar_url && (
                            <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-ottoman-gold flex-shrink-0">
                                <Image
                                    src={mockAuthor.avatar_url}
                                    alt={mockAuthor.full_name || "Author"}
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        )}

                        {/* Info */}
                        <div className="flex-1">
                            <span className="text-sm text-ottoman-gold font-semibold uppercase tracking-wider">
                                {mockAuthor.role === "editor" ? "Redakteur" : mockAuthor.role === "admin" ? "Administrator" : "Reporter"}
                            </span>
                            <h1 className="font-serif text-3xl md:text-4xl font-bold mt-1 mb-4">
                                {mockAuthor.full_name}
                            </h1>
                            {mockAuthor.bio && (
                                <p className="text-muted-foreground leading-relaxed">
                                    {mockAuthor.bio}
                                </p>
                            )}

                            {/* Social Links */}
                            <div className="flex gap-3 mt-6">
                                <a
                                    href="#"
                                    className="p-2 bg-muted rounded-full hover:bg-ottoman-gold hover:text-white transition-colors"
                                    aria-label="Twitter"
                                >
                                    <Twitter size={18} />
                                </a>
                                <a
                                    href="#"
                                    className="p-2 bg-muted rounded-full hover:bg-ottoman-gold hover:text-white transition-colors"
                                    aria-label="Email"
                                >
                                    <Mail size={18} />
                                </a>
                                <a
                                    href="#"
                                    className="p-2 bg-muted rounded-full hover:bg-ottoman-gold hover:text-white transition-colors"
                                    aria-label="Website"
                                >
                                    <Globe size={18} />
                                </a>
                            </div>
                        </div>

                        {/* Stats */}
                        <div className="flex md:flex-col gap-6 md:gap-4 text-center">
                            <div>
                                <p className="text-3xl font-serif font-bold text-ottoman-red">
                                    {mockArticles.length}
                                </p>
                                <p className="text-sm text-muted-foreground">Artikel</p>
                            </div>
                            <div>
                                <p className="text-3xl font-serif font-bold text-ottoman-red">
                                    {mockArticles.reduce((sum, a) => sum + a.views_count, 0).toLocaleString()}
                                </p>
                                <p className="text-sm text-muted-foreground">Aufrufe</p>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Author Articles */}
                <section>
                    <h2 className="font-serif text-2xl font-bold mb-6">
                        Artikel von {mockAuthor.full_name}
                    </h2>
                    <ArticleGrid articles={mockArticles} columns={2} />
                </section>
            </main>

            <Footer />
        </div>
    );
}
