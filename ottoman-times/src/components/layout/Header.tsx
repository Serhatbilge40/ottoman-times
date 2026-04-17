"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useTheme } from "@/components/ThemeProvider";
import {
    Menu,
    X,
    Search,
    User,
    Moon,
    Sun,
    ChevronDown,
    Bell,
    Globe,
    Bookmark,
    TrendingUp,
} from "lucide-react";

const mainCategories = [
    { name: "Welt", slug: "welt", highlight: false },
    { name: "Politik", slug: "politik", highlight: false },
    { name: "Wirtschaft", slug: "wirtschaft", highlight: false },
    { name: "Kultur", slug: "kultur", highlight: true },
    { name: "Meinung", slug: "meinung", highlight: false },
    { name: "Wissenschaft", slug: "wissenschaft", highlight: false },
    { name: "Sport", slug: "sport", highlight: false },
];

const moreCategories = [
    { name: "Lifestyle", slug: "lifestyle" },
    { name: "Reisen", slug: "reisen" },
    { name: "Geschichte", slug: "geschichte" },
    { name: "Multimedia", slug: "multimedia" },
];

const breakingNews = [
    "Historische Funde im Topkapı-Palast entdeckt — Archäologen enthüllen bisher unbekannte Artefakte",
    "Neue Handelsabkommen stärken internationale Kooperation im Mittelmeerraum",
    "Kulturminister kündigt umfassendes Restaurierungsprogramm für historische Stätten an",
];

export function Header() {
    const { theme, toggleTheme } = useTheme();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [showSearch, setShowSearch] = useState(false);
    const [showMoreMenu, setShowMoreMenu] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [currentDate, setCurrentDate] = useState("");
    const [breakingIndex, setBreakingIndex] = useState(0);

    useEffect(() => {
        // Format current date
        const now = new Date();
        const options: Intl.DateTimeFormatOptions = {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
        };
        setCurrentDate(now.toLocaleDateString("de-DE", options));

        // Rotate breaking news
        const interval = setInterval(() => {
            setBreakingIndex((prev) => (prev + 1) % breakingNews.length);
        }, 6000);

        // Handle scroll
        const handleScroll = () => {
            setScrolled(window.scrollY > 100);
        };
        window.addEventListener("scroll", handleScroll);

        return () => {
            clearInterval(interval);
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    return (
        <>
            <header className={`bg-white border-b border-border sticky top-0 z-50 transition-shadow duration-300 ${scrolled ? 'shadow-md' : ''}`}>
                {/* Top Utility Bar */}
                <div className="bg-charcoal text-white/90 text-xs">
                    <div className="max-w-7xl mx-auto px-4 h-8 flex justify-between items-center">
                        <div className="flex items-center divide-x divide-white/20">
                            <span className="pr-3">{currentDate}</span>
                            <span className="px-3 hidden sm:inline">Istanbul 8°C</span>
                            <Link href="/trending" className="px-3 hidden md:flex items-center gap-1 hover:text-ottoman-gold transition-colors">
                                <TrendingUp size={12} />
                                Trending
                            </Link>
                        </div>
                        <div className="flex items-center divide-x divide-white/20">
                            {/* Language Selector */}
                            <div className="px-3 relative group">
                                <button className="flex items-center gap-1 hover:text-ottoman-gold transition-colors">
                                    <Globe size={12} />
                                    <span>DE</span>
                                    <ChevronDown size={10} />
                                </button>
                                <div className="absolute right-0 top-full mt-1 bg-white text-charcoal rounded shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50 min-w-[100px]">
                                    <button className="block w-full px-4 py-2 text-left hover:bg-muted text-xs">Deutsch</button>
                                    <button className="block w-full px-4 py-2 text-left hover:bg-muted text-xs">Türkçe</button>
                                    <button className="block w-full px-4 py-2 text-left hover:bg-muted text-xs">English</button>
                                </div>
                            </div>
                            {/* Dark Mode Toggle */}
                            <button
                                onClick={toggleTheme}
                                className="px-3 hover:text-ottoman-gold transition-colors"
                                aria-label="Dark mode toggle"
                            >
                                {theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
                            </button>
                            {/* Notifications */}
                            <button className="px-3 hover:text-ottoman-gold transition-colors relative">
                                <Bell size={14} />
                                <span className="absolute top-0 right-2 w-1.5 h-1.5 bg-ottoman-red rounded-full" />
                            </button>
                            {/* Saved Articles */}
                            <Link href="/bookmarks" className="px-3 hover:text-ottoman-gold transition-colors hidden sm:block" aria-label="Leseliste">
                                <Bookmark size={14} />
                            </Link>
                            {/* Subscribe Button */}
                            <Link
                                href="/subscribe"
                                className="ml-3 px-3 py-1 bg-ottoman-gold text-charcoal font-semibold rounded hover:bg-ottoman-gold-light transition-colors"
                            >
                                Abonnieren
                            </Link>
                            {/* Login */}
                            <Link href="/admin/login" className="pl-3 hover:text-ottoman-gold transition-colors flex items-center gap-1">
                                <User size={14} />
                                <span className="hidden sm:inline">Anmelden</span>
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Breaking News Ticker */}
                <div className="bg-ottoman-red text-white overflow-hidden">
                    <div className="max-w-7xl mx-auto px-4 h-9 flex items-center gap-4">
                        <span className="flex-shrink-0 bg-white text-ottoman-red px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest">
                            Breaking
                        </span>
                        <div className="overflow-hidden flex-1 relative h-full flex items-center">
                            <p
                                key={breakingIndex}
                                className="whitespace-nowrap text-sm animate-fade-in"
                            >
                                {breakingNews[breakingIndex]}
                            </p>
                        </div>
                        <div className="flex-shrink-0 flex gap-1">
                            {breakingNews.map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => setBreakingIndex(i)}
                                    className={`w-1.5 h-1.5 rounded-full transition-colors ${i === breakingIndex ? 'bg-white' : 'bg-white/40'}`}
                                />
                            ))}
                        </div>
                    </div>
                </div>

                {/* Main Header */}
                <div className="max-w-7xl mx-auto px-4">
                    {/* Logo Section - Compact on scroll */}
                    <div className={`text-center border-b border-ottoman-gold/20 transition-all duration-300 ${scrolled ? 'py-2' : 'py-5'}`}>
                        <Link href="/" className="inline-block group">
                            {/* Decorative Ottoman Pattern - Hidden on scroll */}
                            {!scrolled && (
                                <div className="flex items-center justify-center gap-3 mb-2 opacity-70">
                                    <div className="flex items-center gap-2">
                                        <span className="text-ottoman-gold text-sm">✦</span>
                                        <div className="h-px w-12 bg-gradient-to-r from-transparent via-ottoman-gold to-transparent" />
                                    </div>
                                    <span className="text-ottoman-gold text-lg">☽</span>
                                    <div className="flex items-center gap-2">
                                        <div className="h-px w-12 bg-gradient-to-r from-transparent via-ottoman-gold to-transparent" />
                                        <span className="text-ottoman-gold text-sm">✦</span>
                                    </div>
                                </div>
                            )}
                            <h1 className={`font-serif font-black text-ottoman-red tracking-tight transition-all duration-300 ${scrolled ? 'text-2xl' : 'text-4xl md:text-5xl'}`}>
                                OTTOMAN TIMES
                            </h1>
                            {!scrolled && (
                                <p className="text-[10px] text-muted-foreground mt-1.5 tracking-[0.4em] uppercase font-medium">
                                    Bridging History and Today
                                </p>
                            )}
                        </Link>
                    </div>

                    {/* Navigation Bar */}
                    <nav className="relative">
                        {/* Desktop Navigation */}
                        <div className="hidden lg:flex items-center justify-center h-12">
                            <div className="flex items-center">
                                {mainCategories.map((category, index) => (
                                    <Link
                                        key={category.slug}
                                        href={`/category/${category.slug}`}
                                        className={`
                      relative px-4 py-3 text-[13px] font-semibold uppercase tracking-wider transition-colors
                      ${category.highlight
                                                ? 'text-ottoman-red'
                                                : 'text-charcoal hover:text-ottoman-red'
                                            }
                      ${index === 0 ? '' : 'border-l border-border/50'}
                    `}
                                    >
                                        {category.name}
                                        {category.highlight && (
                                            <span className="absolute -top-1 -right-1 w-1.5 h-1.5 bg-ottoman-gold rounded-full" />
                                        )}
                                    </Link>
                                ))}

                                {/* More Menu */}
                                <div
                                    className="relative border-l border-border/50"
                                    onMouseEnter={() => setShowMoreMenu(true)}
                                    onMouseLeave={() => setShowMoreMenu(false)}
                                >
                                    <button className="px-4 py-3 text-[13px] font-semibold uppercase tracking-wider text-charcoal hover:text-ottoman-red transition-colors flex items-center gap-1">
                                        Mehr
                                        <ChevronDown size={14} className={`transition-transform ${showMoreMenu ? 'rotate-180' : ''}`} />
                                    </button>
                                    {showMoreMenu && (
                                        <div className="absolute top-full left-0 bg-white shadow-xl rounded-b-lg border border-border min-w-[180px] py-2 z-50">
                                            {moreCategories.map((category) => (
                                                <Link
                                                    key={category.slug}
                                                    href={`/category/${category.slug}`}
                                                    className="block px-4 py-2.5 text-sm hover:bg-muted hover:text-ottoman-red transition-colors"
                                                >
                                                    {category.name}
                                                </Link>
                                            ))}
                                            <div className="border-t border-border mt-2 pt-2">
                                                <Link
                                                    href="/archiv"
                                                    className="block px-4 py-2.5 text-sm text-muted-foreground hover:bg-muted hover:text-ottoman-red transition-colors"
                                                >
                                                    📚 Archiv
                                                </Link>
                                                <Link
                                                    href="/podcasts"
                                                    className="block px-4 py-2.5 text-sm text-muted-foreground hover:bg-muted hover:text-ottoman-red transition-colors"
                                                >
                                                    🎧 Podcasts
                                                </Link>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Search */}
                            <div className="ml-4 pl-4 border-l border-border/50">
                                <button
                                    onClick={() => setShowSearch(!showSearch)}
                                    className="p-2 hover:bg-muted rounded-full transition-colors"
                                >
                                    <Search size={18} />
                                </button>
                            </div>
                        </div>

                        {/* Mobile Navigation Toggle */}
                        <div className="lg:hidden flex items-center justify-between h-12">
                            <button
                                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                                className="p-2 -ml-2 hover:bg-muted rounded-lg transition-colors"
                                aria-label="Toggle menu"
                            >
                                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                            </button>
                            <button
                                onClick={() => setShowSearch(!showSearch)}
                                className="p-2 -mr-2 hover:bg-muted rounded-lg transition-colors"
                            >
                                <Search size={20} />
                            </button>
                        </div>
                    </nav>

                    {/* Mobile Menu */}
                    {mobileMenuOpen && (
                        <div className="lg:hidden absolute left-0 right-0 top-full bg-white border-b border-border shadow-xl z-50">
                            <div className="max-w-7xl mx-auto px-4 py-4">
                                <div className="grid grid-cols-2 gap-2">
                                    {[...mainCategories, ...moreCategories].map((category) => (
                                        <Link
                                            key={category.slug}
                                            href={`/category/${category.slug}`}
                                            onClick={() => setMobileMenuOpen(false)}
                                            className="px-4 py-3 text-sm font-semibold hover:bg-ottoman-red hover:text-white rounded-lg transition-colors text-center uppercase tracking-wider"
                                        >
                                            {category.name}
                                        </Link>
                                    ))}
                                </div>
                                <div className="border-t border-border mt-4 pt-4 flex gap-4">
                                    <Link href="/archiv" className="flex-1 px-4 py-2 text-center text-sm bg-muted rounded-lg">
                                        📚 Archiv
                                    </Link>
                                    <Link href="/podcasts" className="flex-1 px-4 py-2 text-center text-sm bg-muted rounded-lg">
                                        🎧 Podcasts
                                    </Link>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Search Overlay */}
                    {showSearch && (
                        <div className="absolute left-0 right-0 top-full bg-white border-b border-border shadow-xl z-50 py-6">
                            <div className="max-w-2xl mx-auto px-4">
                                <div className="relative">
                                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
                                    <input
                                        type="text"
                                        placeholder="Artikel, Themen oder Autoren suchen..."
                                        autoFocus
                                        className="w-full pl-12 pr-12 py-4 border-2 border-ottoman-gold rounded-lg text-lg focus:outline-none focus:border-ottoman-red transition-colors"
                                    />
                                    <button
                                        onClick={() => setShowSearch(false)}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                                    >
                                        <X size={20} />
                                    </button>
                                </div>
                                <div className="mt-4 flex flex-wrap gap-2">
                                    <span className="text-xs text-muted-foreground">Trending:</span>
                                    {['Topkapı', 'Wirtschaft', 'Kultur', 'Mittelmeer'].map((term) => (
                                        <button key={term} className="px-3 py-1 bg-muted rounded-full text-xs hover:bg-ottoman-gold/20 transition-colors">
                                            {term}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Ottoman Gold Border */}
                <div className="h-0.5 bg-gradient-to-r from-transparent via-ottoman-gold to-transparent" />
            </header>

            {/* Spacer for fixed header */}
            <style jsx global>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(-4px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.4s ease-out;
        }
      `}</style>
        </>
    );
}
