"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/is-configured";

export type AuthResult = { error?: string };

export async function signInAction(formData: FormData): Promise<AuthResult> {
    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "");
    const redirectTo = String(formData.get("redirect") ?? "/admin/dashboard");

    if (!email || !password) {
        return { error: "E-Mail und Passwort sind erforderlich." };
    }

    if (!isSupabaseConfigured()) {
        // Demo mode: accept anything and go to dashboard.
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
    }
    revalidatePath("/", "layout");
    redirect("/admin/login");
}
