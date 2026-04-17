"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import { signInAction } from "../auth-actions";

export default function LoginPage() {
    const searchParams = useSearchParams();
    const redirectTo = searchParams.get("redirect") ?? "/admin/dashboard";
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError("");
        setIsLoading(true);
        const formData = new FormData(e.currentTarget);
        formData.set("redirect", redirectTo);
        const result = await signInAction(formData);
        if (result?.error) {
            setError(result.error);
            setIsLoading(false);
        }
        // On success the action triggers a redirect; no state cleanup needed.
    };

    return (
        <div className="min-h-screen bg-ottoman-ivory flex items-center justify-center p-4 ottoman-pattern">
            <div className="w-full max-w-md">
                {/* Logo */}
                <div className="text-center mb-8">
                    <Link href="/" className="inline-block">
                        <h1 className="text-4xl font-serif font-bold text-ottoman-red">
                            Ottoman Times
                        </h1>
                        <p className="text-sm text-muted-foreground mt-1">Admin Portal</p>
                    </Link>
                </div>

                {/* Login Card */}
                <div className="bg-white rounded-lg shadow-xl border border-border p-8">
                    <h2 className="font-serif text-2xl font-bold text-center mb-6">
                        Anmelden
                    </h2>

                    {error && (
                        <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        {/* Email */}
                        <div>
                            <label className="block text-sm font-medium mb-1">E-Mail</label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="ihre@email.com"
                                    required
                                    autoComplete="email"
                                    className="w-full pl-10 pr-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ottoman-gold focus:border-transparent"
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div>
                            <label className="block text-sm font-medium mb-1">Passwort</label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                                <input
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    placeholder="••••••••"
                                    required
                                    autoComplete="current-password"
                                    className="w-full pl-10 pr-12 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ottoman-gold focus:border-transparent"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>

                        {/* Remember & Forgot */}
                        <div className="flex items-center justify-between text-sm">
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input
                                    type="checkbox"
                                    className="w-4 h-4 text-ottoman-red rounded focus:ring-ottoman-gold"
                                />
                                <span>Angemeldet bleiben</span>
                            </label>
                            <a href="#" className="text-ottoman-red hover:underline">
                                Passwort vergessen?
                            </a>
                        </div>

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full btn-primary py-3 flex items-center justify-center gap-2"
                        >
                            {isLoading ? (
                                <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            ) : (
                                "Anmelden"
                            )}
                        </button>
                    </form>
                </div>

                {/* Footer */}
                <p className="text-center text-sm text-muted-foreground mt-6">
                    <Link href="/" className="hover:text-ottoman-red">
                        ← Zurück zur Website
                    </Link>
                </p>
            </div>
        </div>
    );
}
