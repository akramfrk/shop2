export const apiBaseUrl = import.meta.env.VITE_API_URL;
if (!apiBaseUrl) {
  throw new Error(
    "Set VITE_API_URL in frontend/.env.local before starting the app.",
  );
}
