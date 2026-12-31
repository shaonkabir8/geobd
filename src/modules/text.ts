// Normalizes user-supplied text for comparison. NFC keeps Bangla code points
// consistent regardless of how the input was composed. No regex is used, so
// untrusted input cannot trigger catastrophic backtracking (ReDoS).
export const normalizeText = (value: string): string => value.normalize("NFC").trim();

export const normalizeCompare = (value: string): string => normalizeText(value).toLowerCase();
