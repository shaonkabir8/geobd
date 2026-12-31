import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  getAllAreas, getAllVillages, getAllUpazilas, getAllThanas,
  getPourashavas, getUnionAreas, getAreaById, getVillagesByArea,
  getVillageArea, getAreaWithVillages, searchAreas, searchVillages,
  getAreasByParent, getAllCityCorporations, getAllDivisions, getAllDistricts, getAllUnions,
} from "../src/index.js";

const ids = (xs: readonly { id: string }[]) => new Set(xs.map((x) => x.id));

describe("areas and villages: counts", () => {
  it("loads the bd-geo localities and villages", () => {
    assert.equal(getAllAreas().length, 238);
    assert.equal(getPourashavas().length, 228);
    assert.equal(getUnionAreas().length, 10);
    assert.equal(getAllVillages().length, 94);
  });
});

describe("areas and villages: referential integrity", () => {
  it("has unique area and village IDs", () => {
    assert.equal(ids(getAllAreas()).size, getAllAreas().length);
    assert.equal(ids(getAllVillages()).size, getAllVillages().length);
  });

  it("links every linked area parent to a real upazila or thana", () => {
    const upazilas = ids(getAllUpazilas());
    const thanas = ids(getAllThanas());
    for (const a of getAllAreas()) {
      if (a.parentId === null) continue;
      if (a.parentKind === "upazila") assert.ok(upazilas.has(a.parentId), `orphan area ${a.id}`);
      else if (a.parentKind === "thana") assert.ok(thanas.has(a.parentId), `orphan area ${a.id}`);
      else assert.fail(`area ${a.id} has parentId without parentKind`);
    }
  });

  it("links every village to an existing area of type union", () => {
    for (const v of getAllVillages()) {
      const area = getAreaById(v.areaId);
      assert.ok(area, `village ${v.id} references missing area ${v.areaId}`);
      assert.equal(area.type, "union", `village ${v.id} is under a non-union area`);
    }
  });
});

describe("areas and villages: accessors", () => {
  it("returns villages for an area and the parent area for a village", () => {
    const first = getAllVillages()[0];
    assert.ok(getVillagesByArea(first.areaId).some((v) => v.id === first.id));
    assert.equal(getVillageArea(first.id)?.id, first.areaId);
  });

  it("nests villages under an area", () => {
    const area = getUnionAreas()[0];
    const nested = getAreaWithVillages(area.id);
    assert.ok(nested);
    assert.ok(nested.villages.every((v) => v.areaId === area.id));
  });

  it("filters areas by parent", () => {
    const parent = getAllAreas().find((a) => a.parentId !== null);
    assert.ok(parent?.parentId);
    assert.ok(getAreasByParent(parent.parentId).some((a) => a.id === parent.id));
  });

  it("searches areas and villages bilingually", () => {
    assert.ok(searchAreas("Ashulia").length > 0);
    assert.ok(searchVillages("কাঠগড়া").length > 0);
    assert.deepEqual([...searchAreas("")], []);
  });
});

describe("coordinates: sanity and bounds", () => {
  it("keeps every coordinate inside Bangladesh's bounding box", () => {
    const all = [
      ...getAllDivisions(), ...getAllDistricts(), ...getAllUpazilas(), ...getAllThanas(),
      ...getAllUnions(), ...getAllCityCorporations(), ...getAllAreas(), ...getAllVillages(),
    ];
    const outside = all.filter((r) => r.latitude !== undefined && r.longitude !== undefined &&
      (r.latitude < 20.5 || r.latitude > 26.7 || r.longitude < 88 || r.longitude > 92.7));
    assert.equal(outside.length, 0, `coordinates outside Bangladesh: ${outside.map((r) => r.id).join(", ")}`);
  });
});
