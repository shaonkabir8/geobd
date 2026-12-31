import type { FullLocation, FullUrbanLocation } from "../types/index.js";
import { getCityCorporationById } from "./city-corporations.js";
import { getDistrictById } from "./districts.js";
import { getDivisionById } from "./divisions.js";
import { getUnionById, getAllUnions } from "./unions.js";
import { getUpazilaById } from "./upazilas.js";
import { getWardById } from "./wards.js";
import { normalizeCompare } from "./text.js";

// Resolves union -> upazila -> district -> division.
export const getFullLocation = (unionId: string): FullLocation | undefined => {
  const union = getUnionById(unionId);
  if (!union) return undefined;
  const upazila = getUpazilaById(union.upazilaId);
  if (!upazila) return undefined;
  const district = getDistrictById(upazila.districtId);
  if (!district) return undefined;
  const division = getDivisionById(district.divisionId);
  if (!division) return undefined;
  return Object.freeze({ division, district, upazila, union });
};

// Resolves by union English name, optionally narrowed to an upazila id.
export const getFullLocationByUnion = (unionName: string, upazilaId?: string): FullLocation | undefined => {
  const q = normalizeCompare(unionName);
  if (!q) return undefined;
  const match = getAllUnions().find(
    (u) => u.name.toLowerCase() === q && (upazilaId === undefined || u.upazilaId === upazilaId),
  );
  return match ? getFullLocation(match.id) : undefined;
};

// Resolves ward -> city corporation -> district -> division.
export const getFullUrbanLocationByWard = (wardId: string): FullUrbanLocation | undefined => {
  const ward = getWardById(wardId);
  if (!ward) return undefined;
  const cityCorporation = getCityCorporationById(ward.cityCorpId);
  if (!cityCorporation) return undefined;
  const district = getDistrictById(cityCorporation.districtId);
  if (!district) return undefined;
  const division = getDivisionById(district.divisionId);
  if (!division) return undefined;
  return Object.freeze({ division, district, cityCorporation, ward });
};
