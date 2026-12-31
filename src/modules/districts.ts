import { DISTRICTS } from "../data/districts.js";
import { UPAZILAS } from "../data/upazilas.js";
import type { District, DistrictWithUpazilas } from "../types/index.js";
import { normalizeCompare } from "./text.js";

const BY_ID = new Map<string, District>(DISTRICTS.map((d) => [d.id, d]));

export const getAllDistricts = (): readonly District[] => DISTRICTS;

export const getDistrictById = (id: string): District | undefined => BY_ID.get(id);

export const getDistrictByName = (name: string): District | undefined => {
  const q = normalizeCompare(name);
  return DISTRICTS.find((d) => d.name.toLowerCase() === q);
};

export const getDistrictsByDivision = (divisionId: string): readonly District[] =>
  Object.freeze(DISTRICTS.filter((d) => d.divisionId === divisionId));

export const getDistrictWithUpazilas = (id: string): DistrictWithUpazilas | undefined => {
  const district = BY_ID.get(id);
  if (!district) return undefined;
  const upazilas = UPAZILAS.filter((u) => u.districtId === id);
  return Object.freeze({ ...district, upazilas: Object.freeze(upazilas) });
};
