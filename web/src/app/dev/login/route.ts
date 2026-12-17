import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function GET() {
  const store = await cookies();
  store.set("session_jwt", "dev-session", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
  store.set("active_actor", "mem_caitlin", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
  redirect("/");
}
