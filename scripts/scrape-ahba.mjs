#!/usr/bin/env node

import { AHBA_SOURCE_URL, AhbaClient } from "./ahba/client.mjs";
import { scrapeAhba, writeSnapshot } from "./ahba/scrape.mjs";

function printHelp() {
  console.log(`Usage: npm run scrape:ahba -- [options]

Options:
  --season <id|year>       Season to read (default: current season)
  --federation <id>        Federation ID (default: first available)
  --branch <F|M|all>       Branch filter (default: all)
  --category <id|all>      Category filter (default: all)
  --details                Include fixtures, standings and scorers
  --limit <number>         Limit tournaments, useful for controlled tests
  --output <path>          Snapshot path (default: data/ahba/latest.json)
  --help                   Show this help

Examples:
  npm run scrape:ahba
  npm run scrape:ahba -- --branch F --category 001 --details --limit 1
  npm run scrape:ahba -- --season 2026 --branch M --category 011 --details
`);
}

function parseArguments(arguments_) {
  const options = {
    branch: "all",
    categoryId: "all",
    includeDetails: false,
    output: "data/ahba/latest.json",
  };

  for (let index = 0; index < arguments_.length; index += 1) {
    const argument = arguments_[index];
    if (argument === "--help") {
      options.help = true;
      continue;
    }
    if (argument === "--details") {
      options.includeDetails = true;
      continue;
    }

    const value = arguments_[index + 1];
    if (!value || value.startsWith("--")) {
      throw new Error(`Missing value for ${argument}`);
    }
    index += 1;

    switch (argument) {
      case "--season":
        options.season = value;
        break;
      case "--federation":
        options.federationId = value;
        break;
      case "--branch":
        if (!["F", "M", "all"].includes(value)) {
          throw new Error("Branch must be F, M or all");
        }
        options.branch = value;
        break;
      case "--category":
        options.categoryId = value;
        break;
      case "--limit": {
        const limit = Number(value);
        if (!Number.isSafeInteger(limit) || limit < 1) {
          throw new Error("Limit must be a positive integer");
        }
        options.limit = limit;
        break;
      }
      case "--output":
        options.output = value;
        break;
      default:
        throw new Error(`Unknown option: ${argument}`);
    }
  }

  return options;
}

async function main() {
  const { output, ...options } = parseArguments(process.argv.slice(2));
  if (options.help) {
    printHelp();
    return;
  }

  const client = await AhbaClient.connect({
    sourceUrl: process.env.AHBA_SOURCE_URL ?? AHBA_SOURCE_URL,
    apiUrl: process.env.AHBA_API_URL ?? undefined,
    passphrase: process.env.AHBA_API_PASSPHRASE ?? undefined,
  });
  const snapshot = await scrapeAhba({
    client,
    ...options,
    onProgress: (message) => console.log(`[AHBA] ${message}`),
  });
  const destination = await writeSnapshot(snapshot, output);

  console.log(`[AHBA] Snapshot written to ${destination}`);
  console.log(`[AHBA] ${JSON.stringify(snapshot.stats)}`);
}

main().catch((error) => {
  console.error(`[AHBA] ${error.message}`);
  process.exitCode = 1;
});
