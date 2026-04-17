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
"use client";

import { useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import {
    ArrowLeft,
    Save,
    Eye,
    Clock,
    Image as ImageIcon,
    X,
} from "lucide-react";

// Dynamically import Tiptap editor to avoid SSR issues
const TiptapEditor = dynamic(() => import("@/components/admin/TiptapEditor"), {
    ssr: false,
    loading: () => (
        <div className="border border-border rounded-lg p-8 text-center text-muted-foreground">
            Editor wird geladen...
        </div>
    ),
});

const categories = [
    { id: "1", name: "Politik", slug: "politik" },
    { id: "2", name: "Wirtschaft", slug: "wirtschaft" },
    { id: "3", name: "Kultur", slug: "kultur" },
    { id: "4", name: "International", slug: "international" },
    { id: "5", name: "Meinung", slug: "meinung" },
    { id: "6", name: "Sport", slug: "sport" },
];

export default function NewArticlePage() {
    const [title, setTitle] = useState("");
    const [excerpt, setExcerpt] = useState("");
    const [content, setContent] = useState("");
    const [categoryId, setCategoryId] = useState("");
    const [featuredImage, setFeaturedImage] = useState("");
    const [seoTitle, setSeoTitle] = useState("");
    const [seoDescription, setSeoDescription] = useState("");
    const [isBreaking, setIsBreaking] = useState(false);
    const [isFeatured, setIsFeatured] = useState(false);
    const [isSaving, setIsSaving] = useState(false);

    const handleSaveDraft = async () => {
        setIsSaving(true);
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1000));
        setIsSaving(false);
        alert("Entwurf gespeichert!");
    };

    const handlePublish = async () => {
        setIsSaving(true);
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1000));
        setIsSaving(false);
        alert("Artikel veröffentlicht!");
    };

    return (
        <div className="p-6 lg:p-8">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
                <div className="flex items-center gap-4">
                    <Link
                        href="/admin/articles"
                        className="p-2 hover:bg-muted rounded-lg transition-colors"
                    >
                        <ArrowLeft size={20} />
                    </Link>
                    <div>
                        <h1 className="font-serif text-2xl font-bold">Neuer Artikel</h1>
                        <p className="text-sm text-muted-foreground">
                            Erstellen Sie einen neuen Artikel
                        </p>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <button
                        onClick={handleSaveDraft}
                        disabled={isSaving}
                        className="btn-secondary flex items-center gap-2"
                    >
                        <Save size={16} />
                        Entwurf speichern
                    </button>
                    <button
                        onClick={handlePublish}
                        disabled={isSaving || !title}
                        className="btn-primary flex items-center gap-2"
                    >
                        <Eye size={16} />
                        Veröffentlichen
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Content */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Title */}
                    <div className="bg-white rounded-lg border border-border p-6">
                        <label className="block text-sm font-medium mb-2">Titel *</label>
                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="Geben Sie einen aussagekräftigen Titel ein..."
                            className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ottoman-gold focus:border-transparent text-xl font-serif"
                        />
                    </div>

                    {/* Excerpt */}
                    <div className="bg-white rounded-lg border border-border p-6">
                        <label className="block text-sm font-medium mb-2">Auszug</label>
                        <textarea
                            value={excerpt}
                            onChange={(e) => setExcerpt(e.target.value)}
                            placeholder="Eine kurze Zusammenfassung des Artikels..."
                            rows={3}
                            className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ottoman-gold focus:border-transparent resize-none"
                        />
                        <p className="text-xs text-muted-foreground mt-2">
                            {excerpt.length}/200 Zeichen
                        </p>
                    </div>

                    {/* Content Editor */}
                    <div className="bg-white rounded-lg border border-border p-6">
                        <label className="block text-sm font-medium mb-2">Inhalt</label>
                        <TiptapEditor content={content} onChange={setContent} />
                    </div>
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                    {/* Category */}
                    <div className="bg-white rounded-lg border border-border p-6">
                        <label className="block text-sm font-medium mb-2">Kategorie</label>
                        <select
                            value={categoryId}
                            onChange={(e) => setCategoryId(e.target.value)}
                            className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ottoman-gold focus:border-transparent"
                        >
                            <option value="">Kategorie wählen...</option>
                            {categories.map((cat) => (
                                <option key={cat.id} value={cat.id}>
                                    {cat.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Featured Image */}
                    <div className="bg-white rounded-lg border border-border p-6">
                        <label className="block text-sm font-medium mb-2">Beitragsbild</label>
                        {featuredImage ? (
                            <div className="relative">
                                <img
                                    src={featuredImage}
                                    alt="Featured"
                                    className="w-full aspect-video object-cover rounded-lg"
                                />
                                <button
                                    onClick={() => setFeaturedImage("")}
                                    className="absolute top-2 right-2 p-1 bg-white rounded-full shadow hover:bg-red-50"
                                >
                                    <X size={16} className="text-red-600" />
                                </button>
                            </div>
                        ) : (
                            <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                                <ImageIcon className="mx-auto mb-2 text-muted-foreground" size={32} />
                                <p className="text-sm text-muted-foreground mb-2">
                                    Bild hochladen oder URL eingeben
                                </p>
                                <input
                                    type="text"
                                    placeholder="Bild-URL..."
                                    className="w-full px-3 py-2 border border-border rounded text-sm focus:outline-none focus:ring-2 focus:ring-ottoman-gold"
                                    onBlur={(e) => setFeaturedImage(e.target.value)}
                                />
                            </div>
                        )}
                    </div>

                    {/* Article Flags */}
                    <div className="bg-white rounded-lg border border-border p-6">
                        <label className="block text-sm font-medium mb-4">Optionen</label>
                        <div className="space-y-3">
                            <label className="flex items-center gap-3 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={isFeatured}
                                    onChange={(e) => setIsFeatured(e.target.checked)}
                                    className="w-4 h-4 text-ottoman-red rounded focus:ring-ottoman-gold"
                                />
                                <span className="text-sm">Featured (Hauptartikel)</span>
                            </label>
                            <label className="flex items-center gap-3 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={isBreaking}
                                    onChange={(e) => setIsBreaking(e.target.checked)}
                                    className="w-4 h-4 text-ottoman-red rounded focus:ring-ottoman-gold"
                                />
                                <span className="text-sm">Breaking News</span>
                            </label>
                        </div>
                    </div>

                    {/* Schedule */}
                    <div className="bg-white rounded-lg border border-border p-6">
                        <label className="block text-sm font-medium mb-2">
                            <Clock size={14} className="inline mr-1" />
                            Veröffentlichung planen
                        </label>
                        <input
                            type="datetime-local"
                            className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ottoman-gold focus:border-transparent"
                        />
                    </div>

                    {/* SEO */}
                    <div className="bg-white rounded-lg border border-border p-6">
                        <h3 className="font-medium mb-4">SEO</h3>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm text-muted-foreground mb-1">
                                    SEO Titel
                                </label>
                                <input
                                    type="text"
                                    value={seoTitle}
                                    onChange={(e) => setSeoTitle(e.target.value)}
                                    placeholder={title || "Meta-Titel..."}
                                    className="w-full px-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ottoman-gold"
                                />
                            </div>
                            <div>
                                <label className="block text-sm text-muted-foreground mb-1">
                                    Meta-Beschreibung
                                </label>
                                <textarea
                                    value={seoDescription}
                                    onChange={(e) => setSeoDescription(e.target.value)}
                                    placeholder={excerpt || "Meta-Beschreibung..."}
                                    rows={3}
                                    className="w-full px-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ottoman-gold resize-none"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
