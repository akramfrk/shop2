import { createAuthClient } from "better-auth/react";
import { apiBaseUrl } from "./config/env";
export const authClient = createAuthClient({
  baseURL: apiBaseUrl.replace(/\/api$/, ""),
});
