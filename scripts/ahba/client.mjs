import { createDecipheriv } from "node:crypto";

export const AHBA_SOURCE_URL = "https://tournamenttracker.buenosaireshockey.ar/";
export const AHBA_API_URL = "https://api.tournamenttracker.buenosaireshockey.ar";

const USER_AGENT = "HockeyPlus-Data-Import/0.1";

function assertResponse(response, url) {
  if (!response.ok) {
    throw new Error(`AHBA request failed (${response.status}) for ${url}`);
  }

  return response;
}

async function fetchWithRetry(fetchImpl, url, options, maxRetries) {
  let lastError;

  for (let attempt = 0; attempt <= maxRetries; attempt += 1) {
    try {
      const response = await fetchImpl(url, options);
      if (response.ok || (response.status < 500 && response.status !== 429)) {
        return response;
      }

      lastError = new Error(`AHBA request failed (${response.status}) for ${url}`);
    } catch (error) {
      lastError = error;
    }

    if (attempt < maxRetries) {
      await new Promise((resolve) => setTimeout(resolve, 500 * 2 ** attempt));
    }
  }

  throw lastError;
}

export function decryptAhbaPayload(payload, passphrase) {
  if (typeof payload !== "string") return payload;

  const [ivHex, ciphertextHex, extra] = payload.split(":");
  if (!ivHex || !ciphertextHex || extra !== undefined) {
    throw new Error("AHBA returned an invalid encrypted payload");
  }

  const key = Buffer.from(passphrase, "base64");
  if (![16, 24, 32].includes(key.length)) {
    throw new Error("AHBA public client key has an invalid length");
  }

  const decipher = createDecipheriv(
    `aes-${key.length * 8}-ctr`,
    key,
    Buffer.from(ivHex, "hex"),
  );
  const decrypted = Buffer.concat([
    decipher.update(Buffer.from(ciphertextHex, "hex")),
    decipher.final(),
  ]).toString("utf8");

  return JSON.parse(decrypted);
}

export async function discoverAhbaClientConfig({
  sourceUrl = AHBA_SOURCE_URL,
  fetchImpl = fetch,
  timeoutMs = 20_000,
  maxRetries = 2,
} = {}) {
  const homepageResponse = assertResponse(
    await fetchWithRetry(
      fetchImpl,
      sourceUrl,
      {
        headers: { "User-Agent": USER_AGENT },
        signal: AbortSignal.timeout(timeoutMs),
      },
      maxRetries,
    ),
    sourceUrl,
  );
  const homepage = await homepageResponse.text();
  const scriptMatch = homepage.match(
    /<script\b[^>]*\bsrc=["']([^"']*\/static\/js\/main\.[^"']+\.js)["']/i,
  );

  if (!scriptMatch) {
    throw new Error("Could not locate the AHBA public web client bundle");
  }

  const bundleUrl = new URL(scriptMatch[1], sourceUrl).href;
  const bundleResponse = assertResponse(
    await fetchWithRetry(
      fetchImpl,
      bundleUrl,
      {
        headers: { "User-Agent": USER_AGENT },
        signal: AbortSignal.timeout(timeoutMs),
      },
      maxRetries,
    ),
    bundleUrl,
  );
  const bundle = await bundleResponse.text();
  const apiUrl = bundle.match(/REACT_APP_REMOTE_API_ENDPOINT:"([^"]+)"/)?.[1];
  const passphrase = bundle.match(/REACT_APP_PASSPHRASE:"([^"]+)"/)?.[1];

  if (!apiUrl || !passphrase) {
    throw new Error("Could not read the AHBA public API client configuration");
  }

  return { apiUrl, passphrase };
}

export class AhbaClient {
  constructor({
    apiUrl,
    passphrase,
    fetchImpl = fetch,
    timeoutMs = 20_000,
    maxRetries = 2,
  }) {
    if (!apiUrl || !passphrase) {
      throw new Error("AHBA API URL and public client passphrase are required");
    }

    this.apiUrl = apiUrl.replace(/\/$/, "");
    this.passphrase = passphrase;
    this.fetchImpl = fetchImpl;
    this.timeoutMs = timeoutMs;
    this.maxRetries = maxRetries;
  }

  static async connect(options = {}) {
    let { apiUrl, passphrase } = options;

    if (!apiUrl || !passphrase) {
      const discovered = await discoverAhbaClientConfig(options);
      apiUrl ||= discovered.apiUrl;
      passphrase ||= discovered.passphrase;
    }

    return new AhbaClient({ ...options, apiUrl, passphrase });
  }

  async get(path) {
    const url = `${this.apiUrl}${path}`;
    const response = assertResponse(
      await fetchWithRetry(
        this.fetchImpl,
        url,
        {
          headers: {
            Accept: "application/json",
            "User-Agent": USER_AGENT,
          },
          signal: AbortSignal.timeout(this.timeoutMs),
        },
        this.maxRetries,
      ),
      url,
    );

    return decryptAhbaPayload(await response.json(), this.passphrase);
  }

  getContext() {
    return this.get("/get-context");
  }

  getClubs() {
    return this.get("/clubes");
  }

  getTournamentsByDivision({ federationId, seasonId, branch, categoryId }) {
    const parameters = [federationId, seasonId, branch, categoryId]
      .map((value) => encodeURIComponent(value))
      .join("/");
    return this.get(`/torneos-x-division/${parameters}`);
  }

  getTournament(tournamentId) {
    return this.get(`/torneos/${encodeURIComponent(tournamentId)}`);
  }
}
