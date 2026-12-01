import { decode } from "next-auth/jwt";
import { cookies } from "next/headers";
import { connection } from "next/server";

// next-auth prefixes the cookie with "__Secure-" on HTTPS (the live site),
// and leaves it plain on http://localhost — so read whichever one exists.
async function readSession() {
  await connection();
  const cookie = await cookies();
  const myToken =
    cookie.get("__Secure-next-auth.session-token")?.value ??
    cookie.get("next-auth.session-token")?.value;
  return decode({
    token: myToken,
    secret: process.env.Next_AUTH_SECRET!,
  });
}

export async function getApiToken(): Promise<string> {
  const originalToken = await readSession();
  const token = originalToken?.apiToken as string;
  return token;
}

// The signed-in user's id (saved in the session by the jwt callback).
// The orders API needs it: GET /orders/user/:userId
export async function getUserId(): Promise<string | undefined> {
  const originalToken = await readSession();
  return originalToken?.id;
}
