import { test } from "node:test";
import { strict as assert } from "node:assert";
import { duffyLines, lalasLines, promiseLines, infantSizes, diaperPresentations } from "./product-catalog";

test("Lalas daytime line measures 23 cm", () => {
  assert.equal(lalasLines.find((line) => line.id === "balance")?.lengthCm, 23);
});
test("Lalas daytime and nighttime line measures 28 cm", () => {
  assert.equal(lalasLines.find((line) => line.id === "intense")?.lengthCm, 28);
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
test("infant size weights match pages 12 and 14", () => {
  assert.deepEqual(infantSizes.map(({ weight }) => weight), ["Hasta 6 kg", "5 a 9,5 kg", "8,5 a 12 kg", "11 a 14 kg", "+13 kg"]);
});
test("Cotton megapack quantities match page 14", () => {
  assert.deepEqual(diaperPresentations.cotton[0].quantities, [24, 24, 20, 18, 17]);
});
test("Cotton hiperpack quantities match page 14", () => {
  assert.deepEqual(diaperPresentations.cotton[1].quantities, [40, 36, 32, 28, 26]);
});
test("Cotton Mega Ahorro has no small size and matches page 14", () => {
  assert.deepEqual(diaperPresentations.cotton[2].quantities, [null, 52, 48, 44, 42]);
});
test("Promise elastic waist belongs to Premium, not Confort", () => {
  const premium = promiseLines.find(line => line.name === "Promise Premium");
  const confort = promiseLines.find(line => line.name === "Promise Confort");
  assert.ok(premium?.features.some(feature => feature === "Cintura elástica"));
  assert.equal(confort?.features.some(feature => String(feature) === "Cintura elástica"), false);
});
