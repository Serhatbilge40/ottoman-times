import { Header, Footer } from "@/components/layout";
import { ArticleGrid } from "@/components/article";
import type { ArticleWithAuthor, Category } from "@/types/database";

// Mock data
const mockCategory: Category = {
    id: "1",
    name: "Kultur",
    slug: "kultur",
    description: "Nachrichten und Berichte über Kultur, Geschichte und Gesellschaft",
    color: "#8B0000",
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
        author: {
            id: "1",
            full_name: "Ahmet Yılmaz",
            avatar_url: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
            bio: null,
            role: "editor",
            created_at: new Date().toISOString(),
        },
        category: mockCategory,
    },
    {
        id: "2",
        title: "Osmanische Architektur: Die verborgenen Schätze Istanbuls",
        slug: "osmanische-architektur-istanbul",
        excerpt: "Eine Reise durch die architektonischen Meisterwerke der osmanischen Epoche.",
        content: "",
        featured_image_url: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=800&h=500&fit=crop",
        author_id: "2",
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
        author: {
            id: "2",
            full_name: "Fatma Demir",
            avatar_url: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
            bio: null,
            role: "reporter",
            created_at: new Date().toISOString(),
        },
        category: mockCategory,
    },
    {
        id: "3",
        title: "Kulturelles Erbe: Traditionelle Handwerkskunst im Wandel",
        slug: "kulturelles-erbe-handwerkskunst",
        excerpt: "Wie historische Handwerkstechniken in die moderne Zeit übertragen werden.",
        content: "",
        featured_image_url: "https://images.unsplash.com/photo-1589561454226-796a8aa89b05?w=800&h=500&fit=crop",
        author_id: "1",
        category_id: "1",
        status: "published",
        is_featured: false,
        is_breaking: false,
        published_at: new Date(Date.now() - 172800000).toISOString(),
        scheduled_for: null,
        views_count: 654,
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
        category: mockCategory,
    },
];

export default function CategoryPage() {
    return (
        <div className="min-h-screen bg-background ottoman-pattern">
            <Header />

            <main className="max-w-7xl mx-auto px-4 py-8">
                {/* Category Header */}
                <header className="mb-10">
                    <div className="inline-block">
                        <span
                            className="inline-block w-12 h-1 rounded mb-4"
                            style={{ backgroundColor: mockCategory.color }}
                        />
                    </div>
                    <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">
                        {mockCategory.name}
                    </h1>
                    {mockCategory.description && (
                        <p className="text-lg text-muted-foreground max-w-2xl">
                            {mockCategory.description}
                        </p>
                    )}
                </header>

                {/* Articles Grid */}
                <ArticleGrid articles={mockArticles} columns={3} />

                {/* Load More */}
                <div className="text-center mt-12">
                    <button className="btn-secondary">
                        Weitere Artikel laden
                    </button>
                </div>
            </main>

            <Footer />
        </div>
    );
}
