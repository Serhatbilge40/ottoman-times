import Link from "next/link";
import {
    Mail,
    Twitter,
    Facebook,
    Instagram,
    Youtube,
    Rss,
    Smartphone,
} from "lucide-react";

const footerLinks = {
    categories: [
        { name: "Welt", slug: "welt" },
        { name: "Politik", slug: "politik" },
        { name: "Wirtschaft", slug: "wirtschaft" },
        { name: "Kultur", slug: "kultur" },
        { name: "Meinung", slug: "meinung" },
        { name: "Wissenschaft", slug: "wissenschaft" },
    ],
    about: [
        { name: "Über uns", href: "/about" },
        { name: "Redaktion", href: "/redaktion" },
        { name: "Karriere", href: "/karriere" },
        { name: "Kontakt", href: "/kontakt" },
    ],
    legal: [
        { name: "Impressum", href: "/impressum" },
        { name: "Datenschutz", href: "/datenschutz" },
        { name: "AGB", href: "/agb" },
        { name: "Cookie-Einstellungen", href: "/cookies" },
    ],
    services: [
        { name: "Newsletter", href: "/newsletter" },
        { name: "RSS Feeds", href: "/rss" },
        { name: "Archiv", href: "/archiv" },
        { name: "Abo", href: "/abo" },
    ],
};

export function Footer() {
    return (
        <footer className="bg-charcoal text-white mt-16">
            {/* İznik Tile Pattern Divider */}
            <div className="iznik-divider" />

            <div className="max-w-7xl mx-auto px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
                    {/* Brand */}
                    <div className="lg:col-span-2">
                        <Link href="/" className="inline-block mb-4">
                            <div className="flex items-center gap-2 mb-1">
                                <span className="text-ottoman-gold">☽</span>
                                <h2 className="text-2xl font-serif font-bold text-white">
                                    Ottoman Times
                                </h2>
                            </div>
                            <p className="text-xs text-white/50 tracking-widest uppercase">
                                Bridging History and Today
                            </p>
                        </Link>
                        <p className="text-white/70 text-sm mb-6 max-w-sm">
                            Ihre Quelle für Nachrichten, Analysen und Berichte. Wir verbinden
                            historische Perspektiven mit aktueller Berichterstattung – professionell,
                            ausgewogen und faktenbasiert.
                        </p>

                        {/* Social Media */}
                        <div className="flex gap-2 mb-6">
                            {[
                                { icon: Twitter, label: "Twitter", href: "#" },
                                { icon: Facebook, label: "Facebook", href: "#" },
                                { icon: Instagram, label: "Instagram", href: "#" },
                                { icon: Youtube, label: "YouTube", href: "#" },
                                { icon: Rss, label: "RSS", href: "/rss" },
                            ].map((social) => (
                                <a
                                    key={social.label}
                                    href={social.href}
                                    className="p-2.5 bg-white/10 rounded-full hover:bg-ottoman-gold hover:text-charcoal transition-all"
                                    aria-label={social.label}
                                >
                                    <social.icon size={16} />
                                </a>
                            ))}
                        </div>

                        {/* App Download */}
                        <div className="flex items-center gap-3">
                            <button className="flex items-center gap-2 px-4 py-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors text-sm">
                                <Smartphone size={16} />
                                <span>App herunterladen</span>
                            </button>
                        </div>
                    </div>

                    {/* Rubriken */}
                    <div>
                        <h3 className="text-sm font-bold mb-4 text-ottoman-gold uppercase tracking-wider">
                            Rubriken
                        </h3>
                        <ul className="space-y-2">
                            {footerLinks.categories.map((link) => (
                                <li key={link.slug}>
                                    <Link
                                        href={`/category/${link.slug}`}
                                        className="text-white/70 hover:text-ottoman-gold transition-colors text-sm"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Über Uns */}
                    <div>
                        <h3 className="text-sm font-bold mb-4 text-ottoman-gold uppercase tracking-wider">
                            Unternehmen
                        </h3>
                        <ul className="space-y-2">
                            {footerLinks.about.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-white/70 hover:text-ottoman-gold transition-colors text-sm"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>

                        <h3 className="text-sm font-bold mb-4 mt-6 text-ottoman-gold uppercase tracking-wider">
                            Services
                        </h3>
                        <ul className="space-y-2">
                            {footerLinks.services.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-white/70 hover:text-ottoman-gold transition-colors text-sm"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h3 className="text-sm font-bold mb-4 text-ottoman-gold uppercase tracking-wider">
                            Newsletter
                        </h3>
                        <p className="text-white/70 text-sm mb-4">
                            Erhalten Sie täglich die wichtigsten Nachrichten direkt in Ihrem Postfach.
                        </p>
                        <form className="space-y-3">
                            <div className="relative">
                                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-white/50" size={16} />
                                <input
                                    type="email"
                                    placeholder="E-Mail-Adresse"
                                    className="w-full pl-10 pr-4 py-2.5 bg-white/10 border border-white/20 rounded-lg text-white placeholder:text-white/40 text-sm focus:outline-none focus:border-ottoman-gold transition-colors"
                                />
                            </div>
                            <button
                                type="submit"
                                className="w-full btn-gold text-sm py-2.5"
                            >
                                Kostenlos abonnieren
                            </button>
                        </form>
                        <p className="text-white/40 text-xs mt-3">
                            Mit der Anmeldung akzeptieren Sie unsere Datenschutzrichtlinien.
                        </p>
                    </div>
                </div>

                {/* Ottoman Decorative Divider */}
                <div className="flex items-center justify-center gap-4 my-8">
                    <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                    <span className="text-ottoman-gold">✦ ☽ ✦</span>
                    <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                </div>

                {/* Bottom Bar */}
                <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
                    <div className="flex items-center gap-2 text-white/50">
                        <span>© {new Date().getFullYear()} Ottoman Times.</span>
                        <span>Alle Rechte vorbehalten.</span>
                    </div>
                    <div className="flex flex-wrap justify-center gap-4">
                        {footerLinks.legal.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="text-white/50 hover:text-ottoman-gold transition-colors"
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}
