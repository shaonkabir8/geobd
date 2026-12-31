import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  searchDivisions, searchDistricts, searchUnions, getUnionsByPostalCode,
  getDivisionById, getDivisionByName, getAllDistricts, getAllUpazilas, searchUpazilas,
} from "../src/index.js";

describe("search", () => {
  it("returns an empty array for empty or whitespace queries", () => {
    assert.deepEqual([...searchDivisions("")], []);
    assert.deepEqual([...searchDivisions("   ")], []);
    assert.deepEqual([...searchUnions("")], []);
  });

  it("is case-insensitive on English names", () => {
    const lower = searchDivisions("dhaka").map((d) => d.id);
    const upper = searchDivisions("DHAKA").map((d) => d.id);
    assert.deepEqual(lower, upper);
    assert.ok(lower.includes("div-01"));
  });

  it("matches Bangla names", () => {
    assert.ok(searchDivisions("ঢাকা").some((d) => d.id === "div-01"));
  });

  it("finds records when the query is decomposed (NFD) Bangla text", () => {
    const record = getAllUpazilas().find((u) => u.nameBn.normalize("NFD") !== u.nameBn);
    assert.ok(record, "expected at least one name that differs between NFC and NFD");
    const hits = searchUpazilas(record.nameBn.normalize("NFD")).map((u) => u.id);
    assert.ok(hits.includes(record.id));
  });

  it("treats regex metacharacters as literal text", () => {
    assert.deepEqual([...searchDistricts(".*")], []);
    assert.deepEqual([...searchDistricts("(a+)+$")], []);
  });

  it("returns frozen result arrays that cannot be mutated", () => {
    const results = searchDivisions("dhaka");
    assert.ok(Object.isFrozen(results));
    assert.throws(() => (results as unknown as unknown[]).push({}), TypeError);
  });
});

describe("lookups and immutability", () => {
  it("resolves divisions by id and name", () => {
    assert.equal(getDivisionById("div-01")?.name, "Dhaka");
    assert.equal(getDivisionByName("DHAKA")?.id, "div-01");
    assert.equal(getDivisionById("does-not-exist"), undefined);
  });

  it("does not let consumers mutate dataset records", () => {
    const district = getAllDistricts()[0];
    assert.ok(Object.isFrozen(district));
    assert.throws(() => {
      (district as unknown as { name: string }).name = "tampered";
    }, TypeError);
    assert.notEqual(getAllDistricts()[0].name, "tampered");
  });

  it("looks up unions by postal code and returns an empty result for empty input", () => {
    const hits = getUnionsByPostalCode("3500");
    assert.ok(hits.length > 0);
    assert.ok(hits.every((u) => u.postalCode === "3500"));
    assert.deepEqual([...getUnionsByPostalCode("")], []);
  });
});
