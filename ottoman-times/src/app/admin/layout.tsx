"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    LayoutDashboard,
    FileText,
    Image as ImageIcon,
    Users,
    Settings,
    LogOut,
    ChevronLeft,
    Menu,
    Tags,
    Folder,
    MessageSquare,
    Mail,
    BarChart3,
    History,
    ExternalLink,
} from "lucide-react";
import { useState } from "react";
import { signOutAction } from "./auth-actions";

const navGroups: { label: string; items: { name: string; href: string; icon: typeof FileText }[] }[] = [
    {
        label: "Übersicht",
        items: [
            { name: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
            { name: "Analytics", href: "/admin/analytics", icon: BarChart3 },
        ],
    },
    {
        label: "Inhalt",
        items: [
            { name: "Artikel", href: "/admin/articles", icon: FileText },
            { name: "Kategorien", href: "/admin/categories", icon: Folder },
            { name: "Tags", href: "/admin/tags", icon: Tags },
            { name: "Medien", href: "/admin/media", icon: ImageIcon },
            { name: "Revisionen", href: "/admin/revisions", icon: History },
        ],
    },
    {
        label: "Community",
        items: [
            { name: "Kommentare", href: "/admin/comments", icon: MessageSquare },
            { name: "Newsletter", href: "/admin/newsletter", icon: Mail },
            { name: "Benutzer", href: "/admin/users", icon: Users },
        ],
    },
    {
        label: "System",
        items: [{ name: "Einstellungen", href: "/admin/settings", icon: Settings }],
    },
];

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    // Login page uses its own layout (no sidebar).
    if (pathname === "/admin/login") {
        return <>{children}</>;
    }

    const renderNav = (onClick?: () => void, collapsed = false) => (
        <ul className="space-y-6">
            {navGroups.map((group) => (
                <li key={group.label}>
                    {!collapsed && (
                        <p className="mb-2 px-4 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                            {group.label}
                        </p>
                    )}
                    <ul className="space-y-1">
                        {group.items.map((item) => {
                            const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
                            return (
                                <li key={item.href}>
                                    <Link
                                        href={item.href}
                                        onClick={onClick}
                                        title={collapsed ? item.name : undefined}
                                        className={`flex items-center gap-3 px-4 py-2.5 rounded-lg transition-colors ${
                                            isActive
                                                ? "bg-ottoman-red text-white"
                                                : "hover:bg-muted text-foreground"
                                        } ${collapsed ? "justify-center" : ""}`}
                                    >
                                        <item.icon size={18} />
                                        {!collapsed && <span className="text-sm">{item.name}</span>}
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </li>
            ))}
        </ul>
    );

    return (
        <div className="min-h-screen bg-muted">
            {/* Mobile Header */}
            <header className="lg:hidden bg-ottoman-red text-white p-4 flex items-center justify-between">
                <Link href="/admin/dashboard" className="font-serif text-xl font-bold">
                    Ottoman Times
                </Link>
                <button
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    className="p-2 hover:bg-white/10 rounded-lg"
                    aria-label="Menü öffnen"
                >
                    <Menu size={24} />
                </button>
            </header>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div
                    className="lg:hidden fixed inset-0 z-50 bg-black/50"
                    onClick={() => setMobileMenuOpen(false)}
                >
                    <nav className="w-72 h-full bg-white p-4 overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                        <div className="mb-6">
                            <Link href="/admin/dashboard" className="font-serif text-xl font-bold text-ottoman-red">
                                Admin Panel
                            </Link>
                        </div>
                        {renderNav(() => setMobileMenuOpen(false))}
                    </nav>
                </div>
            )}

            <div className="flex">
                {/* Desktop Sidebar */}
                <aside
                    className={`hidden lg:flex flex-col fixed left-0 top-0 h-screen bg-white border-r border-border transition-all duration-300 z-40 ${
                        sidebarCollapsed ? "w-20" : "w-64"
                    }`}
                >
                    {/* Logo */}
                    <div className="p-4 border-b border-border flex items-center justify-between">
                        {!sidebarCollapsed && (
                            <Link
                                href="/admin/dashboard"
                                className="font-serif text-lg font-bold text-ottoman-red"
                            >
                                Admin Panel
                            </Link>
                        )}
                        <button
                            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                            className="p-2 hover:bg-muted rounded-lg transition-colors"
                            aria-label="Sidebar umschalten"
                        >
                            <ChevronLeft
                                size={18}
                                className={`transition-transform ${sidebarCollapsed ? "rotate-180" : ""}`}
                            />
                        </button>
                    </div>

                    {/* Navigation */}
                    <nav className="flex-1 p-4 overflow-y-auto">{renderNav(undefined, sidebarCollapsed)}</nav>

                    {/* Footer */}
                    <div className="p-4 border-t border-border space-y-1">
                        <Link
                            href="/"
                            target="_blank"
                            className={`flex items-center gap-3 px-4 py-2 rounded-lg text-sm text-muted-foreground hover:bg-muted transition-colors ${
                                sidebarCollapsed ? "justify-center" : ""
                            }`}
                            title={sidebarCollapsed ? "Zur Website" : undefined}
                        >
                            <ExternalLink size={16} />
                            {!sidebarCollapsed && <span>Zur Website</span>}
                        </Link>
                        <form action={signOutAction}>
                            <button
                                type="submit"
                                className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg text-sm text-muted-foreground hover:bg-muted transition-colors ${
                                    sidebarCollapsed ? "justify-center" : ""
                                }`}
                                title={sidebarCollapsed ? "Abmelden" : undefined}
                            >
                                <LogOut size={16} />
                                {!sidebarCollapsed && <span>Abmelden</span>}
                            </button>
                        </form>
                    </div>
                </aside>

                {/* Main Content */}
                <main
                    className={`flex-1 transition-all duration-300 min-h-screen ${
                        sidebarCollapsed ? "lg:ml-20" : "lg:ml-64"
                    }`}
                >
                    {children}
                </main>
            </div>
        </div>
    );
}
