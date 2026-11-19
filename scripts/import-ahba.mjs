#!/usr/bin/env node

import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

import nextEnv from "@next/env";
import { deleteApp } from "firebase-admin/app";

import {
  createFirestore,
  createFirestoreWrites,
  importSnapshotToFirestore,
} from "./ahba/firestore.mjs";

const { loadEnvConfig } = nextEnv;
loadEnvConfig(process.cwd());

function parseArguments(arguments_) {
  const options = {
    input: "data/ahba/latest.json",
    projectId: process.env.FIREBASE_PROJECT_ID ?? "hockey-plus",
    databaseId: process.env.FIRESTORE_DATABASE_ID ?? "hockey-plus-native",
    serviceAccountPath: process.env.FIREBASE_SERVICE_ACCOUNT_PATH,
    dryRun: false,
  };

  for (let index = 0; index < arguments_.length; index += 1) {
    const argument = arguments_[index];
    if (argument === "--dry-run") {
      options.dryRun = true;
      continue;
    }

    const value = arguments_[index + 1];
    if (!value || value.startsWith("--")) {
      throw new Error(`Missing value for ${argument}`);
    }
    index += 1;

    switch (argument) {
      case "--input":
        options.input = value;
        break;
      case "--project":
        options.projectId = value;
        break;
      case "--database":
        options.databaseId = value;
        break;
      case "--service-account":
        options.serviceAccountPath = value;
        break;
      default:
        throw new Error(`Unknown option: ${argument}`);
    }
  }

  return options;
}

async function main() {
  const options = parseArguments(process.argv.slice(2));
  const input = resolve(options.input);
  const snapshot = JSON.parse(await readFile(input, "utf8"));

  if (options.dryRun) {
    const writes = createFirestoreWrites(snapshot, "dry-run");
    const clubs = writes.filter((write) => write.collection === "clubs").length;
    const tournaments = writes.length - clubs;
    console.log(
      `[Firestore] Dry run valid: ${clubs} clubs and ${tournaments} tournaments from ${input}`,
    );
    return;
  }

  const { app, db } = await createFirestore({
    projectId: options.projectId,
    databaseId: options.databaseId,
    serviceAccountPath: options.serviceAccountPath
      ? resolve(options.serviceAccountPath)
      : undefined,
  });

  try {
    const result = await importSnapshotToFirestore(snapshot, {
      db,
      onProgress: (message) => console.log(`[Firestore] ${message}`),
    });
    console.log(`[Firestore] ${JSON.stringify(result)}`);
  } finally {
    await db.terminate();
    await deleteApp(app);
  }
}

main().catch((error) => {
  console.error(`[Firestore] ${error.message}`);
  process.exitCode = 1;
});
