import { env } from "@/lib/env";

let cachedToken: string | null = null;
let tokenExpiry = 0;

export async function getAccessToken(): Promise<string> {
  if (cachedToken && Date.now() < tokenExpiry) {
    return cachedToken;
  }

  const clientId = env.IFOOD_CLIENT_ID;
  const clientSecret = env.IFOOD_CLIENT_SECRET;
  const authUrl =
    env.IFOOD_AUTH_URL ??
    `${env.IFOOD_BASE_URL}/authentication/v1.0/oauth/token`;

  if (!clientId || !clientSecret) {
    return "mock-token-no-credentials";
  }

  try {
    const res = await fetch(authUrl, {
      method: "POST",
      headers: {
        accept: "application/json",
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        grantType: "client_credentials",
        clientId,
        clientSecret,
      }),
    });

    if (!res.ok) {
      throw new Error(`iFood auth failed: ${res.status}`);
    }

    const data = (await res.json()) as {
      access_token: string;
      expires_in: number;
    };
    cachedToken = data.access_token;
    tokenExpiry = Date.now() + (data.expires_in - 60) * 1000;
    return data.access_token;
  } catch (e) {
    console.warn("iFood auth error, using mock token:", e);
    return "mock-token-auth-failed";
  }
}
