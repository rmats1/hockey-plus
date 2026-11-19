import assert from "node:assert/strict";
import test from "node:test";

import { createFirestoreWrites } from "./firestore.mjs";

test("creates deterministic club and tournament writes", () => {
  const writes = createFirestoreWrites(
    {
      clubs: [{ clubId: "42", club: "Club", ignored: undefined }],
      tournaments: [{ id: "00000329", name: "Damas A", detail: { fases: [] } }],
    },
    "import-1",
  );

  assert.equal(writes.length, 2);
  assert.equal(writes[0].collection, "clubs");
  assert.equal(writes[0].id, "42");
  assert.equal(writes[0].data.importId, "import-1");
  assert.equal("ignored" in writes[0].data, false);
  assert.equal(writes[1].collection, "tournaments");
  assert.equal(writes[1].id, "00000329");
});

test("rejects unsafe Firestore document IDs", () => {
  assert.throws(
    () =>
      createFirestoreWrites(
        { clubs: [{ clubId: "club/invalid" }], tournaments: [] },
        "import-1",
      ),
    /Invalid club document ID/,
  );
});

test("rejects documents before they approach the Firestore size limit", () => {
  assert.throws(
    () =>
      createFirestoreWrites(
        {
          clubs: [],
          tournaments: [{ id: "large", detail: { value: "x".repeat(900_000) } }],
        },
        "import-1",
      ),
    /split it before importing/,
  );
});
