import { test } from "node:test";
import { strict as assert } from "node:assert";
import { lalasLines } from "./product-catalog";

test("Lalas daytime line measures 23 cm", () => {
  assert.equal(lalasLines.find((line) => line.name === "Diurna")?.lengthCm, 23);
});
test("Lalas daytime and nighttime line measures 28 cm", () => {
  assert.equal(lalasLines.find((line) => line.name === "Diurna & nocturna")?.lengthCm, 28);
});