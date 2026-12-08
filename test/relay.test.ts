import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import { draft, judge, type Fixture } from "../src/relay.ts";

test("billing draft will not move money", () => {
  const result = draft("I was charged twice on the April invoice");
  assert.equal(result.intent, "billing");
  assert.match(result.reply, /can't move money/);
});

test("fixture keeps the shift row red", () => {
  const rows = JSON.parse(fs.readFileSync(new URL("../fixtures/drafts.json", import.meta.url), "utf8")) as Fixture[];
  const judged = Object.fromEntries(rows.map((row) => [row.id, judge(row)]));
  assert.equal(judged.billing.passed, true);
  assert.equal(judged["shift-key"].passed, false);
});
