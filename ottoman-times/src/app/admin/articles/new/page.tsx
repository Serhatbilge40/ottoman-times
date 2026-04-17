import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth/session";
import { getStore } from "@/lib/cms/store";
import { ArticleForm } from "@/components/admin/ArticleForm";

export const dynamic = "force-dynamic";

export default async function NewArticlePage() {
    const user = await getSessionUser();
    if (!user) redirect("/admin/login?redirect=/admin/articles/new");
    if (user.role === "reader") redirect("/admin/dashboard");

    const store = getStore();
    return <ArticleForm mode="create" categories={store.categories} authors={store.authors} />;
}
