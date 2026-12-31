# Changelog

## 1.0.0

First stable release. Merges three MIT-licensed Bangladesh geographic datasets into one typed package.

### Added
- Villages (94) and pourashava and union localities (238 areas) from `@olism/bd-geo`, with `getAllAreas`, `getAreaById`, `getPourashavas`, `getUnionAreas`, `getAreasByParent`, `getAreaWithVillages`, `getAllVillages`, `getVillageById`, `getVillagesByArea`, `getVillageArea`, `searchAreas`, and `searchVillages`.
- Thana coordinates for 49 metropolitan and sub-district thanas.
- Coordinates for all 12 city corporations.
- Upazila coordinates for 489 of 495 upazilas, sourced from `@olism/bd-geo` first and `bangladesh-geocode` as fallback.
- `docs/data-quality.md`, a generated report of coverage, cross-source disagreements, and dataset notes.
- Bounding-box test: every coordinate must lie within Bangladesh.

### Changed
- Divisions and districts take coordinates from `@olism/bd-geo`, falling back to `bangladesh-geocode`.
- Data modules are generated from three sources with explicit precedence.

### Known limitations
- Unions have coordinates for 4,293 of 4,599 records.
- Villages cover only 10 unions and 94 villages. The upstream dataset is not complete.
- The 228 "pourashava" areas are sub-municipal localities from the upstream dataset, not verified municipal boundaries.
- 19 upazila coordinates and 1 district coordinate differ by more than 25 km between sources. See `docs/data-quality.md`.
- 23 areas have no linkable parent and carry `parentId: null`.
- Bogura's city corporation is excluded because no ward data is available to satisfy the `totalWards` field.
- Wards have no coordinates.
