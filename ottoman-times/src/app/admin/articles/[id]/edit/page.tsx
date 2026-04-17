import { redirect, notFound } from "next/navigation";
import { getSessionUser } from "@/lib/auth/session";
import { getStore } from "@/lib/cms/store";
import { ArticleForm } from "@/components/admin/ArticleForm";
import type { ArticleWithAuthor } from "@/types/database";

export const dynamic = "force-dynamic";

export default async function EditArticlePage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const user = await getSessionUser();
    const { id } = await params;
    if (!user) redirect(`/admin/login?redirect=/admin/articles/${id}/edit`);
    if (user.role === "reader") redirect("/admin/dashboard");

    const store = getStore();
    const article = store.articles.find((a) => a.id === id);
    if (!article) notFound();

    return (
        <ArticleForm
            mode="edit"
            article={article as ArticleWithAuthor & Record<string, unknown>}
            categories={store.categories}
            authors={store.authors}
        />
    );
}
