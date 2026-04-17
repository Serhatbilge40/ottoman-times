import type { ArticleWithAuthor } from "@/types/database";
import {
    getMockArticleBySlug,
    getMockArticlesByCategorySlug,
    getMockArticlesByAuthorId,
    mockArticles,
} from "@/lib/mock-data";
import { isSupabaseConfigured } from "@/lib/supabase/is-configured";
import { createClient } from "@/lib/supabase/server";

const ARTICLE_SELECT = `
    *,
    author:profiles(id, full_name, avatar_url, bio),
    category:categories(id, slug, name_de, name_tr, name_en, color)
`;

export async function getPublishedArticles(limit = 20): Promise<ArticleWithAuthor[]> {
    if (!isSupabaseConfigured()) {
        return mockArticles
            .filter((a) => a.status === "published")
            .sort((a, b) => (b.published_at ?? "").localeCompare(a.published_at ?? ""))
            .slice(0, limit);
    }
    try {
        const supabase = await createClient();
        const { data, error } = await supabase
            .from("articles")
            .select(ARTICLE_SELECT)
            .eq("status", "published")
            .order("published_at", { ascending: false })
            .limit(limit);
        if (error) throw error;
        return (data as unknown as ArticleWithAuthor[]) ?? [];
    } catch (err) {
        console.warn("[data/articles] Supabase fetch failed, falling back to mock:", err);
        return mockArticles.filter((a) => a.status === "published").slice(0, limit);
    }
}

export async function getArticleBySlug(slug: string): Promise<ArticleWithAuthor | null> {
    if (!isSupabaseConfigured()) {
        return getMockArticleBySlug(slug) ?? null;
    }
    try {
        const supabase = await createClient();
        const { data, error } = await supabase
            .from("articles")
            .select(ARTICLE_SELECT)
            .eq("slug", slug)
            .maybeSingle();
        if (error) throw error;
        return (data as unknown as ArticleWithAuthor) ?? getMockArticleBySlug(slug) ?? null;
    } catch (err) {
        console.warn("[data/articles] fallback for slug", slug, err);
        return getMockArticleBySlug(slug) ?? null;
    }
}

export async function getArticlesByCategory(slug: string): Promise<ArticleWithAuthor[]> {
    if (!isSupabaseConfigured()) return getMockArticlesByCategorySlug(slug);
    try {
        const supabase = await createClient();
        const { data, error } = await supabase
            .from("articles")
            .select(ARTICLE_SELECT)
            .eq("status", "published")
            .eq("category.slug", slug)
            .order("published_at", { ascending: false });
        if (error) throw error;
        return (data as unknown as ArticleWithAuthor[]) ?? [];
    } catch (err) {
        console.warn("[data/articles] category fallback", err);
        return getMockArticlesByCategorySlug(slug);
    }
}

export async function getArticlesByAuthor(authorId: string): Promise<ArticleWithAuthor[]> {
    if (!isSupabaseConfigured()) return getMockArticlesByAuthorId(authorId);
    try {
        const supabase = await createClient();
        const { data, error } = await supabase
            .from("articles")
            .select(ARTICLE_SELECT)
            .eq("status", "published")
            .eq("author_id", authorId)
            .order("published_at", { ascending: false });
        if (error) throw error;
        return (data as unknown as ArticleWithAuthor[]) ?? [];
    } catch (err) {
        console.warn("[data/articles] author fallback", err);
        return getMockArticlesByAuthorId(authorId);
    }
}

export async function searchArticles(query: string): Promise<ArticleWithAuthor[]> {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    if (!isSupabaseConfigured()) {
        return mockArticles.filter(
            (a) =>
                a.status === "published" &&
                (a.title.toLowerCase().includes(q) ||
                    (a.excerpt ?? "").toLowerCase().includes(q) ||
                    (a.content ?? "").toLowerCase().includes(q))
        );
    }
    try {
        const supabase = await createClient();
        const { data, error } = await supabase
            .from("articles")
            .select(ARTICLE_SELECT)
            .eq("status", "published")
            .or(`title.ilike.%${q}%,excerpt.ilike.%${q}%`)
            .limit(50);
        if (error) throw error;
        return (data as unknown as ArticleWithAuthor[]) ?? [];
    } catch (err) {
        console.warn("[data/articles] search fallback", err);
        return [];
    }
}
