import { DIVISIONS } from "../data/divisions.js";
import { DISTRICTS } from "../data/districts.js";
import type { Division, DivisionWithDistricts } from "../types/index.js";
import { normalizeCompare } from "./text.js";

const BY_ID = new Map<string, Division>(DIVISIONS.map((d) => [d.id, d]));

export const getAllDivisions = (): readonly Division[] => DIVISIONS;

export const getDivisionById = (id: string): Division | undefined => BY_ID.get(id);

export const getDivisionByName = (name: string): Division | undefined => {
  const q = normalizeCompare(name);
  return DIVISIONS.find((d) => d.name.toLowerCase() === q);
};

export const getDivisionWithDistricts = (id: string): DivisionWithDistricts | undefined => {
  const division = BY_ID.get(id);
  if (!division) return undefined;
  const districts = DISTRICTS.filter((d) => d.divisionId === id);
  return Object.freeze({ ...division, districts: Object.freeze(districts) });
};
