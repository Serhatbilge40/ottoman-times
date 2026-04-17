import type { Category, Profile } from "@/types/database";
import { mockCategories, mockAuthors, getMockAuthorById, getMockCategoryBySlug } from "@/lib/mock-data";
import { isSupabaseConfigured } from "@/lib/supabase/is-configured";
import { createClient } from "@/lib/supabase/server";

export type Author = Profile;

export async function getAllCategories(): Promise<Category[]> {
    if (!isSupabaseConfigured()) return mockCategories;
    try {
        const supabase = await createClient();
        const { data, error } = await supabase
            .from("categories")
            .select("*")
            .order("sort_order", { ascending: true });
        if (error) throw error;
        return (data as unknown as Category[]) ?? mockCategories;
    } catch (err) {
        console.warn("[data/categories] fallback", err);
        return mockCategories;
    }
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
    if (!isSupabaseConfigured()) return getMockCategoryBySlug(slug) ?? null;
    try {
        const supabase = await createClient();
        const { data, error } = await supabase
            .from("categories")
            .select("*")
            .eq("slug", slug)
            .maybeSingle();
        if (error) throw error;
        return (data as unknown as Category) ?? getMockCategoryBySlug(slug) ?? null;
    } catch (err) {
        console.warn("[data/categories] slug fallback", err);
        return getMockCategoryBySlug(slug) ?? null;
    }
}

export async function getAllAuthors(): Promise<Author[]> {
    if (!isSupabaseConfigured()) return mockAuthors;
    try {
        const supabase = await createClient();
        const { data, error } = await supabase
            .from("profiles")
            .select("*")
            .in("role", ["editor", "admin"]);
        if (error) throw error;
        return (data as unknown as Author[]) ?? mockAuthors;
    } catch (err) {
        console.warn("[data/authors] fallback", err);
        return mockAuthors;
    }
}

export async function getAuthorById(id: string): Promise<Author | null> {
    if (!isSupabaseConfigured()) return getMockAuthorById(id) ?? null;
    try {
        const supabase = await createClient();
        const { data, error } = await supabase
            .from("profiles")
            .select("*")
            .eq("id", id)
            .maybeSingle();
        if (error) throw error;
        return (data as unknown as Author) ?? getMockAuthorById(id) ?? null;
    } catch (err) {
        console.warn("[data/authors] id fallback", err);
        return getMockAuthorById(id) ?? null;
    }
}
