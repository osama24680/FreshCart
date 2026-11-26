import { decode } from "next-auth/jwt";
import { cookies } from "next/headers";

export async function getApiToken(): Promise<string> {
  const cookie = await cookies();
  const myToken = cookie.get("next-auth.session-token")?.value;
  const originalToken = await decode({
    token: myToken,
    secret: process.env.Next_AUTH_SECRET!,
  });
  const token = originalToken?.apiToken as string;
  return token;
}
