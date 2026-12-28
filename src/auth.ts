import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";

function getExpiry(accessToken: string) {
  const payload = accessToken.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
  return JSON.parse(atob(payload)).exp * 1000;
}

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      credentials: { email: {}, password: {} },
      authorize: async (credentials) => {
        const res = await fetch(`${process.env.API_URL}/auth/login`, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            email: credentials.email,
            password: credentials.password,
          }),
        });
        if (!res.ok) return null;

        const { data } = await res.json();
        if (data.requires_2fa) return null; 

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
        return token;
      }

      if (Date.now() < getExpiry(token.accessToken!) - 60_000) return token;

      const res = await fetch(`${process.env.API_URL}/auth/refresh`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ refreshToken: token.refreshToken }),
      });
      if (!res.ok) return null; 

      const { data } = await res.json();
      token.accessToken = data.access_token;
      token.refreshToken = data.refresh_token;
      return token;
    },
  },
});
