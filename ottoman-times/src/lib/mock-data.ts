import type { ArticleWithAuthor, Category, Profile } from "@/types/database";

export const mockCategories: Category[] = [
    { id: "1", name: "Kultur", slug: "kultur", description: "Kunst, Geschichte und Gesellschaft", color: "#8B0000" },
    { id: "2", name: "Wirtschaft", slug: "wirtschaft", description: "Märkte, Handel und Finanzen", color: "#2C5F2D" },
    { id: "3", name: "Politik", slug: "politik", description: "Nationale und internationale Politik", color: "#008B8B" },
    { id: "4", name: "Sport", slug: "sport", description: "Aktuelle Sportnachrichten", color: "#E07020" },
    { id: "5", name: "International", slug: "international", description: "Weltgeschehen", color: "#8B0000" },
    { id: "6", name: "Meinung", slug: "meinung", description: "Kommentare und Analysen", color: "#6B4C9A" },
    { id: "7", name: "Wissenschaft", slug: "wissenschaft", description: "Forschung und Innovation", color: "#1B4D5C" },
    { id: "8", name: "Geschichte", slug: "geschichte", description: "Historische Perspektiven", color: "#DAA520" },
];

export const mockAuthors: Profile[] = [
    {
        id: "1",
        full_name: "Ahmet Yılmaz",
        avatar_url: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop",
        bio: "Senior Editor mit Fokus auf osmanische Geschichte und zeitgenössische Kultur. Über 15 Jahre journalistische Erfahrung.",
        role: "editor",
        created_at: "2020-01-15T10:00:00Z",
    },
    {
        id: "2",
        full_name: "Fatma Demir",
        avatar_url: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop",
        bio: "Wirtschafts- und Politikreporterin. Spezialisiert auf die MENA-Region.",
        role: "reporter",
        created_at: "2021-03-22T10:00:00Z",
    },
    {
        id: "3",
        full_name: "Mehmet Kaya",
        avatar_url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop",
        bio: "Wissenschafts- und Technologieautor.",
        role: "reporter",
        created_at: "2022-06-10T10:00:00Z",
    },
];

const now = Date.now();
const hour = 3_600_000;

const sampleContent = `<p>In einer bahnbrechenden Entdeckung haben Archäologen bei laufenden Restaurierungsarbeiten im historischen Topkapı-Palast eine Reihe bedeutender Artefakte zutage gefördert. Die Funde werfen neues Licht auf das Leben im Herzen des osmanischen Reiches.</p>
<h2>Ein Fenster in die Vergangenheit</h2>
<p>Die Entdeckung umfasst Manuskripte, Keramik und persönliche Gegenstände, die bisher unbekannte Kapitel des Hoflebens enthüllen. Besonders aufschlussreich sind handgeschriebene Dokumente, die Einblicke in Diplomatie, Verwaltung und Alltag bieten.</p>
<p>"Diese Funde könnten unser Verständnis der osmanischen Kultur grundlegend verändern", erklärte Prof. Dr. Ali Öztürk, Leiter des Forschungsteams. Die nächsten Schritte umfassen detaillierte Analysen sowie eine geplante öffentliche Ausstellung.</p>
<h2>Historische Bedeutung</h2>
<p>Der Topkapı-Palast diente über 400 Jahre als Zentrum der osmanischen Macht. Jeder neue Fund bringt uns näher an ein vollständigeres Bild dieser prägenden Epoche. Die Restaurierungsarbeiten werden voraussichtlich noch mehrere Jahre andauern.</p>`;

export const mockArticles: ArticleWithAuthor[] = [
    {
        id: "1",
        title: "Historische Entdeckung: Neue Funde im Topkapı-Palast enthüllen unbekannte Kapitel der osmanischen Geschichte",
        slug: "historische-entdeckung-topkapi",
        excerpt: "Archäologen haben bei Restaurierungsarbeiten im Topkapı-Palast bedeutende Artefakte entdeckt, die neue Einblicke in das tägliche Leben am osmanischen Hof gewähren.",
        content: sampleContent,
        featured_image_url: "https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?w=1200&h=600&fit=crop",
        author_id: "1",
        category_id: "1",
        status: "published",
        is_featured: true,
        is_breaking: false,
        published_at: new Date(now).toISOString(),
        scheduled_for: null,
        views_count: 1542,
        seo_title: null,
        seo_description: null,
        created_at: new Date(now).toISOString(),
        updated_at: new Date(now).toISOString(),
        author: mockAuthors[0],
        category: mockCategories[0],
    },
    {
        id: "2",
        title: "Wirtschaftsbeziehungen: Neue Handelsabkommen stärken regionale Kooperation",
        slug: "wirtschaftsbeziehungen-handelsabkommen",
        excerpt: "Die neuesten Entwicklungen in den bilateralen Handelsbeziehungen versprechen wirtschaftliches Wachstum und verstärkte Kooperation.",
        content: sampleContent,
        featured_image_url: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=500&fit=crop",
        author_id: "2",
        category_id: "2",
        status: "published",
        is_featured: false,
        is_breaking: false,
        published_at: new Date(now - 1 * hour).toISOString(),
        scheduled_for: null,
        views_count: 823,
        seo_title: null,
        seo_description: null,
        created_at: new Date(now - 1 * hour).toISOString(),
        updated_at: new Date(now - 1 * hour).toISOString(),
        author: mockAuthors[1],
        category: mockCategories[1],
    },
    {
        id: "3",
        title: "Politische Analyse: Die Zukunft der diplomatischen Beziehungen",
        slug: "politische-analyse-diplomatie",
        excerpt: "Experten analysieren die aktuellen Entwicklungen und ihre Auswirkungen auf die internationale Politik der kommenden Jahre.",
        content: sampleContent,
        featured_image_url: "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=800&h=500&fit=crop",
        author_id: "1",
        category_id: "3",
        status: "published",
        is_featured: false,
        is_breaking: true,
        published_at: new Date(now - 2 * hour).toISOString(),
        scheduled_for: null,
        views_count: 1205,
        seo_title: null,
        seo_description: null,
        created_at: new Date(now - 2 * hour).toISOString(),
        updated_at: new Date(now - 2 * hour).toISOString(),
        author: mockAuthors[0],
        category: mockCategories[2],
    },
    {
        id: "4",
        title: "Sportliche Höchstleistungen: Lokale Athleten bei internationalen Wettkämpfen",
        slug: "sportliche-hoechstleistungen",
        excerpt: "Unsere Sportler zeigen beeindruckende Leistungen auf der Weltbühne und schreiben neue Kapitel der Sportgeschichte.",
        content: sampleContent,
        featured_image_url: "https://images.unsplash.com/photo-1461896836934-ffe467d7d22e?w=800&h=500&fit=crop",
        author_id: "2",
        category_id: "4",
        status: "published",
        is_featured: false,
        is_breaking: false,
        published_at: new Date(now - 3 * hour).toISOString(),
        scheduled_for: null,
        views_count: 567,
        seo_title: null,
        seo_description: null,
        created_at: new Date(now - 3 * hour).toISOString(),
        updated_at: new Date(now - 3 * hour).toISOString(),
        author: mockAuthors[1],
        category: mockCategories[3],
    },
    {
        id: "5",
        title: "Internationale Kooperationen: Neue Partnerschaften angekündigt",
        slug: "internationale-kooperationen",
        excerpt: "Führende Nationen vereinbaren verstärkte Zusammenarbeit in Schlüsselbereichen wie Technologie, Bildung und Klimaschutz.",
        content: sampleContent,
        featured_image_url: "https://images.unsplash.com/photo-1526470608268-f674ce90ebd4?w=800&h=500&fit=crop",
        author_id: "1",
        category_id: "5",
        status: "published",
        is_featured: false,
        is_breaking: false,
        published_at: new Date(now - 4 * hour).toISOString(),
        scheduled_for: null,
        views_count: 934,
        seo_title: null,
        seo_description: null,
        created_at: new Date(now - 4 * hour).toISOString(),
        updated_at: new Date(now - 4 * hour).toISOString(),
        author: mockAuthors[0],
        category: mockCategories[4],
    },
    {
        id: "6",
        title: "Meinung: Die Bedeutung kultureller Vielfalt in der modernen Gesellschaft",
        slug: "meinung-kulturelle-vielfalt",
        excerpt: "Ein Kommentar über die Herausforderungen und Chancen kultureller Integration in einer vernetzten Welt.",
        content: sampleContent,
        featured_image_url: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&h=500&fit=crop",
        author_id: "2",
        category_id: "6",
        status: "published",
        is_featured: false,
        is_breaking: false,
        published_at: new Date(now - 5 * hour).toISOString(),
        scheduled_for: null,
        views_count: 412,
        seo_title: null,
        seo_description: null,
        created_at: new Date(now - 5 * hour).toISOString(),
        updated_at: new Date(now - 5 * hour).toISOString(),
        author: mockAuthors[1],
        category: mockCategories[5],
    },
    {
        id: "7",
        title: "Wissenschaft: Durchbruch bei nachhaltiger Energiegewinnung",
        slug: "wissenschaft-nachhaltige-energie",
        excerpt: "Forscher präsentieren eine neue Methode zur effizienten Nutzung erneuerbarer Energien.",
        content: sampleContent,
        featured_image_url: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&h=500&fit=crop",
        author_id: "3",
        category_id: "7",
        status: "published",
        is_featured: false,
        is_breaking: false,
        published_at: new Date(now - 6 * hour).toISOString(),
        scheduled_for: null,
        views_count: 689,
        seo_title: null,
        seo_description: null,
        created_at: new Date(now - 6 * hour).toISOString(),
        updated_at: new Date(now - 6 * hour).toISOString(),
        author: mockAuthors[2],
        category: mockCategories[6],
    },
    {
        id: "8",
        title: "Geschichte: Die Seidenstraße und ihre moderne Renaissance",
        slug: "geschichte-seidenstrasse",
        excerpt: "Von antiken Handelsrouten zu moderner Infrastruktur — die Seidenstraße verbindet auch heute Kontinente.",
        content: sampleContent,
        featured_image_url: "https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?w=800&h=500&fit=crop",
        author_id: "1",
        category_id: "8",
        status: "published",
        is_featured: false,
        is_breaking: false,
        published_at: new Date(now - 7 * hour).toISOString(),
        scheduled_for: null,
        views_count: 1089,
        seo_title: null,
        seo_description: null,
        created_at: new Date(now - 7 * hour).toISOString(),
        updated_at: new Date(now - 7 * hour).toISOString(),
        author: mockAuthors[0],
        category: mockCategories[7],
    },
];

export function getMockArticleBySlug(slug: string): ArticleWithAuthor | undefined {
    return mockArticles.find((a) => a.slug === slug);
}

export function getMockArticlesByCategorySlug(slug: string): ArticleWithAuthor[] {
    return mockArticles.filter((a) => a.category?.slug === slug);
}

export function getMockArticlesByAuthorId(id: string): ArticleWithAuthor[] {
    return mockArticles.filter((a) => a.author_id === id);
}

export function getMockAuthorById(id: string): Profile | undefined {
    return mockAuthors.find((a) => a.id === id);
}

export function getMockCategoryBySlug(slug: string): Category | undefined {
    return mockCategories.find((c) => c.slug === slug);
}

export function getMockRelatedArticles(
    article: ArticleWithAuthor,
    limit = 3
): ArticleWithAuthor[] {
    // Same category first, then fallbacks
    const sameCategory = mockArticles.filter(
        (a) => a.id !== article.id && a.category_id === article.category_id
    );
    const others = mockArticles.filter(
        (a) => a.id !== article.id && a.category_id !== article.category_id
    );
    return [...sameCategory, ...others].slice(0, limit);
}
