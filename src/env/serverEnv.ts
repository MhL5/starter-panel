import { createEnv } from "@t3-oss/env-nextjs";
import z from "zod";

export const serverEnv = createEnv({
  server: {
    AUTH_SECRET: z.string().min(8),
    AUTH_ADMIN_GMAILS: z.string().min(1),
  },
  experimental__runtimeEnv: process.env,
});
