import { Header, Footer } from "@/components/layout";

export default function Loading() {
    return (
        <div className="min-h-screen bg-background ottoman-pattern">
            <Header />
            <main className="max-w-7xl mx-auto px-4 py-8">
                <div className="mb-12">
                    <div className="skeleton h-[420px] w-full rounded-lg" />
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-6">
                        <div className="skeleton h-8 w-48" />
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {Array.from({ length: 4 }).map((_, i) => (
                                <div key={i} className="space-y-3">
                                    <div className="skeleton h-48 w-full rounded" />
                                    <div className="skeleton h-4 w-20" />
                                    <div className="skeleton h-6 w-full" />
                                    <div className="skeleton h-4 w-3/4" />
                                </div>
                            ))}
                        </div>
                    </div>
                    <aside className="space-y-6">
                        <div className="skeleton h-64 w-full rounded-lg" />
                        <div className="skeleton h-48 w-full rounded-lg" />
                    </aside>
                </div>
            </main>
            <Footer />
        </div>
    );
}
