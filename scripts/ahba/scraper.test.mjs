import assert from "node:assert/strict";
import { createCipheriv } from "node:crypto";
import test from "node:test";

import {
  AHBA_API_URL,
  decryptAhbaPayload,
  discoverAhbaClientConfig,
} from "./client.mjs";
import {
  getTournamentStats,
  mapWithConcurrency,
  selectFederation,
  selectSeason,
} from "./scrape.mjs";

const testPassphrase = Buffer.alloc(32, 7).toString("base64");

function encrypt(value) {
  const key = Buffer.from(testPassphrase, "base64");
  const iv = Buffer.alloc(16, 3);
  const cipher = createCipheriv("aes-256-ctr", key, iv);
  const ciphertext = Buffer.concat([
    cipher.update(JSON.stringify(value), "utf8"),
    cipher.final(),
  ]);
  return `${iv.toString("hex")}:${ciphertext.toString("hex")}`;
}

test("decrypts the public API response format", () => {
  const value = { clubs: 141, season: "2026" };
  assert.deepEqual(
    decryptAhbaPayload(encrypt(value), testPassphrase),
    value,
  );
});

test("discovers the API configuration from the current public bundle", async () => {
  const bundle = `REACT_APP_REMOTE_API_ENDPOINT:"${AHBA_API_URL}",REACT_APP_PASSPHRASE:"${testPassphrase}"`;
  const requestedUrls = [];
  const fetchImpl = async (url) => {
    requestedUrls.push(url);
    if (url === "https://example.test/") {
      return new Response(
        '<script defer src="/static/js/main.abc123.js"></script>',
      );
    }
    return new Response(bundle);
  };

  const config = await discoverAhbaClientConfig({
    sourceUrl: "https://example.test/",
    fetchImpl,
  });

  assert.equal(config.apiUrl, AHBA_API_URL);
  assert.equal(config.passphrase, testPassphrase);
  assert.deepEqual(requestedUrls, [
    "https://example.test/",
    "https://example.test/static/js/main.abc123.js",
  ]);
});

test("selects the current season and requested federation", () => {
  const federation = { id: "001", ramas: [] };
  const context = [
    { id: "007", descripcion: "2025", actual: false },
    {
      id: "008",
      descripcion: "2026",
      actual: true,
      federaciones: [federation],
    },
  ];

  const season = selectSeason(context);
  assert.equal(season.id, "008");
  assert.equal(selectSeason(context, "2025").id, "007");
  assert.equal(selectFederation(season, "001"), federation);
  assert.throws(() => selectSeason(context, "2030"), /Season not found/);
});

test("limits concurrency without changing result order", async () => {
  let active = 0;
  let maximumActive = 0;
  const values = [1, 2, 3, 4, 5];

  const results = await mapWithConcurrency(values, 2, async (value) => {
    active += 1;
    maximumActive = Math.max(maximumActive, active);
    await new Promise((resolve) => setTimeout(resolve, 5));
    active -= 1;
    return value * 2;
  });

  assert.deepEqual(results, [2, 4, 6, 8, 10]);
  assert.equal(maximumActive, 2);
});

test("summarizes fixtures, standings and scorers", () => {
  const stats = getTournamentStats([
    {
      detail: {
        fases: [
          {
            zonas: [
              { partidos: [{ id: "1" }, { id: "2" }], tabla: [{}, {}, {}] },
            ],
          },
        ],
        goleadores: [{}, {}],
      },
    },
    {},
  ]);

  assert.deepEqual(stats, { matches: 2, standingsRows: 3, scorers: 2 });
});
