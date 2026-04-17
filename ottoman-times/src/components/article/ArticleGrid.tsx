import type { ArticleWithAuthor } from "@/types/database";
import { ArticleCard } from "./ArticleCard";

interface ArticleGridProps {
    articles: ArticleWithAuthor[];
    columns?: 2 | 3 | 4;
    variant?: "default" | "compact" | "horizontal";
}

export function ArticleGrid({
    articles,
    columns = 3,
    variant = "default",
}: ArticleGridProps) {
    const gridCols = {
        2: "md:grid-cols-2",
        3: "md:grid-cols-2 lg:grid-cols-3",
        4: "md:grid-cols-2 lg:grid-cols-4",
    };

    if (variant === "horizontal") {
        return (
            <div className="space-y-4">
                {articles.map((article) => (
                    <ArticleCard key={article.id} article={article} variant="horizontal" />
                ))}
            </div>
        );
    }

    return (
        <div className={`grid grid-cols-1 ${gridCols[columns]} gap-6`}>
            {articles.map((article) => (
                <ArticleCard key={article.id} article={article} variant={variant} />
            ))}
        </div>
    );
}
