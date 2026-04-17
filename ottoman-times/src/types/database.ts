export type Json =
    | string
    | number
    | boolean
    | null
    | { [key: string]: Json | undefined }
    | Json[];

export interface Database {
    public: {
        Tables: {
            profiles: {
                Row: {
                    id: string;
                    full_name: string | null;
                    avatar_url: string | null;
                    bio: string | null;
                    role: "reporter" | "editor" | "admin";
                    created_at: string;
                };
                Insert: {
                    id: string;
                    full_name?: string | null;
                    avatar_url?: string | null;
                    bio?: string | null;
                    role?: "reporter" | "editor" | "admin";
                    created_at?: string;
                };
                Update: {
                    id?: string;
                    full_name?: string | null;
                    avatar_url?: string | null;
                    bio?: string | null;
                    role?: "reporter" | "editor" | "admin";
                    created_at?: string;
                };
            };
            categories: {
                Row: {
                    id: string;
                    name: string;
                    slug: string;
                    description: string | null;
                    color: string;
                };
                Insert: {
                    id?: string;
                    name: string;
                    slug: string;
                    description?: string | null;
                    color?: string;
                };
                Update: {
                    id?: string;
                    name?: string;
                    slug?: string;
                    description?: string | null;
                    color?: string;
                };
            };
            articles: {
                Row: {
                    id: string;
                    title: string;
                    slug: string;
                    excerpt: string | null;
                    content: string | null;
                    featured_image_url: string | null;
                    author_id: string | null;
                    category_id: string | null;
                    status: "draft" | "published" | "scheduled";
                    is_featured: boolean;
                    is_breaking: boolean;
                    published_at: string | null;
                    scheduled_for: string | null;
                    views_count: number;
                    seo_title: string | null;
                    seo_description: string | null;
                    created_at: string;
                    updated_at: string;
                };
                Insert: {
                    id?: string;
                    title: string;
                    slug: string;
                    excerpt?: string | null;
                    content?: string | null;
                    featured_image_url?: string | null;
                    author_id?: string | null;
                    category_id?: string | null;
                    status?: "draft" | "published" | "scheduled";
                    is_featured?: boolean;
                    is_breaking?: boolean;
                    published_at?: string | null;
                    scheduled_for?: string | null;
                    views_count?: number;
                    seo_title?: string | null;
                    seo_description?: string | null;
                    created_at?: string;
                    updated_at?: string;
                };
                Update: {
                    id?: string;
                    title?: string;
                    slug?: string;
                    excerpt?: string | null;
                    content?: string | null;
                    featured_image_url?: string | null;
                    author_id?: string | null;
                    category_id?: string | null;
                    status?: "draft" | "published" | "scheduled";
                    is_featured?: boolean;
                    is_breaking?: boolean;
                    published_at?: string | null;
                    scheduled_for?: string | null;
                    views_count?: number;
                    seo_title?: string | null;
                    seo_description?: string | null;
                    created_at?: string;
                    updated_at?: string;
                };
            };
            tags: {
                Row: {
                    id: string;
                    name: string;
                    slug: string;
                };
                Insert: {
                    id?: string;
                    name: string;
                    slug: string;
                };
                Update: {
                    id?: string;
                    name?: string;
                    slug?: string;
                };
            };
            article_tags: {
                Row: {
                    article_id: string;
                    tag_id: string;
                };
                Insert: {
                    article_id: string;
                    tag_id: string;
                };
                Update: {
                    article_id?: string;
                    tag_id?: string;
                };
            };
        };
        Views: {
            [_ in never]: never;
        };
        Functions: {
            [_ in never]: never;
        };
        Enums: {
            [_ in never]: never;
        };
    };
}

// Convenience types
export type Profile = Database["public"]["Tables"]["profiles"]["Row"];
export type Category = Database["public"]["Tables"]["categories"]["Row"];
export type Article = Database["public"]["Tables"]["articles"]["Row"];
export type Tag = Database["public"]["Tables"]["tags"]["Row"];

// Extended types with relations
export type ArticleWithAuthor = Article & {
    author: Profile | null;
    category: Category | null;
    tags?: Tag[];
};
