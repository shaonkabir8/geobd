import { WARDS } from "../data/wards.js";
import type { Ward } from "../types/index.js";

const BY_ID = new Map<string, Ward>(WARDS.map((w) => [w.id, w]));

export const getAllWards = (): readonly Ward[] => WARDS;

export const getWardById = (id: string): Ward | undefined => BY_ID.get(id);

export const getWardsByCityCorporation = (cityCorpId: string): readonly Ward[] =>
  Object.freeze(WARDS.filter((w) => w.cityCorpId === cityCorpId));
