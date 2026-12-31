import { THANAS } from "../data/thanas.js";
import type { Thana, ThanaType } from "../types/index.js";
import { normalizeCompare } from "./text.js";

const BY_ID = new Map<string, Thana>(THANAS.map((t) => [t.id, t]));

export const getAllThanas = (): readonly Thana[] => THANAS;

export const getThanaById = (id: string): Thana | undefined => BY_ID.get(id);

export const getThanaByName = (name: string): Thana | undefined => {
  const q = normalizeCompare(name);
  return THANAS.find((t) => t.name.toLowerCase() === q);
};

export const getThanasByType = (type: ThanaType): readonly Thana[] =>
  Object.freeze(THANAS.filter((t) => t.type === type));

export const getThanasByDistrict = (districtId: string): readonly Thana[] =>
  Object.freeze(THANAS.filter((t) => t.districtId === districtId));
