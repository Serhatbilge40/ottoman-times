import { cookies } from "next/headers";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/is-configured";

export type UserRole = "admin" | "editor" | "reporter" | "reader";

export interface SessionUser {
    id: string;
    email: string;
    full_name: string;
    role: UserRole;
}

const DEMO_USER: SessionUser = {
    id: "demo-admin",
    email: "demo@ottoman-times.local",
    full_name: "Demo Admin",
    role: "admin",
};

const DEMO_COOKIE = "ottoman-demo-auth";

/**
 * Returns the current session user. When Supabase is unconfigured we look
 * for an opaque demo cookie (set by the login server action) so that the
 * admin area is navigable in local-only mode.
 */
export async function getSessionUser(): Promise<SessionUser | null> {
    if (isSupabaseConfigured()) {
        try {
            const supabase = await createClient();
            const {
                data: { user },
            } = await supabase.auth.getUser();
            if (!user) return null;
            const { data: profile } = await supabase
                .from("profiles")
                .select("id, full_name, role")
                .eq("id", user.id)
                .maybeSingle();
            const p = profile as { full_name: string | null; role: string | null } | null;
            return {
                id: user.id,
                email: user.email ?? "",
                full_name: p?.full_name ?? user.email ?? "",
                role: ((p?.role as UserRole) ?? "reader") as UserRole,
            };
        } catch {
            return null;
        }
    }

    const jar = await cookies();
    const demo = jar.get(DEMO_COOKIE);
    return demo?.value === "1" ? DEMO_USER : null;
}

export async function requireRole(allowed: UserRole[]): Promise<SessionUser> {
    const user = await getSessionUser();
    if (!user) throw new Error("UNAUTHENTICATED");
    if (!allowed.includes(user.role)) throw new Error("FORBIDDEN");
    return user;
}

export { DEMO_COOKIE, DEMO_USER };
