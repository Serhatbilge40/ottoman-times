import Link from "next/link";
import {
    FileText,
    Eye,
    TrendingUp,
    Clock,
    Plus,
    ArrowUpRight,
} from "lucide-react";

// Mock statistics
const stats = [
    { name: "Veröffentlichte Artikel", value: "24", icon: FileText, change: "+3 diese Woche" },
    { name: "Entwürfe", value: "5", icon: Clock, change: "2 zur Überprüfung" },
    { name: "Aufrufe (Monat)", value: "12.450", icon: Eye, change: "+18%" },
    { name: "Engagement", value: "4.2%", icon: TrendingUp, change: "+0.5%" },
];

const recentArticles = [
    {
        id: "1",
        title: "Historische Entdeckung: Neue Funde im Topkapı-Palast",
        status: "published",
        views: 1542,
        date: "Heute, 14:30",
    },
    {
        id: "2",
        title: "Wirtschaftsbeziehungen: Neue Handelsabkommen",
        status: "published",
        views: 823,
        date: "Heute, 10:15",
    },
    {
        id: "3",
        title: "Politische Analyse: Die Zukunft der Diplomatie",
        status: "draft",
        views: 0,
        date: "Gestern, 18:45",
    },
    {
        id: "4",
        title: "Sportliche Höchstleistungen bei internationalen Wettkämpfen",
        status: "scheduled",
        views: 0,
        date: "Geplant: Morgen",
    },
];

const statusColors: Record<string, string> = {
    published: "bg-green-100 text-green-800",
    draft: "bg-yellow-100 text-yellow-800",
    scheduled: "bg-blue-100 text-blue-800",
};

const statusLabels: Record<string, string> = {
    published: "Veröffentlicht",
    draft: "Entwurf",
    scheduled: "Geplant",
};

export default function DashboardPage() {
    return (
        <div className="p-6 lg:p-8">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
                <div>
                    <h1 className="font-serif text-3xl font-bold">Dashboard</h1>
                    <p className="text-muted-foreground">
                        Willkommen zurück! Hier ist eine Übersicht Ihrer Aktivitäten.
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

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                {stats.map((stat) => (
                    <div
                        key={stat.name}
                        className="bg-white rounded-lg border border-border p-6"
                    >
                        <div className="flex items-center justify-between mb-4">
                            <span className="text-muted-foreground text-sm">{stat.name}</span>
                            <stat.icon className="text-ottoman-gold" size={20} />
                        </div>
                        <p className="text-3xl font-bold mb-1">{stat.value}</p>
                        <p className="text-sm text-muted-foreground">{stat.change}</p>
                    </div>
                ))}
            </div>

            {/* Recent Articles */}
            <div className="bg-white rounded-lg border border-border">
                <div className="p-6 border-b border-border flex items-center justify-between">
                    <h2 className="font-serif text-xl font-bold">Aktuelle Artikel</h2>
                    <Link
                        href="/admin/articles"
                        className="text-ottoman-red text-sm font-medium flex items-center gap-1 hover:underline"
                    >
                        Alle anzeigen
                        <ArrowUpRight size={14} />
                    </Link>
                </div>
                <div className="divide-y divide-border">
                    {recentArticles.map((article) => (
                        <div
                            key={article.id}
                            className="p-4 flex items-center justify-between hover:bg-muted/50 transition-colors"
                        >
                            <div className="flex-1 min-w-0">
                                <Link
                                    href={`/admin/articles/${article.id}/edit`}
                                    className="font-medium hover:text-ottoman-red transition-colors line-clamp-1"
                                >
                                    {article.title}
                                </Link>
                                <p className="text-sm text-muted-foreground">{article.date}</p>
                            </div>
                            <div className="flex items-center gap-4">
                                {article.views > 0 && (
                                    <span className="text-sm text-muted-foreground flex items-center gap-1">
                                        <Eye size={14} />
                                        {article.views.toLocaleString()}
                                    </span>
                                )}
                                <span
                                    className={`px-2 py-1 rounded text-xs font-medium ${statusColors[article.status]}`}
                                >
                                    {statusLabels[article.status]}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
                <Link
                    href="/admin/articles/new"
                    className="p-6 bg-ottoman-red text-white rounded-lg hover:bg-ottoman-red-dark transition-colors"
                >
                    <FileText className="mb-3" size={24} />
                    <h3 className="font-semibold mb-1">Artikel schreiben</h3>
                    <p className="text-white/80 text-sm">
                        Erstellen Sie einen neuen Artikel
                    </p>
                </Link>
                <Link
                    href="/admin/media"
                    className="p-6 bg-white border border-border rounded-lg hover:border-ottoman-gold transition-colors"
                >
                    <div className="text-ottoman-gold mb-3">
                        <Eye size={24} />
                    </div>
                    <h3 className="font-semibold mb-1">Medienbibliothek</h3>
                    <p className="text-muted-foreground text-sm">
                        Bilder und Dateien verwalten
                    </p>
                </Link>
                <Link
                    href="/"
                    className="p-6 bg-white border border-border rounded-lg hover:border-ottoman-gold transition-colors"
                >
                    <div className="text-ottoman-gold mb-3">
                        <ArrowUpRight size={24} />
                    </div>
                    <h3 className="font-semibold mb-1">Website ansehen</h3>
                    <p className="text-muted-foreground text-sm">
                        Öffnen Sie die Live-Website
                    </p>
                </Link>
            </div>
        </div>
    );
}
