import { cookies } from "next/headers";

export async function isAdmin(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get("admin_token")?.value;
  const valid = process.env.ADMIN_TOKEN_VALUE;
  return !!token && !!valid && token === valid;
}
