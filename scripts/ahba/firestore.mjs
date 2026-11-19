import { readFile, writeFile } from "node:fs/promises";

import { applicationDefault, cert, initializeApp } from "firebase-admin/app";
import { FieldValue, getFirestore } from "firebase-admin/firestore";

const BATCH_SIZE = 400;
const MAX_DOCUMENT_BYTES = 900_000;

function requireDocumentId(value, label) {
  const id = String(value ?? "");
  if (!/^[A-Za-z0-9_-]+$/.test(id)) {
    throw new Error(`Invalid ${label} document ID`);
  }
  return id;
}

function firestoreData(value) {
  return JSON.parse(JSON.stringify(value));
}

function assertDocumentSize(write) {
  const bytes = Buffer.byteLength(JSON.stringify(write.data));
  if (bytes > MAX_DOCUMENT_BYTES) {
    throw new Error(
      `${write.collection}/${write.id} is ${bytes} bytes; split it before importing`,
    );
  }
}

export function createFirestoreWrites(snapshot, importId) {
  if (!Array.isArray(snapshot.clubs) || !Array.isArray(snapshot.tournaments)) {
    throw new Error("The snapshot does not contain clubs and tournaments arrays");
  }

  const clubs = snapshot.clubs.map((club) => ({
    collection: "clubs",
    id: requireDocumentId(club.clubId ?? club.id, "club"),
    data: {
      ...firestoreData(club),
      source: "aahba",
      importId,
    },
  }));
  const tournaments = snapshot.tournaments.map((tournament) => ({
    collection: "tournaments",
    id: requireDocumentId(tournament.id, "tournament"),
    data: {
      ...firestoreData(tournament),
      source: "aahba",
      importId,
    },
  }));
  const writes = [...clubs, ...tournaments];

  for (const write of writes) assertDocumentSize(write);
  return writes;
}

export async function createFirestore({
  projectId,
  databaseId,
  serviceAccountPath,
}) {
  const credential = serviceAccountPath
    ? cert(JSON.parse(await readFile(serviceAccountPath, "utf8")))
    : applicationDefault();
  const app = initializeApp(
    { credential, projectId },
    `ahba-import-${process.pid}-${Date.now()}`,
  );

  return { app, db: getFirestore(app, databaseId) };
}

export async function importSnapshotToFirestore(
  snapshot,
  { db, onProgress = () => {} },
) {
  const runReference = db.collection("importRuns").doc();
  const writes = createFirestoreWrites(snapshot, runReference.id);
  const runData = {
    source: snapshot.source,
    filters: snapshot.filters,
    stats: snapshot.stats,
    sourceGeneratedAt: snapshot.generatedAt,
    status: "running",
    startedAt: FieldValue.serverTimestamp(),
  };

  await runReference.set(runData);
  onProgress(`Started import run ${runReference.id}`);

  try {
    for (let offset = 0; offset < writes.length; offset += BATCH_SIZE) {
      const chunk = writes.slice(offset, offset + BATCH_SIZE);
      const batch = db.batch();
      for (const write of chunk) {
        batch.set(db.collection(write.collection).doc(write.id), {
          ...write.data,
          updatedAt: FieldValue.serverTimestamp(),
        });
      }
      await batch.commit();
      onProgress(`Committed ${Math.min(offset + BATCH_SIZE, writes.length)}/${writes.length} documents`);
    }

    const verification = {};
    if (writes.length > 0) {
      const sample = writes[writes.length - 1];
      const document = await db.collection(sample.collection).doc(sample.id).get();
      if (!document.exists) {
        throw new Error(`Read-back verification failed for ${sample.collection}/${sample.id}`);
      }
      verification.sample = `${sample.collection}/${sample.id}`;
    }

    const knownIds = [
      ...new Set([
        ...snapshot.tournaments.map((tournament) => String(tournament.id)),
        ...writes
          .filter((write) => write.collection === "tournaments")
          .map((write) => write.id),
      ]),
    ].sort();
    await writeFile(
      new URL("../../src/data/tournament-ids.json", import.meta.url),
      `${JSON.stringify(knownIds, null, 2)}\n`,
      "utf8",
    );

    await runReference.update({
      status: "completed",
      documentsWritten: writes.length,
      completedAt: FieldValue.serverTimestamp(),
    });

    return {
      importId: runReference.id,
      documentsWritten: writes.length,
      ...verification,
    };
  } catch (error) {
    await runReference.update({
      status: "failed",
      completedAt: FieldValue.serverTimestamp(),
    });
    throw error;
  }
}
