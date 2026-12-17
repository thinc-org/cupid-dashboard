import { test } from "node:test";
import assert from "node:assert/strict";
import { en } from "../lib/i18n/messages/en";
import { th } from "../lib/i18n/messages/th";
import { AGE_BAND_KEYS } from "../lib/insights/audience";
import {
  formatInsightLabel,
  getEnumOptions,
  ROLLED_OTHER_KEY,
} from "../lib/insights/enums";
import {
  formatCount,
  formatShortDate,
  formatFullDate,
} from "../components/insights/formatters";

test("catalogs have identical nested keys and nonempty translations", () => {
  function check(left: unknown, right: unknown) {
    if (typeof left === "string") {
      assert.ok(left.trim() && typeof right === "string" && right.trim());
      return;
    }
    assert.ok(
      left && right && typeof left === "object" && typeof right === "object",
    );
    assert.deepEqual(Object.keys(left).sort(), Object.keys(right).sort());
    for (const [key, value] of Object.entries(left))
      check(value, Reflect.get(right, key));
  }
  check(en, th);
});
test("every canonical option has Thai text and keeps its API key", () => {
  for (const dimension of [
    "faculty",
    "year",
    "gender",
    "relationshipGoal",
    "onboarded",
    "paused",
    "value",
    "interest",
  ] as const) {
    const options = getEnumOptions(dimension, "th");
    assert.deepEqual(
      options.map(([key]) => key),
      getEnumOptions(dimension, "en").map(([key]) => key),
    );
    for (const [key, label] of options) {
      assert.match(label, /[ก-๙]/, key);
      assert.notEqual(label, key);
    }
  }
  for (const key of [
    ...AGE_BAND_KEYS,
    ROLLED_OTHER_KEY,
    "unknown",
    "no-restriction",
  ]) {
    const label = formatInsightLabel("ageBand", key, "th");
    if (/^\d/.test(key)) assert.equal(label, key);
    else assert.match(label, /[ก-๙]/);
  }
  assert.equal(formatInsightLabel("gender", "other", "th"), "ไม่ระบุ");
});
test("Thai dates use Gregorian years, UTC and Arabic digits", () => {
  const day = "2026-11-02";
  assert.equal(formatCount(1234, "th"), "1,234");
  assert.equal(formatShortDate(day, "en"), "Nov 2");
  assert.equal(formatShortDate(day, "th"), "2 พ.ย.");
  assert.equal(formatFullDate(day, "th"), "2 พ.ย. 2026");
  assert.equal(formatFullDate(day), "Nov 2, 2026");
});
