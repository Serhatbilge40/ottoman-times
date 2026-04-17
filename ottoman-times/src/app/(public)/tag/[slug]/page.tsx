import Link from "next/link";
import { notFound } from "next/navigation";
import { getStore } from "@/lib/cms/store";
import { ArticleGrid } from "@/components/article/ArticleGrid";
import { Tag as TagIcon } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function TagPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const store = getStore();
    const tag = store.tags.find((t) => t.slug === slug);
    if (!tag) notFound();

    // Articles with this tag slug in title/excerpt as a loose match (in-memory store has no join table).
    const needle = tag.name.toLowerCase();
    const articles = store.articles.filter(
        (a) =>
            a.status === "published" &&
            (a.title.toLowerCase().includes(needle) || (a.excerpt ?? "").toLowerCase().includes(needle))
    );

    return (
        <div className="container mx-auto px-4 py-8 max-w-6xl">
            <nav className="mb-4 text-sm text-muted-foreground">
                <Link href="/" className="hover:text-ottoman-red">Home</Link>
                <span className="mx-2">/</span>
                <span>Tag</span>
            </nav>
            <header className="mb-6 flex items-center gap-3">
                <TagIcon className="text-ottoman-turquoise" />
                <h1 className="font-serif text-4xl font-bold text-ottoman-red">#{tag.name}</h1>
                <span className="text-sm text-muted-foreground">{articles.length} Artikel</span>
            </header>
            {articles.length > 0 ? (
                <ArticleGrid articles={articles} />
            ) : (
                <p className="text-muted-foreground">Noch keine Artikel zu diesem Tag.</p>
            )}
        </div>
    );
}
