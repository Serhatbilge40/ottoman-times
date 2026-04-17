import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";

/**
 * Protect /admin/* routes. Redirects unauthenticated users to /admin/login.
 * If Supabase is not configured, middleware is a no-op so the demo still runs.
 */
export async function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;

    // Only guard admin routes except the login page itself.
    if (!pathname.startsWith("/admin") || pathname.startsWith("/admin/login")) {
        return NextResponse.next();
    }

    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!url || !key || url.includes("your-project")) {
        // Supabase unconfigured: require the opaque demo cookie set by the
        // sign-in server action. This keeps admin routes gated in demo mode.
        const demo = request.cookies.get("ottoman-demo-auth")?.value;
        if (demo === "1") return NextResponse.next();
        const loginUrl = new URL("/admin/login", request.url);
        loginUrl.searchParams.set("redirect", pathname);
        return NextResponse.redirect(loginUrl);
    }

    const response = NextResponse.next();
    const supabase = createServerClient(url, key, {
        cookies: {
            getAll() {
                return request.cookies.getAll();
            },
            setAll(cookiesToSet) {
                cookiesToSet.forEach(({ name, value, options }) => {
                    response.cookies.set(name, value, options);
                });
            },
        },
    });

    const {
        data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
        const loginUrl = new URL("/admin/login", request.url);
        loginUrl.searchParams.set("redirect", pathname);
        return NextResponse.redirect(loginUrl);
    }

    return response;
}

export const config = {
    matcher: ["/admin/:path*"],
};
