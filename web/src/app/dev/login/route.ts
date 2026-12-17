import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { listMembers } from "@/lib/api";

const sessionCookieOptions = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: 60 * 60 * 24 * 7,
};

export async function GET() {
  const store = await cookies();
  const [member] = await listMembers();

  store.set("session_jwt", "dev-session", sessionCookieOptions);
  store.set("active_actor", member?.id ?? "dev-member", sessionCookieOptions);
  redirect("/");
}
