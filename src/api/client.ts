import axios from "axios";
import { apiBaseUrl } from "../config/env";
type WakeConfig = { _wakeStartedAt?: number };
const WAKE_WINDOW_MS = 60_000;
export const client = axios.create({
  baseURL: apiBaseUrl,
  withCredentials: true,
  headers: { "Content-Type": "application/json" },
});
client.interceptors.request.use((config) => {
  const wake = config as typeof config & WakeConfig;
  wake._wakeStartedAt ??= Date.now();
  const remaining = Math.max(
    1,
    WAKE_WINDOW_MS - (Date.now() - wake._wakeStartedAt),
  );
  config.timeout = Math.min(15_000, remaining);
  return config;
});
client.interceptors.response.use(undefined, async (error) => {
  const config = error.config as
    (typeof error.config & WakeConfig & { _wakeRetries?: number }) | undefined;
  const elapsed = config?._wakeStartedAt
    ? Date.now() - config._wakeStartedAt
    : WAKE_WINDOW_MS;
  const transient =
    error.code === "ECONNABORTED" ||
    !error.response ||
    error.response.status >= 500;
  if (
    config &&
    config.method?.toLowerCase() === "get" &&
    transient &&
    elapsed < WAKE_WINDOW_MS
  ) {
    config._wakeRetries = (config._wakeRetries ?? 0) + 1;
    const remaining = WAKE_WINDOW_MS - elapsed;
    await new Promise((resolve) =>
      setTimeout(resolve, Math.min(5_000, remaining)),
    );
    return client(config);
  }
  return Promise.reject(error);
});
