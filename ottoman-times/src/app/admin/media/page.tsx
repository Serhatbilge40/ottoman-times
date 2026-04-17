import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth/session";
import { getStore } from "@/lib/cms/store";
import { addMediaUrlAction, deleteMediaAction } from "../actions";
import { ConfirmButton } from "@/components/admin/ConfirmButton";

export const dynamic = "force-dynamic";

export default async function MediaPage() {
    const user = await getSessionUser();
    if (!user) redirect("/admin/login?redirect=/admin/media");

    const store = getStore();

    return (
        <div className="p-6 lg:p-8 max-w-6xl mx-auto">
            <h1 className="font-serif text-3xl font-bold text-ottoman-red mb-2">Medien-Bibliothek</h1>
            <p className="text-sm text-muted-foreground mb-6">
                Direkter Upload nach Supabase Storage kommt als nächstes. Aktuell können Medien per URL registriert werden.
            </p>

            <form action={addMediaUrlAction} className="mb-6 grid grid-cols-1 md:grid-cols-4 gap-3 rounded-lg border border-border bg-white p-4">
                <input name="url" type="url" required placeholder="https://…" className="md:col-span-2 rounded border border-border px-3 py-2 text-sm font-mono" />
                <input name="alt_text" placeholder="Alt-Text" className="rounded border border-border px-3 py-2 text-sm" />
                <select name="mime_type" className="rounded border border-border px-3 py-2 text-sm">
                    <option value="image/jpeg">image/jpeg</option>
                    <option value="image/png">image/png</option>
                    <option value="image/webp">image/webp</option>
                    <option value="image/gif">image/gif</option>
                    <option value="video/mp4">video/mp4</option>
                </select>
                <input name="caption" placeholder="Bildunterschrift" className="md:col-span-3 rounded border border-border px-3 py-2 text-sm" />
                <button className="rounded bg-ottoman-red px-4 py-2 text-sm font-semibold text-white">Hinzufügen</button>
            </form>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {store.media.map((m) => (
                    <figure key={m.id} className="rounded-lg border border-border bg-white overflow-hidden">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={m.public_url} alt={m.alt_text ?? ""} className="w-full h-40 object-cover" />
                        <figcaption className="p-2 text-xs">
                            <p className="truncate font-medium">{m.filename}</p>
                            <p className="truncate text-muted-foreground">{m.alt_text ?? "–"}</p>
                            <div className="mt-2 flex items-center justify-end">
                                <ConfirmButton action={deleteMediaAction.bind(null, m.id)} confirmText="Medium löschen?" />
                            </div>
                        </figcaption>
                    </figure>
                ))}
                {store.media.length === 0 && (
                    <p className="col-span-full text-center text-sm text-muted-foreground py-12">
                        Noch keine Medien vorhanden.
                    </p>
                )}
            </div>
        </div>
    );
}
"use client";

import { useState } from "react";
import {
    Upload,
    Image as ImageIcon,
    Trash2,
    Search,
    Grid,
    List,
    X,
} from "lucide-react";

interface MediaFile {
    id: string;
    name: string;
    url: string;
    type: "image" | "video" | "document";
    size: string;
    uploadedAt: string;
}

const mockMedia: MediaFile[] = [
    {
        id: "1",
        name: "topkapi-palace.jpg",
        url: "https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?w=800&h=500&fit=crop",
        type: "image",
        size: "1.2 MB",
        uploadedAt: "06.01.2026",
    },
    {
        id: "2",
        name: "istanbul-skyline.jpg",
        url: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=800&h=500&fit=crop",
        type: "image",
        size: "2.4 MB",
        uploadedAt: "05.01.2026",
    },
    {
        id: "3",
        name: "business-meeting.jpg",
        url: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=500&fit=crop",
        type: "image",
        size: "890 KB",
        uploadedAt: "04.01.2026",
    },
    {
        id: "4",
        name: "mosque-interior.jpg",
        url: "https://images.unsplash.com/photo-1589561454226-796a8aa89b05?w=800&h=500&fit=crop",
        type: "image",
        size: "1.8 MB",
        uploadedAt: "03.01.2026",
    },
];

export default function MediaPage() {
    const [media] = useState<MediaFile[]>(mockMedia);
    const [searchQuery, setSearchQuery] = useState("");
    const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
    const [selectedMedia, setSelectedMedia] = useState<MediaFile | null>(null);

    const filteredMedia = media.filter((file) =>
        file.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="p-6 lg:p-8">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
                <div>
                    <h1 className="font-serif text-3xl font-bold">Medienbibliothek</h1>
                    <p className="text-muted-foreground">
                        Verwalten Sie Ihre Bilder und Dateien
                    </p>
                </div>
                <button className="btn-primary inline-flex items-center gap-2">
                    <Upload size={18} />
                    Datei hochladen
                </button>
            </div>

            {/* Filters & View Toggle */}
            <div className="bg-white rounded-lg border border-border p-4 mb-6">
                <div className="flex flex-col sm:flex-row gap-4">
                    {/* Search */}
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Dateien suchen..."
                            className="w-full pl-10 pr-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ottoman-gold focus:border-transparent"
                        />
                    </div>

                    {/* View Toggle */}
                    <div className="flex items-center gap-1 bg-muted rounded-lg p-1">
                        <button
                            onClick={() => setViewMode("grid")}
                            className={`p-2 rounded transition-colors ${viewMode === "grid" ? "bg-white shadow" : "hover:bg-white/50"
                                }`}
                        >
                            <Grid size={18} />
                        </button>
                        <button
                            onClick={() => setViewMode("list")}
                            className={`p-2 rounded transition-colors ${viewMode === "list" ? "bg-white shadow" : "hover:bg-white/50"
                                }`}
                        >
                            <List size={18} />
                        </button>
                    </div>
                </div>
            </div>

            {/* Media Grid/List */}
            {viewMode === "grid" ? (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {filteredMedia.map((file) => (
                        <div
                            key={file.id}
                            onClick={() => setSelectedMedia(file)}
                            className="group relative bg-white rounded-lg border border-border overflow-hidden cursor-pointer hover:border-ottoman-gold transition-colors"
                        >
                            <div className="aspect-square relative">
                                {file.type === "image" ? (
                                    <img
                                        src={file.url}
                                        alt={file.name}
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center bg-muted">
                                        <ImageIcon size={48} className="text-muted-foreground" />
                                    </div>
                                )}
                                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                                    <button className="p-2 bg-white rounded-full hover:bg-red-50">
                                        <Trash2 size={16} className="text-red-600" />
                                    </button>
                                </div>
                            </div>
                            <div className="p-3">
                                <p className="text-sm font-medium truncate">{file.name}</p>
                                <p className="text-xs text-muted-foreground">{file.size}</p>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="bg-white rounded-lg border border-border overflow-hidden">
                    <table className="w-full">
                        <thead className="bg-muted/50 border-b border-border">
                            <tr>
                                <th className="text-left px-6 py-3 text-sm font-semibold">Vorschau</th>
                                <th className="text-left px-6 py-3 text-sm font-semibold">Name</th>
                                <th className="text-left px-6 py-3 text-sm font-semibold">Größe</th>
                                <th className="text-left px-6 py-3 text-sm font-semibold">Datum</th>
                                <th className="text-right px-6 py-3 text-sm font-semibold">Aktionen</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {filteredMedia.map((file) => (
                                <tr key={file.id} className="hover:bg-muted/30 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="w-16 h-16 rounded overflow-hidden">
                                            {file.type === "image" ? (
                                                <img
                                                    src={file.url}
                                                    alt={file.name}
                                                    className="w-full h-full object-cover"
                                                />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center bg-muted">
                                                    <ImageIcon size={24} className="text-muted-foreground" />
                                                </div>
                                            )}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 font-medium">{file.name}</td>
                                    <td className="px-6 py-4 text-muted-foreground">{file.size}</td>
                                    <td className="px-6 py-4 text-muted-foreground">{file.uploadedAt}</td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="p-2 hover:bg-red-50 rounded transition-colors">
                                            <Trash2 size={16} className="text-red-600" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {/* Media Preview Modal */}
            {selectedMedia && (
                <div
                    className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
                    onClick={() => setSelectedMedia(null)}
                >
                    <div
                        className="bg-white rounded-lg max-w-3xl w-full max-h-[90vh] overflow-hidden"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-center justify-between p-4 border-b border-border">
                            <h3 className="font-medium">{selectedMedia.name}</h3>
                            <button
                                onClick={() => setSelectedMedia(null)}
                                className="p-2 hover:bg-muted rounded-lg transition-colors"
                            >
                                <X size={20} />
                            </button>
                        </div>
                        <div className="p-4">
                            <img
                                src={selectedMedia.url}
                                alt={selectedMedia.name}
                                className="max-w-full max-h-[60vh] mx-auto rounded-lg"
                            />
                        </div>
                        <div className="p-4 border-t border-border bg-muted/30">
                            <p className="text-sm text-muted-foreground mb-2">URL kopieren:</p>
                            <input
                                type="text"
                                value={selectedMedia.url}
                                readOnly
                                className="w-full px-3 py-2 bg-white border border-border rounded text-sm"
                            />
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
