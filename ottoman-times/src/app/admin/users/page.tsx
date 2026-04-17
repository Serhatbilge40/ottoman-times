import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth/session";
import { getStore } from "@/lib/cms/store";
import { updateUserRoleAction } from "../actions";
import { Shield, User } from "lucide-react";

export const dynamic = "force-dynamic";

const ROLES: Array<"reporter" | "editor" | "admin"> = ["reporter", "editor", "admin"];

export default async function UsersPage() {
    const user = await getSessionUser();
    if (!user) redirect("/admin/login?redirect=/admin/users");
    if (user.role !== "admin") redirect("/admin/dashboard");

    const store = getStore();

    return (
        <div className="p-6 lg:p-8 max-w-5xl mx-auto">
            <h1 className="font-serif text-3xl font-bold text-ottoman-red mb-2">Nutzer & Rollen</h1>
            <p className="text-sm text-muted-foreground mb-6">Nur Administrator:innen können Rollen ändern.</p>

            <div className="rounded-lg border border-border bg-white overflow-hidden">
                <table className="w-full text-sm">
                    <thead className="bg-muted text-left">
                        <tr>
                            <th className="px-4 py-3">Nutzer</th>
                            <th className="px-4 py-3 hidden md:table-cell">Bio</th>
                            <th className="px-4 py-3">Rolle</th>
                            <th className="px-4 py-3 text-right">Ändern</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                        {store.authors.map((a) => (
                            <tr key={a.id}>
                                <td className="px-4 py-3">
                                    <div className="flex items-center gap-2">
                                        {a.avatar_url ? (
                                            // eslint-disable-next-line @next/next/no-img-element
                                            <img src={a.avatar_url} alt="" className="h-8 w-8 rounded-full object-cover" />
                                        ) : (
                                            <User className="h-8 w-8 rounded-full bg-muted p-1.5" />
                                        )}
                                        <span className="font-medium">{a.full_name}</span>
                                    </div>
                                </td>
                                <td className="px-4 py-3 text-xs text-muted-foreground max-w-md truncate hidden md:table-cell">{a.bio ?? "—"}</td>
                                <td className="px-4 py-3">
                                    <RoleBadge role={a.role} />
                                </td>
                                <td className="px-4 py-3">
                                    <div className="flex flex-wrap justify-end gap-1">
                                        {ROLES.filter((r) => r !== a.role).map((r) => (
                                            <form key={r} action={updateUserRoleAction.bind(null, a.id, r)}>
                                                <button className="rounded border border-border px-2 py-0.5 text-xs hover:bg-muted">
                                                    → {r}
                                                </button>
                                            </form>
                                        ))}
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

function RoleBadge({ role }: { role: string }) {
    const map: Record<string, string> = {
        admin: "bg-ottoman-red/15 text-ottoman-red",
        editor: "bg-ottoman-turquoise/15 text-ottoman-turquoise",
        reporter: "bg-ottoman-gold/20 text-[#8a6a12]",
    };
    return (
        <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold ${map[role] ?? "bg-muted"}`}>
            <Shield size={12} />
            {role}
        </span>
    );
}
"use client";

import { useState } from "react";
import Image from "next/image";
import {
    UserPlus,
    Search,
    MoreVertical,
    Shield,
    Edit,
    Trash2,
    Mail,
} from "lucide-react";

interface User {
    id: string;
    fullName: string;
    email: string;
    avatarUrl: string;
    role: "reporter" | "editor" | "admin";
    articlesCount: number;
    lastActive: string;
}

const mockUsers: User[] = [
    {
        id: "1",
        fullName: "Ahmet Yılmaz",
        email: "ahmet@ottomantimes.com",
        avatarUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
        role: "admin",
        articlesCount: 45,
        lastActive: "Gerade eben",
    },
    {
        id: "2",
        fullName: "Fatma Demir",
        email: "fatma@ottomantimes.com",
        avatarUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
        role: "editor",
        articlesCount: 32,
        lastActive: "Vor 2 Stunden",
    },
    {
        id: "3",
        fullName: "Mehmet Özkan",
        email: "mehmet@ottomantimes.com",
        avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
        role: "reporter",
        articlesCount: 18,
        lastActive: "Vor 1 Tag",
    },
    {
        id: "4",
        fullName: "Ayşe Kaya",
        email: "ayse@ottomantimes.com",
        avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
        role: "reporter",
        articlesCount: 12,
        lastActive: "Vor 3 Tagen",
    },
];

const roleConfig = {
    admin: { label: "Administrator", className: "bg-purple-100 text-purple-800", icon: Shield },
    editor: { label: "Redakteur", className: "bg-blue-100 text-blue-800", icon: Edit },
    reporter: { label: "Reporter", className: "bg-green-100 text-green-800", icon: Mail },
};

export default function UsersPage() {
    const [users] = useState<User[]>(mockUsers);
    const [searchQuery, setSearchQuery] = useState("");
    const [showDropdown, setShowDropdown] = useState<string | null>(null);
    const [showInviteModal, setShowInviteModal] = useState(false);

    const filteredUsers = users.filter(
        (user) =>
            user.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
            user.email.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="p-6 lg:p-8">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
                <div>
                    <h1 className="font-serif text-3xl font-bold">Benutzer</h1>
                    <p className="text-muted-foreground">
                        Verwalten Sie Redakteure und Reporter
                    </p>
                </div>
                <button
                    onClick={() => setShowInviteModal(true)}
                    className="btn-primary inline-flex items-center gap-2"
                >
                    <UserPlus size={18} />
                    Benutzer einladen
                </button>
            </div>

            {/* Search */}
            <div className="bg-white rounded-lg border border-border p-4 mb-6">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Benutzer suchen..."
                        className="w-full pl-10 pr-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ottoman-gold focus:border-transparent"
                    />
                </div>
            </div>

            {/* Users Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredUsers.map((user) => {
                    const RoleIcon = roleConfig[user.role].icon;
                    return (
                        <div
                            key={user.id}
                            className="bg-white rounded-lg border border-border p-6 hover:border-ottoman-gold transition-colors"
                        >
                            <div className="flex items-start justify-between mb-4">
                                <div className="flex items-center gap-4">
                                    <div className="relative w-14 h-14 rounded-full overflow-hidden">
                                        <Image
                                            src={user.avatarUrl}
                                            alt={user.fullName}
                                            fill
                                            className="object-cover"
                                        />
                                    </div>
                                    <div>
                                        <h3 className="font-medium">{user.fullName}</h3>
                                        <p className="text-sm text-muted-foreground">{user.email}</p>
                                    </div>
                                </div>
                                <div className="relative">
                                    <button
                                        onClick={() => setShowDropdown(showDropdown === user.id ? null : user.id)}
                                        className="p-2 hover:bg-muted rounded-lg transition-colors"
                                    >
                                        <MoreVertical size={16} />
                                    </button>
                                    {showDropdown === user.id && (
                                        <div className="absolute right-0 mt-1 w-40 bg-white border border-border rounded-lg shadow-lg z-10">
                                            <button className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-muted transition-colors w-full">
                                                <Edit size={14} />
                                                Bearbeiten
                                            </button>
                                            <button className="flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors w-full">
                                                <Trash2 size={14} />
                                                Entfernen
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="flex items-center gap-2 mb-4">
                                <span className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium ${roleConfig[user.role].className}`}>
                                    <RoleIcon size={12} />
                                    {roleConfig[user.role].label}
                                </span>
                            </div>

                            <div className="flex items-center justify-between text-sm text-muted-foreground">
                                <span>{user.articlesCount} Artikel</span>
                                <span>{user.lastActive}</span>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Invite Modal */}
            {showInviteModal && (
                <div
                    className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
                    onClick={() => setShowInviteModal(false)}
                >
                    <div
                        className="bg-white rounded-lg max-w-md w-full p-6"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <h2 className="font-serif text-xl font-bold mb-4">
                            Neuen Benutzer einladen
                        </h2>
                        <form className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">E-Mail</label>
                                <input
                                    type="email"
                                    placeholder="email@example.com"
                                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ottoman-gold"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Rolle</label>
                                <select className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ottoman-gold">
                                    <option value="reporter">Reporter</option>
                                    <option value="editor">Redakteur</option>
                                    <option value="admin">Administrator</option>
                                </select>
                            </div>
                            <div className="flex gap-3 pt-4">
                                <button
                                    type="button"
                                    onClick={() => setShowInviteModal(false)}
                                    className="flex-1 btn-secondary"
                                >
                                    Abbrechen
                                </button>
                                <button type="submit" className="flex-1 btn-primary">
                                    Einladung senden
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
