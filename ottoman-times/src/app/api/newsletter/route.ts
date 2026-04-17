import { NextResponse } from "next/server";

/**
 * Stub newsletter subscription endpoint.
 * In production: hook up Resend / Mailchimp / Supabase table insert here.
 */
export async function POST(request: Request) {
    try {
        const { email } = (await request.json()) as { email?: string };
        if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
            return NextResponse.json({ ok: false, error: "invalid_email" }, { status: 400 });
        }

        // TODO: persist subscriber (Supabase / Resend audience / etc.)
        console.info("[newsletter] subscribe:", email);

        return NextResponse.json({ ok: true });
    } catch {
        return NextResponse.json({ ok: false, error: "bad_request" }, { status: 400 });
    }
}
