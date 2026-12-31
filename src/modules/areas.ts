import { AREAS } from "../data/areas.js";
import type { Area, AreaType, AreaWithVillages } from "../types/index.js";
import { VILLAGES } from "../data/villages.js";

const BY_ID = new Map<string, Area>(AREAS.map((a) => [a.id, a]));

export const getAllAreas = (): readonly Area[] => AREAS;

export const getAreaById = (id: string): Area | undefined => BY_ID.get(id);

export const getAreasByType = (type: AreaType): readonly Area[] =>
  Object.freeze(AREAS.filter((a) => a.type === type));

// Pourashava localities (see docs/data-quality.md before relying on these as municipalities).
export const getPourashavas = (): readonly Area[] => getAreasByType("pourashava");

export const getUnionAreas = (): readonly Area[] => getAreasByType("union");

export const getAreasByParent = (parentId: string): readonly Area[] =>
  Object.freeze(AREAS.filter((a) => a.parentId === parentId));

export const getAreaWithVillages = (id: string): AreaWithVillages | undefined => {
  const area = BY_ID.get(id);
  if (!area) return undefined;
  const villages = VILLAGES.filter((v) => v.areaId === id);
  return Object.freeze({ ...area, villages: Object.freeze(villages) });
};
