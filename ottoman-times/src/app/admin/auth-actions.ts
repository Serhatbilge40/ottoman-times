"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/is-configured";
import { DEMO_COOKIE } from "@/lib/auth/session";

export type AuthResult = { error?: string };

export async function signInAction(formData: FormData): Promise<AuthResult> {
    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "");
    const redirectTo = String(formData.get("redirect") ?? "/admin/dashboard");

    if (!email || !password) {
        return { error: "E-Mail und Passwort sind erforderlich." };
    }

    if (!isSupabaseConfigured()) {
        // Demo mode: set opaque cookie so session helper recognises the user.
        const jar = await cookies();
        jar.set(DEMO_COOKIE, "1", {
            httpOnly: true,
            sameSite: "lax",
            path: "/",
            maxAge: 60 * 60 * 24 * 7,
        });
        redirect(redirectTo);
    }

    const supabase = await createClient();
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
        return { error: error.message };
    }

    revalidatePath("/admin", "layout");
    redirect(redirectTo);
}

export async function signOutAction() {
    if (isSupabaseConfigured()) {
        const supabase = await createClient();
        await supabase.auth.signOut();
    } else {
        const jar = await cookies();
        jar.delete(DEMO_COOKIE);
    }
    revalidatePath("/", "layout");
    redirect("/admin/login");
}

export async function signUpAction(formData: FormData): Promise<AuthResult> {
    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "");
    const fullName = String(formData.get("full_name") ?? "").trim();

    if (!email || !password || !fullName) {
        return { error: "Alle Felder sind erforderlich." };
    }
    if (password.length < 8) {
        return { error: "Passwort muss mindestens 8 Zeichen lang sein." };
    }

    if (!isSupabaseConfigured()) {
        // Demo mode: create an opaque reader session.
        const jar = await cookies();
        jar.set(DEMO_COOKIE, "1", {
            httpOnly: true,
            sameSite: "lax",
            path: "/",
            maxAge: 60 * 60 * 24 * 30,
        });
        redirect("/account");
    }

    const supabase = await createClient();
    const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { full_name: fullName } },
    });
    if (error) return { error: error.message };
    if (data.user) {
        await supabase.from("profiles").insert({
            id: data.user.id,
            full_name: fullName,
            role: "reader",
        } as never);
    }
    revalidatePath("/", "layout");
    redirect("/account");
}
