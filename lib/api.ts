const configuredApiUrl = process.env.NEXT_PUBLIC_API_URL?.trim();
const isProduction = process.env.NODE_ENV === "production";
const isLocalhostApiUrl = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?(\/|$)/.test(
  configuredApiUrl || ""
);

// NEXT_PUBLIC_* values are inlined at build time. Never let a production
// build ship a localhost API URL (for example from a developer's .env.local).
const API_URL =
  configuredApiUrl && !(isProduction && isLocalhostApiUrl)
    ? configuredApiUrl
    : isProduction
      ? "https://beautcia-api-gateway.blackboxinfo01.workers.dev"
      : "http://localhost:3006";

const SITE_ID = process.env.NEXT_PUBLIC_SITE_ID || "main_website";

export async function apiGet<T>(path: string, params?: Record<string, string>): Promise<T | null> {
  try {
    const url = new URL(path, API_URL);
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== "") {
          url.searchParams.set(key, value);
        }
      });
    }

    const res = await fetch(url.toString(), {
      next: { revalidate: 60 },
    });

    if (!res.ok) return null;
    const json = await res.json();
    return json.data ?? null;
  } catch {
    return null;
  }
}

export async function apiGetClient<T>(
  path: string,
  params?: Record<string, string>
): Promise<T | null> {
  try {
    const url = new URL(path, API_URL);
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== "") {
          url.searchParams.set(key, value);
        }
      });
    }

    const res = await fetch(url.toString());
    if (!res.ok) return null;
    const json = await res.json();
    return json.data ?? null;
  } catch {
    return null;
  }
}

export { API_URL, SITE_ID };
