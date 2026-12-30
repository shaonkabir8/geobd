<h1 align="center">geobd</h1>

<p align="center">
  <strong>Strictly typed, zero-dependency Bangladesh geographic data.</strong><br />
  Divisions to villages, with coordinates, postal codes, and bilingual (English and বাংলা) search.
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/geobd"><img alt="npm version" src="https://img.shields.io/npm/v/geobd.svg?logo=npm&color=cb3837" /></a>
  <a href="https://www.npmjs.com/package/geobd"><img alt="npm downloads per month" src="https://img.shields.io/npm/dm/geobd.svg?logo=npm&color=cb3837" /></a>
  <a href="./LICENSE"><img alt="License: MIT" src="https://img.shields.io/npm/l/geobd.svg?color=blue" /></a>
  <img alt="Node.js 18 or later" src="https://img.shields.io/node/v/geobd.svg?logo=node.js&color=339933" />
  <img alt="TypeScript strict mode" src="https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white" />
  <img alt="Zero runtime dependencies" src="https://img.shields.io/badge/runtime%20dependencies-0-brightgreen" />
  <img alt="ESM and CommonJS" src="https://img.shields.io/badge/module-ESM%20%2B%20CJS-f7df1e?logo=javascript&logoColor=black" />
</p>

<p align="center">
  <img src="docs/assets/demo.gif" alt="A terminal session in which geobd searches Cumilla by name, finds Dhaka using a Bangla query, counts 192 unions with postal code 3500, resolves Subil Union to its full hierarchy, looks up the village Kathgora, and resolves ward 1 to Dhaka North City Corporation." width="780" />
</p>

---

## Table of contents

- [Features](#features)
- [Installation](#installation)
- [Quick start](#quick-start)
- [Data model](#data-model)
- [API reference](#api-reference)
- [Search](#search)
- [Data coverage](#data-coverage)
- [Known limitations](#known-limitations)
- [Data sources and quality](#data-sources-and-quality)
- [Design principles](#design-principles)
- [Development](#development)
- [Attribution](#attribution)
- [License](#license)

## Features

- **Complete administrative hierarchy.** 8 divisions, 64 districts, 495 upazilas, 639 thanas, 4,599 unions, 12 city corporations, and 462 wards.
- **Localities and villages.** 238 pourashava and union localities, and 94 villages, linked to their parents.
- **Postal data.** Every union has a post office and postal code, with lookup by code.
- **Coordinates.** Latitude and longitude on most records. Coverage is documented per entity below.
- **Bilingual search.** Case-insensitive search on English and Bangla names. Decomposed (NFD) Unicode input is normalized automatically.
- **Full-location resolvers.** Resolve a union to its upazila, district, and division, or a ward to its city corporation, district, and division.
- **Immutable by default.** Every returned record and array is deeply frozen. Mutating one throws a `TypeError`.
- **Zero runtime dependencies.** Ships ESM and CommonJS builds with TypeScript declarations.

## Installation

```sh
npm install geobd
```

Requires Node.js 18 or later. The test suite runs on Node.js 22. Works with ES modules or CommonJS.

## Quick start

```ts
import {
  searchDistricts,
  searchDivisions,
  getUnionsByPostalCode,
  getFullLocation,
  getFullUrbanLocationByWard,
} from "geobd";

searchDistricts("cumilla");      // [{ id: "dis-19", name: "Cumilla", nameBn: "কুমিল্লা", ... }]
searchDivisions("ঢাকা");          // [{ id: "div-01", name: "Dhaka", ... }]

getUnionsByPostalCode("3500").length;   // 192

getFullLocation("uni-0001");
// {
//   union:    { name: "Subil Union", postalCode: "3500", ... },
//   upazila:  { name: "Debidwar", ... },
//   district: { name: "Cumilla", ... },
//   division: { name: "Chattogram", ... },
// }

getFullUrbanLocationByWard("ward-0001");
// { ward: { wardNo: 1, ... }, cityCorporation: { name: "Dhaka North City Corporation", ... }, district, division }
```

CommonJS works the same way:

```js
const { getAllDivisions } = require("geobd");
```

## Data model

Every entity has a stable string `id`. Foreign keys always reference an existing parent, and the test suite verifies there are zero orphans.

```mermaid
erDiagram
    DIVISION ||--o{ DISTRICT : contains
    DISTRICT ||--o{ UPAZILA : contains
    DISTRICT ||--o{ CITY_CORPORATION : contains
    DISTRICT ||--o{ THANA : contains
    UPAZILA ||--o{ UNION : contains
    UPAZILA ||--o{ THANA : "may link to"
    CITY_CORPORATION ||--o{ WARD : contains
    AREA }o--o| UPAZILA : "may belong to"
    AREA }o--o| THANA : "may belong to"
    AREA ||--o{ VILLAGE : "union areas contain"

    DIVISION { string id string name string nameBn number latitude number longitude }
    DISTRICT { string id string name string nameBn string divisionId }
    UPAZILA { string id string name string nameBn string districtId }
    THANA { string id string type string districtId }
    UNION { string id string name string upazilaId string postalCode }
    CITY_CORPORATION { string id string name string districtId int totalWards }
    WARD { string id int wardNo string cityCorpId }
    AREA { string id string type string parentId }
    VILLAGE { string id string areaId }
```

ID formats: divisions `div-01`, districts `dis-19`, upazilas `upa-089`, unions `uni-0001`, city corporations `cc-01`, wards `ward-0001`, thanas `tha-0001`, pourashava areas `pou-0001`, union areas `uar-0114`, villages `vil-00001`.

## API reference

All functions are named exports from `geobd`. Getters return readonly, frozen data.

### Divisions

| Function | Returns |
| --- | --- |
| `getAllDivisions()` | all 8 divisions |
| `getDivisionById(id)` | one division, or `undefined` |
| `getDivisionByName(name)` | match on English name, case-insensitive |
| `getDivisionWithDistricts(id)` | division with its `districts` array |

### Districts

| Function | Returns |
| --- | --- |
| `getAllDistricts()` | all 64 districts |
| `getDistrictById(id)` | one district |
| `getDistrictByName(name)` | match on English name, case-insensitive |
| `getDistrictsByDivision(divisionId)` | districts in a division |
| `getDistrictWithUpazilas(id)` | district with its `upazilas` array |

### Upazilas

| Function | Returns |
| --- | --- |
| `getAllUpazilas()` | all 495 upazilas |
| `getUpazilaById(id)` | one upazila |
| `getUpazilaByName(name)` | match on English name |
| `getUpazilasByDistrict(districtId)` | upazilas in a district |
| `getUpazilaWithUnions(id)` | upazila with its `unions` array |

### Thanas

| Function | Returns |
| --- | --- |
| `getAllThanas()` | all 639 thanas |
| `getThanaById(id)` | one thana |
| `getThanaByName(name)` | match on English name |
| `getThanasByType(type)` | `"rural"`, `"sub-district"`, or `"metropolitan"` |
| `getThanasByDistrict(districtId)` | thanas in a district |

### Unions

| Function | Returns |
| --- | --- |
| `getAllUnions()` | all 4,599 unions |
| `getUnionById(id)` | one union |
| `getUnionByName(name)` | match on English name |
| `getUnionsByUpazila(upazilaId)` | unions in an upazila |
| `getUnionsByPostalCode(code)` | unions sharing a postal code |

### City corporations and wards

| Function | Returns |
| --- | --- |
| `getAllCityCorporations()` | all 12 city corporations |
| `getCityCorporationById(id)` | one city corporation |
| `getCityCorporationByName(name)` | match on English or short name |
| `getCityCorporationsByDistrict(districtId)` | city corporations in a district |
| `getCityCorporationWithWards(id)` | city corporation with its `wards` array |
| `getAllWards()` | all 462 wards |
| `getWardById(id)` | one ward |
| `getWardsByCityCorporation(cityCorpId)` | wards in a city corporation |

### Areas and villages

| Function | Returns |
| --- | --- |
| `getAllAreas()` | all 238 pourashava and union localities |
| `getAreaById(id)` | one area |
| `getAreasByType(type)` | `"pourashava"` or `"union"` |
| `getPourashavas()` | pourashava localities (see [limitations](#known-limitations)) |
| `getUnionAreas()` | union localities |
| `getAreasByParent(parentId)` | areas under an upazila or thana |
| `getAreaWithVillages(id)` | area with its `villages` array |
| `getAllVillages()` | all 94 villages |
| `getVillageById(id)` | one village |
| `getVillagesByArea(areaId)` | villages under a union area |
| `getVillageArea(villageId)` | the parent area of a village |

### Location resolvers

| Function | Returns |
| --- | --- |
| `getFullLocation(unionId)` | `{ union, upazila, district, division }` |
| `getFullLocationByUnion(unionName, upazilaId?)` | same, looked up by union name |
| `getFullUrbanLocationByWard(wardId)` | `{ ward, cityCorporation, district, division }` |

## Search

Every search function matches case-insensitively on the English name and the Bangla name, as a substring.

| Function | Searches |
| --- | --- |
| `searchDivisions(query)` | divisions |
| `searchDistricts(query)` | districts |
| `searchUpazilas(query)` | upazilas |
| `searchThanas(query)` | thanas |
| `searchUnions(query)` | unions |
| `searchCityCorporations(query)` | city corporations |
| `searchAreas(query)` | areas |
| `searchVillages(query)` | villages |

Behaviour to know about:

- Empty or whitespace-only queries return `[]`.
- Input is normalized to Unicode NFC before matching, so composed and decomposed Bangla text match the same records.
- Search does not use regular expressions, so user input cannot trigger catastrophic backtracking.
- Spellings are those in the dataset. Search for `cumilla`, not `comilla`.

## Data coverage

| Entity | With coordinates | Total |
| --- | ---: | ---: |
| Divisions | 8 | 8 |
| Districts | 64 | 64 |
| Upazilas | 489 | 495 |
| Thanas | 49 | 639 |
| Unions | 4,293 | 4,599 |
| City corporations | 12 | 12 |
| Areas | 238 | 238 |
| Villages | 94 | 94 |

## Known limitations

- **Villages are a subset.** They cover 10 unions and 94 villages. The upstream dataset is not complete.
- **Pourashava areas are localities, not municipalities.** The 228 records are sub-municipal areas such as blocks and housing societies. They are not verified municipal boundaries.
- **Partial coordinates for thanas and unions.** See [Data coverage](#data-coverage).
- **Disputed coordinates.** 19 upazila coordinates and 1 district coordinate differ by more than 25 km between sources. The `@olism/bd-geo` value is used. The full list is in [docs/data-quality.md](./docs/data-quality.md).
- **Parentless areas.** 23 areas have `parentId: null` because their upstream parent could not be matched.
- **Bogura is excluded.** The canonical set has 12 city corporations because no ward data is available for Bogura.
- **No ward coordinates.**

## Data sources and quality

geobd combines three MIT-licensed datasets:

| Source | Used for |
| --- | --- |
| [bangladesh-geo-data](https://github.com/shodorsonnath/bangladesh-geo-data) | Hierarchy, canonical IDs, postal codes, wards |
| bangladesh-geocode (© 2014 Nuhil Mehdy) | Union coordinates, fallback coordinates |
| [@olism/bd-geo](https://github.com/mohammad-oliullah/bd-geo) | Coordinates, pourashava and union localities, villages |

Coordinates are matched by name, scoped to the parent entity, so a name shared by two districts never picks up the wrong coordinates. Coordinate precedence is recorded in [docs/data-quality.md](./docs/data-quality.md), which is generated on every build.

## Design principles

- **Data is frozen.** Records and arrays are frozen at load time, so one consumer cannot corrupt the dataset for another.
- **Prefixed ids.** IDs carry a type prefix (`div-`, `dis-`, `uni-`, and so on) and are unique within this release.
- **No regex on input.** Search uses plain string operations, which removes the ReDoS risk entirely.
- **Honest data.** Missing coordinates stay missing. Nothing is estimated.

## Development

```sh
git clone https://github.com/<owner>/geobd.git
cd geobd
npm install
npm run typecheck   # strict TypeScript check of src/
npm test            # compiles the tests and runs them with node:test
npm run build       # emits dist/esm, dist/cjs, and dist/types
```

Regenerate the dataset from its sources:

```sh
npm run build:data -- <bangladesh-geo-data/src/data> <bangladesh-geocode> <bd-geo/src/data>
```

Runtime dependencies: none. Dev dependency: `@types/node`, for test typings only.

## Attribution

geobd is built on the work of the authors of the three datasets above, and is grateful to them. Full copyright notices are in [NOTICE.md](./NOTICE.md).

## License

[MIT](./LICENSE) © 2026 Shaon Kabir. Dataset components remain under their upstream MIT licenses, as listed in [NOTICE.md](./NOTICE.md).
