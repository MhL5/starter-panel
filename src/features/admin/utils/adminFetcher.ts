import { clientEnv } from "@/env/clientEnv";
import { fetcher } from "@/lib/ky";

import { adminApiSecret } from "../constants/adminConstants";

export const adminFetcher = fetcher.extend({
  prefixUrl: clientEnv.NEXT_PUBLIC_BACKEND_DOMAIN,
  headers: {
    "X-Api-Secret": adminApiSecret,
  },
});
