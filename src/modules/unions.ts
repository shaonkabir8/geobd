import { UNIONS } from "../data/unions.js";
import type { Union } from "../types/index.js";
import { normalizeCompare, normalizeText } from "./text.js";

const BY_ID = new Map<string, Union>(UNIONS.map((u) => [u.id, u]));

export const getAllUnions = (): readonly Union[] => UNIONS;

export const getUnionById = (id: string): Union | undefined => BY_ID.get(id);

export const getUnionByName = (name: string): Union | undefined => {
  const q = normalizeCompare(name);
  return UNIONS.find((u) => u.name.toLowerCase() === q);
};

export const getUnionsByUpazila = (upazilaId: string): readonly Union[] =>
  Object.freeze(UNIONS.filter((u) => u.upazilaId === upazilaId));

export const getUnionsByPostalCode = (postalCode: string): readonly Union[] => {
  const q = normalizeText(postalCode);
  if (!q) return Object.freeze([]);
  return Object.freeze(UNIONS.filter((u) => u.postalCode === q));
};
