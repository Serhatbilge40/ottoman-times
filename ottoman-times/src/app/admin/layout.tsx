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
} from "lucide-react";
import { useState } from "react";

const navItems = [
    { name: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
    { name: "Artikel", href: "/admin/articles", icon: FileText },
    { name: "Medien", href: "/admin/media", icon: ImageIcon },
    { name: "Benutzer", href: "/admin/users", icon: Users },
    { name: "Einstellungen", href: "/admin/settings", icon: Settings },
];

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
                >
                    <Menu size={24} />
                </button>
            </header>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="lg:hidden fixed inset-0 z-50 bg-black/50" onClick={() => setMobileMenuOpen(false)}>
                    <nav className="w-64 h-full bg-white p-4" onClick={(e) => e.stopPropagation()}>
                        <div className="mb-6">
                            <Link href="/admin/dashboard" className="font-serif text-xl font-bold text-ottoman-red">
                                Admin Panel
                            </Link>
                        </div>
                        <ul className="space-y-1">
                            {navItems.map((item) => {
                                const isActive = pathname.startsWith(item.href);
                                return (
                                    <li key={item.href}>
                                        <Link
                                            href={item.href}
                                            onClick={() => setMobileMenuOpen(false)}
                                            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive
                                                    ? "bg-ottoman-red text-white"
                                                    : "hover:bg-muted"
                                                }`}
                                        >
                                            <item.icon size={20} />
                                            <span>{item.name}</span>
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>
                    </nav>
                </div>
            )}

            <div className="flex">
                {/* Desktop Sidebar */}
                <aside
                    className={`hidden lg:flex flex-col fixed left-0 top-0 h-screen bg-white border-r border-border transition-all duration-300 ${sidebarCollapsed ? "w-20" : "w-64"
                        }`}
                >
                    {/* Logo */}
                    <div className="p-4 border-b border-border flex items-center justify-between">
                        {!sidebarCollapsed && (
                            <Link
                                href="/admin/dashboard"
                                className="font-serif text-xl font-bold text-ottoman-red"
                            >
                                Admin Panel
                            </Link>
                        )}
                        <button
                            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                            className="p-2 hover:bg-muted rounded-lg transition-colors"
                        >
                            <ChevronLeft
                                size={20}
                                className={`transition-transform ${sidebarCollapsed ? "rotate-180" : ""}`}
                            />
                        </button>
                    </div>

                    {/* Navigation */}
                    <nav className="flex-1 p-4">
                        <ul className="space-y-1">
                            {navItems.map((item) => {
                                const isActive = pathname.startsWith(item.href);
                                return (
                                    <li key={item.href}>
                                        <Link
                                            href={item.href}
                                            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive
                                                    ? "bg-ottoman-red text-white"
                                                    : "hover:bg-muted"
                                                }`}
                                            title={sidebarCollapsed ? item.name : undefined}
                                        >
                                            <item.icon size={20} />
                                            {!sidebarCollapsed && <span>{item.name}</span>}
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>
                    </nav>

                    {/* Footer */}
                    <div className="p-4 border-t border-border">
                        <Link
                            href="/"
                            className={`flex items-center gap-3 px-4 py-3 rounded-lg text-muted-foreground hover:bg-muted transition-colors ${sidebarCollapsed ? "justify-center" : ""
                                }`}
                        >
                            <LogOut size={20} />
                            {!sidebarCollapsed && <span>Zur Website</span>}
                        </Link>
                    </div>
                </aside>

                {/* Main Content */}
                <main
                    className={`flex-1 transition-all duration-300 ${sidebarCollapsed ? "lg:ml-20" : "lg:ml-64"
                        }`}
                >
                    {children}
                </main>
            </div>
        </div>
    );
}
