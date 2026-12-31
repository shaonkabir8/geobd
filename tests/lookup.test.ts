import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  getFullLocation, getFullLocationByUnion, getFullUrbanLocationByWard,
  getDivisionWithDistricts, getDistrictWithUpazilas, getUpazilaWithUnions,
  getCityCorporationWithWards,
} from "../src/index.js";

describe("location resolvers", () => {
  it("resolves a union to its full rural hierarchy", () => {
    const loc = getFullLocation("uni-0001");
    assert.ok(loc);
    assert.equal(loc.union.id, "uni-0001");
    assert.equal(loc.upazila.id, loc.union.upazilaId);
    assert.equal(loc.district.id, loc.upazila.districtId);
    assert.equal(loc.division.id, loc.district.divisionId);
  });

  it("returns undefined for an unknown union", () => {
    assert.equal(getFullLocation("uni-9999"), undefined);
  });

  it("resolves a union by name, optionally narrowed by upazila", () => {
    const byName = getFullLocationByUnion("Subil Union");
    assert.equal(byName?.union.id, "uni-0001");
    assert.equal(getFullLocationByUnion("Subil Union", "upa-999"), undefined);
  });

  it("resolves a ward to its full urban hierarchy", () => {
    const loc = getFullUrbanLocationByWard("ward-0001");
    assert.ok(loc);
    assert.equal(loc.ward.cityCorpId, loc.cityCorporation.id);
    assert.equal(loc.district.id, loc.cityCorporation.districtId);
    assert.equal(loc.division.id, loc.district.divisionId);
  });
});

describe("composite getters", () => {
  it("nests districts under their division", () => {
    const div = getDivisionWithDistricts("div-01");
    assert.ok(div);
    assert.ok(div.districts.length > 0);
    assert.ok(div.districts.every((d) => d.divisionId === "div-01"));
  });

  it("nests upazilas under their district", () => {
    const dis = getDistrictWithUpazilas("dis-01");
    assert.ok(dis);
    assert.ok(dis.upazilas.every((u) => u.districtId === "dis-01"));
  });

  it("nests unions under their upazila", () => {
    const upa = getUpazilaWithUnions("upa-089");
    assert.ok(upa);
    assert.ok(upa.unions.length > 0);
    assert.ok(upa.unions.every((u) => u.upazilaId === "upa-089"));
  });

  it("nests wards under their city corporation", () => {
    const cc = getCityCorporationWithWards("cc-01");
    assert.ok(cc);
    assert.equal(cc.wards.length, cc.totalWards);
  });
});
