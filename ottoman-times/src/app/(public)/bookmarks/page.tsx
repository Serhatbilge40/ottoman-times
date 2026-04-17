"use client";

import Link from "next/link";
import { Bookmark, BookmarkX, Trash2 } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { de } from "date-fns/locale";
import { Header, Footer } from "@/components/layout";
import { Container, OrnamentDivider, Button } from "@/components/ui";
import { useBookmarks } from "@/components/reader/useBookmarks";

export default function BookmarksPage() {
    const { items, remove } = useBookmarks();

    return (
        <div className="min-h-screen bg-background ottoman-pattern">
            <Header />
            <Container size="lg" as="main" className="py-10">
                <header className="mb-6">
                    <div className="flex items-center gap-3">
                        <Bookmark className="h-7 w-7 text-ottoman-gold" />
                        <h1 className="font-serif text-4xl font-bold calligraphy-accent">Meine Leseliste</h1>
                    </div>
                    <p className="mt-2 text-muted-foreground">
                        {items.length === 0
                            ? "Sie haben noch keine Artikel gespeichert."
                            : `${items.length} gespeicherte${items.length === 1 ? "r" : ""} Artikel`}
                    </p>
                </header>

                <OrnamentDivider icon="tulip" />

                {items.length === 0 ? (
                    <div className="arabesque-frame text-center py-16">
                        <BookmarkX className="mx-auto h-12 w-12 text-muted-foreground" />
                        <p className="mt-4 text-lg font-semibold">Keine gespeicherten Artikel</p>
                        <p className="mt-2 text-sm text-muted-foreground">
                            Klicken Sie auf das Lesezeichen-Symbol eines Artikels, um ihn hier zu sammeln.
                        </p>
                        <div className="mt-6">
                            <Link href="/">
                                <Button variant="primary">Zur Startseite</Button>
                            </Link>
                        </div>
                    </div>
                ) : (
                    <ul className="grid gap-4 sm:grid-cols-2">
                        {items.map((item) => (
                            <li
                                key={item.id}
                                className="group relative flex gap-4 rounded-lg border border-border bg-white p-4 transition-colors hover:border-ottoman-gold"
                            >
                                {item.imageUrl && (
                                    <Link href={`/article/${item.slug}`} className="shrink-0">
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img
                                            src={item.imageUrl}
                                            alt=""
                                            className="h-24 w-32 rounded object-cover"
                                        />
                                    </Link>
                                )}
                                <div className="min-w-0 flex-1">
                                    {item.categoryName && (
                                        <span className="text-xs font-semibold uppercase tracking-wider text-ottoman-red">
                                            {item.categoryName}
                                        </span>
                                    )}
                                    <h3 className="mt-1 font-serif text-lg font-bold leading-snug">
                                        <Link href={`/article/${item.slug}`} className="hover:text-ottoman-red">
                                            {item.title}
                                        </Link>
                                    </h3>
                                    <p className="mt-1 text-xs text-muted-foreground">
                                        Gespeichert {formatDistanceToNow(new Date(item.savedAt), {
                                            addSuffix: true,
                                            locale: de,
                                        })}
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => remove(item.id)}
                                    aria-label="Aus Leseliste entfernen"
                                    className="absolute right-3 top-3 rounded-full p-1.5 text-muted-foreground opacity-0 transition-all hover:bg-muted hover:text-ottoman-red group-hover:opacity-100"
                                >
                                    <Trash2 className="h-4 w-4" />
                                </button>
                            </li>
                        ))}
                    </ul>
                )}
            </Container>
            <Footer />
        </div>
    );
}
