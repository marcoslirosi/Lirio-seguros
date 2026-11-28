import { describe, test } from "node:test";
import { strict as assert } from "node:assert";
import { corporate } from "./corporate";

describe("catalog corporate facts", () => {
  test("team comprises 90 employees", () => assert.equal(corporate.employees, 90));
  test("production area is 30,000 square metres", () => assert.equal(corporate.productionAreaM2, 30_000));
  test("plant has 7 production lines", () => assert.equal(corporate.productionLines, 7));
  test("capacity exceeds 108 million units", () => {
    assert.equal(corporate.capacityUnits, 108_000_000);
    assert.equal(corporate.capacityIsMinimum, true);
  });
  test("catalog does not specify a capacity period", () => assert.equal(corporate.capacityPeriod, null));
  test("company tax identifier matches catalog", () => assert.equal(corporate.taxId, "30-71592069-3"));
  test("contact email matches the institutional catalog", () => assert.equal(corporate.contactEmail, "servicioalcliente@zanhang.com.ar"));
  test("official phone is dialable without changing its digits", () => {
    assert.equal(corporate.contactPhone, "+54 11 3220 7888");
    assert.equal(corporate.contactPhoneHref, "tel:+541132207888");
  });
});