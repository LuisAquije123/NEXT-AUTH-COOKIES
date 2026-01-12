import { AuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { jwtDecode } from "jwt-decode";
import { login, refreshToken } from "@/services/auth.service";

export const authOptions: AuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: {},
        password: {},
      },
      async authorize(credentials) {
        if (!credentials) return null;

        const res = await login({
          email: credentials.email,
          password: credentials.password,
        });

        const decoded: any = jwtDecode(res.access_token);

        return {
          id: decoded.sub,
          email: credentials.email,
          role: decoded.role,
          accessToken: res.access_token,
          refreshToken: res.refresh_token,
        };
      },
    }),
  ],

  session: {
    strategy: "jwt",
  },

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        const decoded: any = jwtDecode((user as any).accessToken);

        return {
          accessToken: (user as any).accessToken,
          refreshToken: (user as any).refreshToken,
          expiresAt: decoded.exp * 1000,
          user: {
            id: user.id,
            email: user.email,
            role: (user as any).role,
          },
        };
      }

      if (Date.now() < (token as any).expiresAt) {
        return token;
      }

      const refreshed = await refreshToken(
        (token as any).refreshToken
      );

      const decoded: any = jwtDecode(refreshed.access_token);

      return {
        ...token,
        accessToken: refreshed.access_token,
        expiresAt: decoded.exp * 1000,
      };
    },

    async session({ session, token }) {
      session.user = (token as any).user;
      session.accessToken = (token as any).accessToken;
      return session;
    },
  },

  pages: {
    signIn: "/auth/login",
  },
};
