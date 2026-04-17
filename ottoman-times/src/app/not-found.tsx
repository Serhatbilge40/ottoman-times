import Link from "next/link";
import { Header, Footer } from "@/components/layout";
import { Container, OrnamentDivider, Button } from "@/components/ui";

export default function NotFound() {
    return (
        <div className="min-h-screen bg-background ottoman-pattern">
            <Header />
            <Container size="md" as="main" className="py-20 text-center">
                <p className="font-serif text-9xl font-bold text-ottoman-red leading-none">404</p>
                <OrnamentDivider icon="crescent" />
                <h1 className="font-serif text-3xl font-bold mb-3">Seite nicht gefunden</h1>
                <p className="text-muted-foreground max-w-md mx-auto mb-8">
                    Die gesuchte Seite existiert nicht oder wurde verschoben. Vielleicht finden Sie auf unserer
                    Startseite, was Sie suchen.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3">
                    <Link href="/">
                        <Button variant="primary">Zur Startseite</Button>
                    </Link>
                    <Link href="/search">
                        <Button variant="secondary">Suche öffnen</Button>
                    </Link>
                </div>
            </Container>
            <Footer />
        </div>
    );
}
