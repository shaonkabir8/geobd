import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  getAllDivisions, getAllDistricts, getAllUpazilas, getAllUnions,
  getAllCityCorporations, getAllWards, getAllThanas,
} from "../src/index.js";

const ids = (xs: readonly { id: string }[]) => new Set(xs.map((x) => x.id));

describe("record counts", () => {
  it("matches the administrative totals from the spec", () => {
    assert.equal(getAllDivisions().length, 8);
    assert.equal(getAllDistricts().length, 64);
    assert.equal(getAllUpazilas().length, 495);
    assert.equal(getAllUnions().length, 4599);
    assert.equal(getAllCityCorporations().length, 12);
    assert.equal(getAllWards().length, 462);
    assert.equal(getAllThanas().length, 639);
  });
});

describe("referential integrity", () => {
  const divisions = ids(getAllDivisions());
  const districts = ids(getAllDistricts());
  const upazilas = ids(getAllUpazilas());
  const unions = ids(getAllUnions());
  const cityCorps = ids(getAllCityCorporations());

  it("has no duplicate IDs in any entity", () => {
    for (const [name, list] of [
      ["divisions", getAllDivisions()], ["districts", getAllDistricts()],
      ["upazilas", getAllUpazilas()], ["unions", getAllUnions()],
      ["cityCorporations", getAllCityCorporations()], ["wards", getAllWards()],
      ["thanas", getAllThanas()],
    ] as const) {
      assert.equal(ids(list).size, list.length, `duplicate id in ${name}`);
    }
  });

  it("has zero orphan foreign keys", () => {
    assert.equal(getAllDistricts().filter((d) => !divisions.has(d.divisionId)).length, 0);
    assert.equal(getAllUpazilas().filter((u) => !districts.has(u.districtId)).length, 0);
    assert.equal(getAllUnions().filter((u) => !upazilas.has(u.upazilaId)).length, 0);
    assert.equal(getAllCityCorporations().filter((c) => !districts.has(c.districtId)).length, 0);
    assert.equal(getAllWards().filter((w) => !cityCorps.has(w.cityCorpId)).length, 0);
    assert.equal(getAllThanas().filter((t) => t.upazilaId !== null && !upazilas.has(t.upazilaId)).length, 0);
    assert.equal(getAllThanas().filter((t) => !districts.has(t.districtId)).length, 0);
    assert.equal(getAllThanas().filter((t) => t.cityCorpId !== null && !cityCorps.has(t.cityCorpId)).length, 0);
  });

  it("uses NFC-normalized Bangla names throughout", () => {
    const all = [
      ...getAllDivisions(), ...getAllDistricts(), ...getAllUpazilas(),
      ...getAllUnions(), ...getAllCityCorporations(), ...getAllWards(), ...getAllThanas(),
    ];
    const denormalized = all.filter((r) => r.nameBn.normalize("NFC") !== r.nameBn);
    assert.equal(denormalized.length, 0);
  });
});

describe("coordinate coverage (documents the known gap)", () => {
  it("reports exactly the matched coordinate counts produced by the build", () => {
    const withCoords = (xs: readonly { latitude?: number }[]) => xs.filter((x) => x.latitude !== undefined).length;
    assert.equal(withCoords(getAllDivisions()), 8);
    assert.equal(withCoords(getAllDistricts()), 64);
    assert.equal(withCoords(getAllUpazilas()), 489);
    assert.equal(withCoords(getAllUnions()), 4293);
  });
});
