import { CITY_CORPORATIONS } from "../data/city_corporations.js";
import { WARDS } from "../data/wards.js";
import type { CityCorporation, CityCorporationWithWards } from "../types/index.js";
import { normalizeCompare } from "./text.js";

const BY_ID = new Map<string, CityCorporation>(CITY_CORPORATIONS.map((c) => [c.id, c]));

export const getAllCityCorporations = (): readonly CityCorporation[] => CITY_CORPORATIONS;

export const getCityCorporationById = (id: string): CityCorporation | undefined => BY_ID.get(id);

export const getCityCorporationByName = (name: string): CityCorporation | undefined => {
  const q = normalizeCompare(name);
  return CITY_CORPORATIONS.find((c) => c.name.toLowerCase() === q || c.shortName.toLowerCase() === q);
};

export const getCityCorporationsByDistrict = (districtId: string): readonly CityCorporation[] =>
  Object.freeze(CITY_CORPORATIONS.filter((c) => c.districtId === districtId));

export const getCityCorporationWithWards = (id: string): CityCorporationWithWards | undefined => {
  const cc = BY_ID.get(id);
  if (!cc) return undefined;
  const wards = WARDS.filter((w) => w.cityCorpId === id);
  return Object.freeze({ ...cc, wards: Object.freeze(wards) });
};
