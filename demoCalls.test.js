import test from "node:test";
import assert from "node:assert/strict";
import { getDemoCalls } from "../src/demoCalls.js";
test("demo calls are synthetic, complete and have no recording links", () => {
  const rows = getDemoCalls(new Date(2026, 11, 20, 12));
  assert.equal(rows.length, 8);
  assert.equal(rows.filter(r => r.Date === rows[0].Date).length, 4);
  assert.ok(rows.every(r => r["Caller Number"].startsWith("Guest ") && r["Recording URL"] === ""));
  assert.ok(rows.every(r => r.Date && r.Duration && r.Summary));
});
