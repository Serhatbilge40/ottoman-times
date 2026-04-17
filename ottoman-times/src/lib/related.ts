import type { ArticleWithAuthor } from "@/types/database";

/**
 * Compute a simple similarity score between two articles.
 * Weight order: same category > same author > title/excerpt keyword overlap > recency.
 */
function tokenize(text: string): Set<string> {
    return new Set(
        text
            .toLowerCase()
            .replace(/[^\p{L}\p{N}\s]/gu, " ")
            .split(/\s+/)
            .filter((w) => w.length > 3)
    );
}

function jaccard(a: Set<string>, b: Set<string>): number {
    if (a.size === 0 || b.size === 0) return 0;
    let inter = 0;
    for (const w of a) if (b.has(w)) inter++;
    return inter / (a.size + b.size - inter);
}

export function scoreArticle(target: ArticleWithAuthor, candidate: ArticleWithAuthor): number {
    if (target.id === candidate.id) return -Infinity;
    let score = 0;
    if (target.category_id && target.category_id === candidate.category_id) score += 4;
    if (target.author_id && target.author_id === candidate.author_id) score += 1.5;

    const targetText = `${target.title} ${target.excerpt ?? ""}`;
    const candidateText = `${candidate.title} ${candidate.excerpt ?? ""}`;
    score += jaccard(tokenize(targetText), tokenize(candidateText)) * 5;

    // Recency boost (within last 30 days)
    const pub = candidate.published_at ? new Date(candidate.published_at).getTime() : 0;
    const ageDays = pub ? (Date.now() - pub) / 86_400_000 : 999;
    if (ageDays < 30) score += Math.max(0, 1 - ageDays / 30);

    // Featured / breaking tie-breakers
    if (candidate.is_featured) score += 0.3;
    if (candidate.is_breaking) score += 0.2;

    return score;
}

export function getRelatedArticles(
    target: ArticleWithAuthor,
    pool: ArticleWithAuthor[],
    limit = 3
): ArticleWithAuthor[] {
    return pool
        .filter((a) => a.id !== target.id && a.status === "published")
        .map((a) => ({ article: a, score: scoreArticle(target, a) }))
        .sort((a, b) => b.score - a.score)
        .slice(0, limit)
        .map((x) => x.article);
}
