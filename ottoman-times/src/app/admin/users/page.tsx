import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth/session";
import { getStore } from "@/lib/cms/store";
import { updateUserRoleAction } from "../actions";
import { Shield, User } from "lucide-react";

export const dynamic = "force-dynamic";

const ROLES: Array<"reporter" | "editor" | "admin"> = ["reporter", "editor", "admin"];

export default async function UsersPage() {
    const user = await getSessionUser();
    if (!user) redirect("/admin/login?redirect=/admin/users");
    if (user.role !== "admin") redirect("/admin/dashboard");

    const store = getStore();

    return (
        <div className="p-6 lg:p-8 max-w-5xl mx-auto">
            <h1 className="font-serif text-3xl font-bold text-ottoman-red mb-2">Nutzer & Rollen</h1>
            <p className="text-sm text-muted-foreground mb-6">Nur Administrator:innen können Rollen ändern.</p>

            <div className="rounded-lg border border-border bg-white overflow-hidden">
                <table className="w-full text-sm">
                    <thead className="bg-muted text-left">
                        <tr>
                            <th className="px-4 py-3">Nutzer</th>
                            <th className="px-4 py-3 hidden md:table-cell">Bio</th>
                            <th className="px-4 py-3">Rolle</th>
                            <th className="px-4 py-3 text-right">Ändern</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                        {store.authors.map((a) => (
                            <tr key={a.id}>
                                <td className="px-4 py-3">
                                    <div className="flex items-center gap-2">
                                        {a.avatar_url ? (
                                            // eslint-disable-next-line @next/next/no-img-element
                                            <img src={a.avatar_url} alt="" className="h-8 w-8 rounded-full object-cover" />
                                        ) : (
                                            <User className="h-8 w-8 rounded-full bg-muted p-1.5" />
                                        )}
                                        <span className="font-medium">{a.full_name}</span>
                                    </div>
                                </td>
                                <td className="px-4 py-3 text-xs text-muted-foreground max-w-md truncate hidden md:table-cell">{a.bio ?? "—"}</td>
                                <td className="px-4 py-3">
                                    <RoleBadge role={a.role} />
                                </td>
                                <td className="px-4 py-3">
                                    <div className="flex flex-wrap justify-end gap-1">
                                        {ROLES.filter((r) => r !== a.role).map((r) => (
                                            <form key={r} action={updateUserRoleAction.bind(null, a.id, r)}>
                                                <button className="rounded border border-border px-2 py-0.5 text-xs hover:bg-muted">
                                                    → {r}
                                                </button>
                                            </form>
                                        ))}
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

function RoleBadge({ role }: { role: string }) {
    const map: Record<string, string> = {
        admin: "bg-ottoman-red/15 text-ottoman-red",
        editor: "bg-ottoman-turquoise/15 text-ottoman-turquoise",
        reporter: "bg-ottoman-gold/20 text-[#8a6a12]",
    };
    return (
        <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold ${map[role] ?? "bg-muted"}`}>
            <Shield size={12} />
            {role}
        </span>
    );
}
