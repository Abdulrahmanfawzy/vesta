import type { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";

export const authOptions: NextAuthOptions = {
  providers: [
    Credentials({
      credentials: { email: {}, password: {}, code: {}, challengeToken: {} },
      async authorize(credentials) {
        const { email, password, code, challengeToken } = credentials ?? {};
        const path = challengeToken ? "login/2fa" : "login";
        const body = challengeToken
          ? { code, challenge_token: challengeToken }
          : { email, password };

        const res = await fetch(`${process.env.API_URL}/auth/${path}`, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(body),
        });
        if (!res.ok) return null;

        const { data } = await res.json();
        if (data.requires_2fa) throw new Error(`2FA:${data.challenge_token}`);

        return {
          id: String(data.user.id),
          name: data.user.name,
          email: data.user.email,
          accessToken: data.access_token,
          refreshToken: data.refresh_token,
        };
      },
    }),
  ],
  pages: { signIn: "/login" },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.accessToken = user.accessToken;
        token.refreshToken = user.refreshToken;
      }
      return token;
    },
  },
};