import { VILLAGES } from "../data/villages.js";
import { AREAS } from "../data/areas.js";
import type { Area, Village } from "../types/index.js";

const BY_ID = new Map<string, Village>(VILLAGES.map((v) => [v.id, v]));
const AREA_BY_ID = new Map<string, Area>(AREAS.map((a) => [a.id, a]));

export const getAllVillages = (): readonly Village[] => VILLAGES;

export const getVillageById = (id: string): Village | undefined => BY_ID.get(id);

export const getVillagesByArea = (areaId: string): readonly Village[] =>
  Object.freeze(VILLAGES.filter((v) => v.areaId === areaId));

export const getVillageArea = (villageId: string): Area | undefined => {
  const village = BY_ID.get(villageId);
  return village ? AREA_BY_ID.get(village.areaId) : undefined;
};
