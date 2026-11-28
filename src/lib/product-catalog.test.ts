import { test } from "node:test";
import { strict as assert } from "node:assert";
import { duffyLines, lalasLines } from "./product-catalog";

test("Lalas daytime line measures 23 cm", () => {
  assert.equal(lalasLines.find((line) => line.name === "Diurna")?.lengthCm, 23);
});
test("Lalas daytime and nighttime line measures 28 cm", () => {
  assert.equal(lalasLines.find((line) => line.name === "Diurna & nocturna")?.lengthCm, 28);
});

test("Cotton offers three catalog formats", () => {
  assert.equal(duffyLines.find((line) => line.purchaseKey === "cotton")?.format, "Megapack · Hiperpack · Mega Ahorro");
});
test("Premium quantities match the catalog from P to XXG", () => {
  assert.equal(duffyLines.find((line) => line.purchaseKey === "premium")?.format, "40 · 40 · 36 · 32 · 30 unidades");
});
test("Junior has XXXG for over 18 kg and packs of 30 and 50", () => {
  const junior = duffyLines.find((line) => line.purchaseKey === "junior");
  assert.deepEqual(junior?.sizes, ["XXXG", "+18 kg"]);
  assert.equal(junior?.format, "Hiperpack x30 · Mega Ahorro x50");
});
test("Plastic lid wipes contain 48 units measuring 20 by 15 cm", () => {
  assert.deepEqual(duffyLines.find((line) => line.purchaseKey === "toallitas")?.sizes, ["48 unidades", "20 × 15 cm"]);
});
test("Duffy wipes are available with a flexible lid and Flip top", () => {
  const wipes = duffyLines.find((line) => line.purchaseKey === "toallitas");
  assert.deepEqual(wipes?.formats, ["Tapa flexible", "Flip top"]);
});