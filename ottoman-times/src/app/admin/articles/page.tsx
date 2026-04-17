"use client";

import { useState } from "react";
import Link from "next/link";
import {
    Plus,
    Search,
    Filter,
    MoreVertical,
    Edit,
    Trash2,
    Eye,
    Calendar,
} from "lucide-react";

const mockArticles = [
    {
        id: "1",
        title: "Historische Entdeckung: Neue Funde im Topkapı-Palast",
        category: "Kultur",
        author: "Ahmet Yılmaz",
        status: "published" as const,
        views: 1542,
        publishedAt: "06.01.2026, 14:30",
    },
    {
        id: "2",
        title: "Wirtschaftsbeziehungen: Neue Handelsabkommen stärken Kooperation",
        category: "Wirtschaft",
        author: "Fatma Demir",
        status: "published" as const,
        views: 823,
        publishedAt: "06.01.2026, 10:15",
    },
    {
        id: "3",
        title: "Politische Analyse: Die Zukunft der diplomatischen Beziehungen",
        category: "Politik",
        author: "Ahmet Yılmaz",
        status: "draft" as const,
        views: 0,
        publishedAt: null,
    },
    {
        id: "4",
        title: "Sportliche Höchstleistungen bei internationalen Wettkämpfen",
        category: "Sport",
        author: "Fatma Demir",
        status: "scheduled" as const,
        views: 0,
        publishedAt: "07.01.2026, 09:00",
    },
    {
        id: "5",
        title: "Internationale Beziehungen: Neue Kooperationen angekündigt",
        category: "International",
        author: "Ahmet Yılmaz",
        status: "published" as const,
        views: 934,
        publishedAt: "05.01.2026, 16:45",
    },
];

type ArticleStatus = "published" | "draft" | "scheduled";

const statusConfig: Record<ArticleStatus, { label: string; className: string }> = {
    published: { label: "Veröffentlicht", className: "bg-green-100 text-green-800" },
    draft: { label: "Entwurf", className: "bg-yellow-100 text-yellow-800" },
    scheduled: { label: "Geplant", className: "bg-blue-100 text-blue-800" },
};

export default function ArticlesPage() {
    const [searchQuery, setSearchQuery] = useState("");
    const [statusFilter, setStatusFilter] = useState<ArticleStatus | "all">("all");
    const [showDropdown, setShowDropdown] = useState<string | null>(null);

    const filteredArticles = mockArticles.filter((article) => {
        const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesStatus = statusFilter === "all" || article.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    return (
        <div className="p-6 lg:p-8">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
                <div>
                    <h1 className="font-serif text-3xl font-bold">Artikel</h1>
                    <p className="text-muted-foreground">
                        Verwalten Sie alle Ihre Artikel
                    </p>
                </div>
                <Link
                    href="/admin/articles/new"
                    className="btn-primary inline-flex items-center gap-2"
                >
                    <Plus size={18} />
                    Neuer Artikel
                </Link>
            </div>

            {/* Filters */}
            <div className="bg-white rounded-lg border border-border p-4 mb-6">
                <div className="flex flex-col sm:flex-row gap-4">
                    {/* Search */}
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Artikel suchen..."
                            className="w-full pl-10 pr-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ottoman-gold focus:border-transparent"
                        />
                    </div>

                    {/* Status Filter */}
                    <div className="flex items-center gap-2">
                        <Filter size={18} className="text-muted-foreground" />
                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value as ArticleStatus | "all")}
                            className="px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ottoman-gold focus:border-transparent"
                        >
                            <option value="all">Alle Status</option>
                            <option value="published">Veröffentlicht</option>
                            <option value="draft">Entwürfe</option>
                            <option value="scheduled">Geplant</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Articles Table */}
            <div className="bg-white rounded-lg border border-border overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-muted/50 border-b border-border">
                            <tr>
                                <th className="text-left px-6 py-3 text-sm font-semibold">Titel</th>
                                <th className="text-left px-6 py-3 text-sm font-semibold">Kategorie</th>
                                <th className="text-left px-6 py-3 text-sm font-semibold">Autor</th>
                                <th className="text-left px-6 py-3 text-sm font-semibold">Status</th>
                                <th className="text-left px-6 py-3 text-sm font-semibold">Aufrufe</th>
                                <th className="text-left px-6 py-3 text-sm font-semibold">Datum</th>
                                <th className="text-right px-6 py-3 text-sm font-semibold">Aktionen</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {filteredArticles.map((article) => (
                                <tr key={article.id} className="hover:bg-muted/30 transition-colors">
                                    <td className="px-6 py-4">
                                        <Link
                                            href={`/admin/articles/${article.id}/edit`}
                                            className="font-medium hover:text-ottoman-red transition-colors line-clamp-1"
                                        >
                                            {article.title}
                                        </Link>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-muted-foreground">
                                        {article.category}
                                    </td>
                                    <td className="px-6 py-4 text-sm text-muted-foreground">
                                        {article.author}
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 rounded text-xs font-medium ${statusConfig[article.status].className}`}>
                                            {statusConfig[article.status].label}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-muted-foreground">
                                        {article.views > 0 ? article.views.toLocaleString() : "-"}
                                    </td>
                                    <td className="px-6 py-4 text-sm text-muted-foreground">
                                        {article.publishedAt ? (
                                            <span className="flex items-center gap-1">
                                                <Calendar size={14} />
                                                {article.publishedAt}
                                            </span>
                                        ) : (
                                            "-"
                                        )}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="relative inline-block">
                                            <button
                                                onClick={() => setShowDropdown(showDropdown === article.id ? null : article.id)}
                                                className="p-2 hover:bg-muted rounded-lg transition-colors"
                                            >
                                                <MoreVertical size={16} />
                                            </button>
                                            {showDropdown === article.id && (
                                                <div className="absolute right-0 mt-1 w-40 bg-white border border-border rounded-lg shadow-lg z-10">
                                                    <Link
                                                        href={`/admin/articles/${article.id}/edit`}
                                                        className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-muted transition-colors"
                                                    >
                                                        <Edit size={14} />
                                                        Bearbeiten
                                                    </Link>
                                                    {article.status === "published" && (
                                                        <Link
                                                            href={`/article/${article.id}`}
                                                            className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-muted transition-colors"
                                                        >
                                                            <Eye size={14} />
                                                            Ansehen
                                                        </Link>
                                                    )}
                                                    <button
                                                        className="flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors w-full"
                                                    >
                                                        <Trash2 size={14} />
                                                        Löschen
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {filteredArticles.length === 0 && (
                    <div className="text-center py-12">
                        <p className="text-muted-foreground">Keine Artikel gefunden</p>
                    </div>
                )}
            </div>
        </div>
    );
}
