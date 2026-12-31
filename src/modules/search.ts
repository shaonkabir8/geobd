import { DIVISIONS } from "../data/divisions.js";
import { DISTRICTS } from "../data/districts.js";
import { UPAZILAS } from "../data/upazilas.js";
import { UNIONS } from "../data/unions.js";
import { CITY_CORPORATIONS } from "../data/city_corporations.js";
import { THANAS } from "../data/thanas.js";
import { AREAS } from "../data/areas.js";
import { VILLAGES } from "../data/villages.js";
import type { Area, CityCorporation, District, Division, Thana, Union, Upazila, Village } from "../types/index.js";
import { normalizeCompare, normalizeText } from "./text.js";

interface Named {
  name: string;
  nameBn: string;
}

// Case-insensitive substring match on English name and Bangla name.
// Empty or whitespace-only queries return an empty array.
const searchNamed = <T extends Named>(items: readonly T[], query: string): readonly T[] => {
  const q = normalizeCompare(query);
  if (!q) return Object.freeze([]);
  const bn = normalizeText(query);
  return Object.freeze(
    items.filter((i) => i.name.toLowerCase().includes(q) || normalizeText(i.nameBn).includes(bn)),
  );
};

export const searchDivisions = (query: string): readonly Division[] => searchNamed(DIVISIONS, query);
export const searchDistricts = (query: string): readonly District[] => searchNamed(DISTRICTS, query);
export const searchUpazilas = (query: string): readonly Upazila[] => searchNamed(UPAZILAS, query);
export const searchUnions = (query: string): readonly Union[] => searchNamed(UNIONS, query);
export const searchCityCorporations = (query: string): readonly CityCorporation[] =>
  searchNamed(CITY_CORPORATIONS, query);
export const searchThanas = (query: string): readonly Thana[] => searchNamed(THANAS, query);
export const searchAreas = (query: string): readonly Area[] => searchNamed(AREAS, query);
export const searchVillages = (query: string): readonly Village[] => searchNamed(VILLAGES, query);
