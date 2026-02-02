import { serverEnv } from "@/env/serverEnv";
import NextAuth from "next-auth";
import Google from "next-auth/providers/google";

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [Google],
  callbacks: {
    async signIn({ profile }) {
      const adminEmails = serverEnv.AUTH_ADMIN_GMAILS.toLowerCase().split("|");
      return adminEmails.includes(profile?.email?.toLowerCase() || "");
    },
  },
  pages: {
    signIn: "/login",
    error: "/login",
  },
});
