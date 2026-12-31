import { UPAZILAS } from "../data/upazilas.js";
import { UNIONS } from "../data/unions.js";
import type { Upazila, UpazilaWithUnions } from "../types/index.js";
import { normalizeCompare } from "./text.js";

const BY_ID = new Map<string, Upazila>(UPAZILAS.map((u) => [u.id, u]));

export const getAllUpazilas = (): readonly Upazila[] => UPAZILAS;

export const getUpazilaById = (id: string): Upazila | undefined => BY_ID.get(id);

export const getUpazilaByName = (name: string): Upazila | undefined => {
  const q = normalizeCompare(name);
  return UPAZILAS.find((u) => u.name.toLowerCase() === q);
};

export const getUpazilasByDistrict = (districtId: string): readonly Upazila[] =>
  Object.freeze(UPAZILAS.filter((u) => u.districtId === districtId));

export const getUpazilaWithUnions = (id: string): UpazilaWithUnions | undefined => {
  const upazila = BY_ID.get(id);
  if (!upazila) return undefined;
  const unions = UNIONS.filter((u) => u.upazilaId === id);
  return Object.freeze({ ...upazila, unions: Object.freeze(unions) });
};
