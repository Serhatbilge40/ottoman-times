"use server";

import { redirect } from "next/navigation";
import { signInAction, signUpAction } from "@/app/admin/auth-actions";

export async function publicLoginAction(formData: FormData): Promise<void> {
    const result = await signInAction(formData);
    if (result?.error) {
        redirect(`/login?error=${encodeURIComponent(result.error)}`);
    }
}

export async function publicSignupAction(formData: FormData): Promise<void> {
    const result = await signUpAction(formData);
    if (result?.error) {
        redirect(`/signup?error=${encodeURIComponent(result.error)}`);
    }
}
