import { baseURL } from "@/services/constants";
import { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { jwtDecode } from "jwt-decode";
export const authOptions: NextAuthOptions = {
  providers: [
    Credentials({
      id: "login",
      name: "Login...",
      credentials: {
        email: {},
        password: {},
      },

      async authorize(credentials) {
        const res = await fetch(`${baseURL}/api/v1/auth/signin`, {
          method: "POST",
          body: JSON.stringify({
            email: credentials?.email,
            password: credentials?.password,
          }),
          headers: { "content-type": "application/json" },
        });
        const result = await res.json();

        if (!res.ok || !result.user) {
          throw new Error(result.message || "Incorrect email or password");
        }
        const jwt = jwtDecode(result.token);
        const { id, role } = jwt as { id: string; role: string };
        return {
          id,
          role,
          name: result.user.name,
          email: result.user.email,
          token: result.token,
        };
      },
    }),
    Credentials({
      id: "register",
      name: "Register...",
      credentials: {
        name: {},
        email: {},
        password: {},
        rePassword: {},
        phone: {},
      },
      async authorize(credentials) {
        const res = await fetch(`${baseURL}/api/v1/auth/signup`, {
          method: "POST",
          body: JSON.stringify({
            name: credentials?.name,
            email: credentials?.email,
            password: credentials?.password,
            rePassword: credentials?.rePassword,
            phone: credentials?.phone,
          }),
          headers: { "content-type": "application/json" },
        });
        const result = await res.json();

        if (!res.ok || !result.user) {
          throw new Error(
            result?.errors?.msg ??
              result.message ??
              "Could not create the account",
          );
        }

        const jwt = jwtDecode(result.token);
        const { id, role } = jwt as { id: string; role: string };
        return {
          id,
          role,
          name: result.user.name,
          email: result.user.email,
          token: result.token,
        };
      },
    }),
  ],
  callbacks: {
    jwt(params) {
      const { token, user, trigger, session } = params;
      if (user) {
        token.apiToken = user.token;
        token.id = user.id;
      }
      // useSession().update({ name, email }) from the account page:
      // keep the cookie in step so the Navbar shows the new name
      if (trigger === "update" && session) {
        if (session.name) token.name = session.name;
        if (session.email) token.email = session.email;
      }
      return token;
    },
    session(param) {
      const { session, token } = param;

      if (session.user) {
        session.user.id = token.id ?? "";
      }

      return session;
    },
  },

  secret: process.env.Next_AUTH_SECRET,
  pages: {
    signIn: "/login",
  },
};
