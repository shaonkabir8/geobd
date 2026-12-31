<<<<<<< HEAD
<h1 align="center">🌏 geobd</h1>

<p align="center">
  <strong>Strictly typed, zero-dependency Bangladesh geographic data.</strong><br />
  From divisions to villages — with coordinates, postal codes, and bilingual (English + বাংলা) search.
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/geobd"><img alt="npm version" src="https://img.shields.io/npm/v/geobd.svg?logo=npm&color=cb3837&style=for-the-badge" /></a>
  <a href="https://www.npmjs.com/package/geobd"><img alt="npm downloads per month" src="https://img.shields.io/npm/dm/geobd.svg?logo=npm&color=cb3837&style=for-the-badge" /></a>
  <a href="./LICENSE"><img alt="License: MIT" src="https://img.shields.io/npm/l/geobd.svg?color=blue&style=for-the-badge" /></a>
</p>

<p align="center">
  <img alt="Node.js 18 or later" src="https://img.shields.io/node/v/geobd.svg?logo=node.js&color=339933&style=flat-square" />
  <img alt="TypeScript strict mode" src="https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white&style=flat-square" />
  <img alt="Zero runtime dependencies" src="https://img.shields.io/badge/runtime%20dependencies-0-brightgreen?style=flat-square" />
  <img alt="ESM and CommonJS" src="https://img.shields.io/badge/module-ESM%20%2B%20CJS-f7df1e?logo=javascript&logoColor=black&style=flat-square" />
  <img alt="Bundle size" src="https://img.shields.io/badge/bundle-tree--shakeable-informational?style=flat-square" />
</p>

<p align="center">
  <a href="#-why-geobd"><img alt="Why geobd" src="https://img.shields.io/badge/✨-Why%20geobd%3F-blueviolet?style=flat-square" /></a>
  <a href="#-quick-start"><img alt="Quick start" src="https://img.shields.io/badge/🚀-Quick%20start-success?style=flat-square" /></a>
  <a href="#-api-reference"><img alt="API reference" src="https://img.shields.io/badge/📖-API%20reference-orange?style=flat-square" /></a>
  <a href="#-data-coverage"><img alt="Coverage" src="https://img.shields.io/badge/📊-Coverage-yellow?style=flat-square" /></a>
  <a href="#-contributing"><img alt="Contributing" src="https://img.shields.io/badge/🤝-Contributing-pink?style=flat-square" /></a>
</p>

<p align="center">
  <img src="docs/assets/demo.gif" alt="A terminal session in which geobd searches Cumilla by name, finds Dhaka using a Bangla query, counts 192 unions with postal code 3500, resolves Subil Union to its full hierarchy, looks up the village Kathgora, and resolves ward 1 to Dhaka North City Corporation." width="780" />
</p>

<p align="center">
  <sub>⚡ Search <code>Cumilla</code> · Find <code>ঢাকা</code> · Count 192 unions by postal code · Resolve full hierarchies in a single call.</sub>
</p>

---

## 📑 Table of contents

- [✨ Why geobd?](#-why-geobd)
- [🎯 Features](#-features)
- [📦 Installation](#-installation)
- [🚀 Quick start](#-quick-start)
- [🗺️ Data model](#️-data-model)
- [📖 API reference](#-api-reference)
- [🔍 Search](#-search)
- [📊 Data coverage](#-data-coverage)
- [⚠️ Known limitations](#️-known-limitations)
- [🔬 Data sources and quality](#-data-sources-and-quality)
- [💡 Design principles](#-design-principles)
- [🛠️ Development](#️-development)
- [🤝 Contributing](#-contributing)
- [❓ FAQ](#-faq)
- [⭐ Show your support](#-show-your-support)
- [🙏 Attribution](#-attribution)
- [📜 License](#-license)

---

## ✨ Why geobd?

Building anything for Bangladesh — an e-commerce checkout, a courier tracker, a healthcare directory, a gov-tech dashboard — starts the same way: you need **reliable, structured, bilingual** geographic data.

Most options give you a CSV, a stale JSON dump, or an API that times out on a Sunday.

**geobd** gives you a **typed, immutable, tree-shakeable npm package** with zero runtime dependencies and all of Bangladesh's geography baked in:

|  | Why it matters |
| --- | --- |
| 🏛️ **Full hierarchy** | Division → District → Upazila → Union, plus City Corporations → Wards and local areas → Villages. |
| 🔎 **Bilingual search** | English **and** বাংলা, case-insensitive, NFC-normalized, ReDoS-safe. |
| 📮 **Postal codes** | Every union carries a post office and postal code. Look up by code in one call. |
| 📍 **Coordinates** | Latitude/longitude on nearly every entity — with honest, documented gaps. |
| 🧊 **Frozen data** | Deeply frozen records & arrays. One consumer cannot corrupt another's data. |
| 🪶 **Zero deps** | No transitive tree. No supply-chain risk. Ships ESM + CJS + types. |
| 🧠 **Great DX** | Strict TypeScript, autocompletion, and full-location resolvers out of the box. |

> **Built for developers who ship.** Whether you're validating a checkout form or rendering a national map, geobd gets out of your way.

---

## 🎯 Features

- 🏛️ **Complete administrative hierarchy** — 8 divisions, 64 districts, 495 upazilas, 639 thanas, 4,599 unions, 12 city corporations, 462 wards.
- 🏘️ **Localities and villages** — 238 pourashava and union localities, and 94 villages, linked to their parents.
- 📮 **Postal data** — Every union has a post office and postal code, with lookup by code.
- 📍 **Coordinates** — Latitude and longitude on most records. Coverage documented per entity below.
- 🔤 **Bilingual search** — Case-insensitive search on English and Bangla names. Decomposed (NFD) Unicode input is normalized automatically.
- 🧭 **Full-location resolvers** — Resolve a union to its upazila, district, and division — or a ward to its city corporation, district, and division.
- 🧊 **Immutable by default** — Every returned record and array is deeply frozen. Mutating one throws a `TypeError`.
- 🪶 **Zero runtime dependencies** — Ships ESM and CommonJS builds with TypeScript declarations.

---

## 📦 Installation
=======
# geobd

Strictly typed, zero-runtime-dependency Bangladesh administrative and geographic data, with coordinates and bilingual search.

- **Administrative hierarchy:** 8 divisions, 64 districts, 495 upazilas, 639 thanas, 4,599 unions, 12 city corporations, 462 wards.
- **Localities and villages:** 238 pourashava and union localities, 94 villages.
- **Postal data:** union post offices and postal codes.
- **Coordinates:** present where a source matched. See the coverage table below.
- **Formats:** ESM and CommonJS builds, with TypeScript declarations.

## Install
>>>>>>> feat/foundation

```sh
npm install geobd
```

<<<<<<< HEAD
> **Requirements:** Node.js 18 or later. The test suite runs on Node.js 22. Works with ES modules or CommonJS.

<table>
<tr>
<td><strong>pnpm</strong></td>
<td><code>pnpm add geobd</code></td>
</tr>
<tr>
<td><strong>yarn</strong></td>
<td><code>yarn add geobd</code></td>
</tr>
<tr>
<td><strong>bun</strong></td>
<td><code>bun add geobd</code></td>
</tr>
</table>

---

## 🚀 Quick start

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

> 💡 **Tip:** Every lookup returns a frozen record. TypeScript knows the exact shape — no casts, no `any`, no guessing.

---

## 🗺️ Data model

Every entity has a stable string `id`. Foreign keys always reference an existing parent, and the test suite verifies there are **zero orphans**.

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

**ID formats:**

| Entity | Format | Example |
| --- | --- | --- |
| Division | `div-NN` | `div-01` |
| District | `dis-NN` | `dis-19` |
| Upazila | `upa-NNN` | `upa-089` |
| Union | `uni-NNNN` | `uni-0001` |
| City corporation | `cc-NN` | `cc-01` |
| Ward | `ward-NNNN` | `ward-0001` |
| Thana | `tha-NNNN` | `tha-0001` |
| Pourashava area | `pou-NNNN` | `pou-0001` |
| Union area | `uar-NNNN` | `uar-0114` |
| Village | `vil-NNNNN` | `vil-00001` |

---

## 📖 API reference

All functions are named exports from `geobd`. Getters return readonly, frozen data.

<details open>
<summary><strong>🏛️ Divisions</strong></summary>

| Function | Returns |
| --- | --- |
| `getAllDivisions()` | all 8 divisions |
| `getDivisionById(id)` | one division, or `undefined` |
| `getDivisionByName(name)` | match on English name, case-insensitive |
| `getDivisionWithDistricts(id)` | division with its `districts` array |

</details>

<details open>
<summary><strong>🗺️ Districts</strong></summary>

| Function | Returns |
| --- | --- |
| `getAllDistricts()` | all 64 districts |
| `getDistrictById(id)` | one district |
| `getDistrictByName(name)` | match on English name, case-insensitive |
| `getDistrictsByDivision(divisionId)` | districts in a division |
| `getDistrictWithUpazilas(id)` | district with its `upazilas` array |

</details>

<details open>
<summary><strong>🏘️ Upazilas</strong></summary>

| Function | Returns |
| --- | --- |
| `getAllUpazilas()` | all 495 upazilas |
| `getUpazilaById(id)` | one upazila |
| `getUpazilaByName(name)` | match on English name |
| `getUpazilasByDistrict(districtId)` | upazilas in a district |
| `getUpazilaWithUnions(id)` | upazila with its `unions` array |

</details>

<details open>
<summary><strong>🚓 Thanas</strong></summary>

| Function | Returns |
| --- | --- |
| `getAllThanas()` | all 639 thanas |
| `getThanaById(id)` | one thana |
| `getThanaByName(name)` | match on English name |
| `getThanasByType(type)` | `"rural"`, `"sub-district"`, or `"metropolitan"` |
| `getThanasByDistrict(districtId)` | thanas in a district |

</details>

<details open>
<summary><strong>🤝 Unions</strong></summary>

| Function | Returns |
| --- | --- |
| `getAllUnions()` | all 4,599 unions |
| `getUnionById(id)` | one union |
| `getUnionByName(name)` | match on English name |
| `getUnionsByUpazila(upazilaId)` | unions in an upazila |
| `getUnionsByPostalCode(code)` | unions sharing a postal code |

</details>

<details open>
<summary><strong>🏙️ City corporations and wards</strong></summary>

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

</details>

<details open>
<summary><strong>🏘️ Areas and villages</strong></summary>

| Function | Returns |
| --- | --- |
| `getAllAreas()` | all 238 pourashava and union localities |
| `getAreaById(id)` | one area |
| `getAreasByType(type)` | `"pourashava"` or `"union"` |
| `getPourashavas()` | pourashava localities (see [limitations](#️-known-limitations)) |
| `getUnionAreas()` | union localities |
| `getAreasByParent(parentId)` | areas under an upazila or thana |
| `getAreaWithVillages(id)` | area with its `villages` array |
| `getAllVillages()` | all 94 villages |
| `getVillageById(id)` | one village |
| `getVillagesByArea(areaId)` | villages under a union area |
| `getVillageArea(villageId)` | the parent area of a village |

</details>

<details open>
<summary><strong>🧭 Location resolvers</strong></summary>

| Function | Returns |
| --- | --- |
| `getFullLocation(unionId)` | `{ union, upazila, district, division }` |
| `getFullLocationByUnion(unionName, upazilaId?)` | same, looked up by union name |
| `getFullUrbanLocationByWard(wardId)` | `{ ward, cityCorporation, district, division }` |

</details>

---

## 🔍 Search

Every search function matches **case-insensitively** on both the English name and the Bangla name, as a **substring**.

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

**Behaviour to know about:**

- 🕳️ Empty or whitespace-only queries return `[]`.
- 🔤 Input is normalized to Unicode **NFC** before matching — composed and decomposed Bangla text match the same records.
- 🛡️ Search does **not** use regular expressions — user input cannot trigger catastrophic backtracking.
- 📝 Spellings are those in the dataset. Search for `cumilla`, not `comilla`.

```ts
searchDistricts("dhaka");    // matches "Dhaka", "Dhaka North", ...
searchDistricts("ঢাকা");      // Bangla works the same way
searchDistricts("");         // []
```

---

## 📊 Data coverage

| Entity | 📍 With coordinates | 📦 Total | Coverage |
| --- | ---: | ---: | ---: |
| Divisions | 8 | 8 | 🟢 100% |
| Districts | 64 | 64 | 🟢 100% |
| Upazilas | 489 | 495 | 🟢 99% |
| Thanas | 49 | 639 | 🟡 8% |
| Unions | 4,293 | 4,599 | 🟢 93% |
| City corporations | 12 | 12 | 🟢 100% |
| Areas | 238 | 238 | 🟢 100% |
| Villages | 94 | 94 | 🟢 100% |

---

## ⚠️ Known limitations

> **Honesty is a feature.** geobd reports what it *doesn't* know instead of guessing.

- 🏘️ **Villages are a subset.** They cover 10 unions and 94 villages. The upstream dataset is not complete.
- 🏢 **Pourashava areas are localities, not municipalities.** The 228 records are sub-municipal areas such as blocks and housing societies — not verified municipal boundaries.
- 📍 **Partial coordinates for thanas and unions.** See [Data coverage](#-data-coverage).
- ⚖️ **Disputed coordinates.** 19 upazila coordinates and 1 district coordinate differ by more than 25 km between sources. The `@olism/bd-geo` value is used. The full list lives in [docs/data-quality.md](./docs/data-quality.md).
- 🧩 **Parentless areas.** 23 areas have `parentId: null` because their upstream parent could not be matched.
- 🚫 **Bogura is excluded.** The canonical set has 12 city corporations because no ward data is available for Bogura.
- 🛰️ **No ward coordinates.**

---

## 🔬 Data sources and quality

geobd combines **three MIT-licensed datasets**:

| Source | Used for |
| --- | --- |
| [bangladesh-geo-data](https://github.com/shodorsonnath/bangladesh-geo-data) | Hierarchy, canonical IDs, postal codes, wards |
| bangladesh-geocode (© 2014 Nuhil Mehdy) | Union coordinates, fallback coordinates |
| [@olism/bd-geo](https://github.com/mohammad-oliullah/bd-geo) | Coordinates, pourashava and union localities, villages |

Coordinates are matched **by name, scoped to the parent entity** — so a name shared by two districts never picks up the wrong coordinates. Coordinate precedence is recorded in [docs/data-quality.md](./docs/data-quality.md), which is **regenerated on every build**.

---

## 💡 Design principles

| Principle | What it means |
| --- | --- |
| 🧊 **Data is frozen** | Records and arrays are frozen at load time, so one consumer cannot corrupt the dataset for another. |
| 🏷️ **Prefixed ids** | IDs carry a type prefix (`div-`, `dis-`, `uni-`, and so on) and are unique within this release. |
| 🛡️ **No regex on input** | Search uses plain string operations — this removes the ReDoS risk entirely. |
| 🙏 **Honest data** | Missing coordinates stay missing. **Nothing is estimated.** |

---

## 🛠️ Development

```sh
git clone https://github.com/shaonkabir8/geobd.git
cd geobd
npm install
npm run typecheck   # strict TypeScript check of src/
npm test            # compiles the tests and runs them with node:test
npm run build       # emits dist/esm, dist/cjs, and dist/types
```

**Regenerate the dataset from its sources:**
=======
## Usage

```ts
import { getFullLocation, searchDistricts, getUnionsByPostalCode, getPourashavas } from "geobd";

getFullLocation("uni-0001");          // { division, district, upazila, union }
searchDistricts("comilla");           // case-insensitive; Bangla also works
getUnionsByPostalCode("3500");        // unions with that postal code
getPourashavas();                     // pourashava localities (see limitations)
```

CommonJS works the same way with `require("geobd")`.

## API

Every getter returns readonly, deeply frozen data. Mutating a returned record or array throws a `TypeError` in strict mode.

**Divisions:** `getAllDivisions`, `getDivisionById`, `getDivisionByName`, `getDivisionWithDistricts`

**Districts:** `getAllDistricts`, `getDistrictById`, `getDistrictByName`, `getDistrictsByDivision`, `getDistrictWithUpazilas`

**Upazilas:** `getAllUpazilas`, `getUpazilaById`, `getUpazilaByName`, `getUpazilasByDistrict`, `getUpazilaWithUnions`

**Thanas:** `getAllThanas`, `getThanaById`, `getThanaByName`, `getThanasByType`, `getThanasByDistrict`

**Unions:** `getAllUnions`, `getUnionById`, `getUnionByName`, `getUnionsByUpazila`, `getUnionsByPostalCode`

**City corporations:** `getAllCityCorporations`, `getCityCorporationById`, `getCityCorporationByName`, `getCityCorporationsByDistrict`, `getCityCorporationWithWards`

**Wards:** `getAllWards`, `getWardById`, `getWardsByCityCorporation`

**Areas (pourashava and union localities):** `getAllAreas`, `getAreaById`, `getAreasByType`, `getPourashavas`, `getUnionAreas`, `getAreasByParent`, `getAreaWithVillages`

**Villages:** `getAllVillages`, `getVillageById`, `getVillagesByArea`, `getVillageArea`

**Location resolvers:**
- `getFullLocation(unionId)` returns union, upazila, district, and division.
- `getFullLocationByUnion(unionName, upazilaId?)` does the same, looked up by name.
- `getFullUrbanLocationByWard(wardId)` returns ward, city corporation, district, and division.

**Search** (case-insensitive substring match on English and Bangla names; empty queries return `[]`; no regex is used):
`searchDivisions`, `searchDistricts`, `searchUpazilas`, `searchUnions`, `searchCityCorporations`, `searchThanas`, `searchAreas`, `searchVillages`

Types are exported from the package root.

## Coordinate coverage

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

Coordinate sources and precedence are documented in [docs/data-quality.md](./docs/data-quality.md), which also lists cross-source disagreements.

## Limitations

- **Villages are a subset.** They cover 10 unions and 94 villages. The upstream dataset is not complete, so this does not reflect every village in Bangladesh.
- **Pourashava areas are localities, not municipalities.** The 228 records of type `pourashava` are sub-municipal localities such as blocks and housing societies from the upstream dataset. They are not verified municipal boundaries.
- **Partial union and thana coordinates.** See the coverage table.
- **Disputed coordinates.** 19 upazila and 1 district coordinates disagree by more than 25 km between sources. The bd-geo value is used, and the geocode value is not kept.
- **Parentless areas.** 23 areas have `parentId: null` because their upstream parent could not be matched.
- **Bogura is excluded.** `@olism/bd-geo` lists 13 city corporations including Bogura. The canonical set has 12 because no ward data is available to satisfy `totalWards`.
- **No ward coordinates.**

## Data

`src/data/*.ts` is generated by `scripts/build-data.mjs` from three MIT-licensed sources. Regenerate with:
>>>>>>> feat/foundation

```sh
npm run build:data -- <bangladesh-geo-data/src/data> <bangladesh-geocode> <bd-geo/src/data>
```

<<<<<<< HEAD
> **Runtime dependencies:** none. **Dev dependency:** `@types/node`, for test typings only.

---

## 🤝 Contributing

Contributions are **very welcome** — especially bug reports about data accuracy, missing localities, or coordinate corrections.

1. 🍴 **Fork** the repo and create a feature branch.
2. 🧪 **Add a test** for anything you change.
3. ✅ **Run** `npm run typecheck && npm test`.
4. 🚀 **Open a PR** with a clear description.

- 🐛 **[Report a bug](https://github.com/shaonkabir8/geobd/issues/new?template=bug_report.md)**
- 💡 **[Request a feature](https://github.com/shaonkabir8/geobd/issues/new?template=feature_request.md)**
- 🌐 **[Data correction](https://github.com/shaonkabir8/geobd/issues/new?template=data_correction.md)**

---

## ❓ FAQ

<details>
<summary><strong>Is this the official Bangladesh government dataset?</strong></summary>

No. geobd compiles three MIT-licensed community datasets. For official administrative data, consult the Bangladesh Bureau of Statistics.
</details>

<details>
<summary><strong>Why is Bogura missing from city corporations?</strong></summary>

The canonical set has 12 city corporations because no ward data is available for Bogura. Shipping an empty wards array would have been misleading.
</details>

<details>
<summary><strong>Can I mutate the returned records?</strong></summary>

No — every record and array is deeply frozen. Attempting to mutate one throws a `TypeError`. This protects the shared dataset across consumers.
</details>

<details>
<summary><strong>Does search handle Bangla keyboard input?</strong></summary>

Yes. Input is normalized to Unicode NFC before matching, so composed and decomposed Bangla text match the same records.
</details>

<details>
<summary><strong>Is this tree-shakeable?</strong></summary>

Yes. Named exports and ESM builds let bundlers drop the functions you don't use.
</details>

---

## ⭐ Show your support

If geobd saved you time, **here's how you can help it reach more developers:**

- ⭐ **Star the repo** — it genuinely helps visibility.
- 🐦 **Share it** — tweet, post, or mention it in a community.
- 🐛 **Report issues** — every bug report makes the data better.
- 📝 **Contribute data** — corrections and additions are welcome.
- 📦 **Use it in production** — and let us know what you're building!

<p align="center">
  <a href="https://github.com/shaonkabir8/geobd/stargazers">
    <img alt="GitHub stars" src="https://img.shields.io/github/stars/shaonkabir8/geobd.svg?style=social" />
  </a>
  <a href="https://github.com/shaonkabir8/geobd/network/members">
    <img alt="GitHub forks" src="https://img.shields.io/github/forks/shaonkabir8/geobd.svg?style=social" />
  </a>
  <a href="https://github.com/shaonkabir8/geobd/issues">
    <img alt="GitHub issues" src="https://img.shields.io/github/issues/shaonkabir8/geobd.svg?style=social" />
  </a>
</p>

---

## 🙏 Attribution

geobd is built on the work of the authors of the three datasets listed in [Data sources and quality](#-data-sources-and-quality), and is grateful to them. Full copyright notices are in [NOTICE.md](./NOTICE.md).

---

## 📜 License

[MIT](./LICENSE) © 2026 Shaon Kabir. Dataset components remain under their upstream MIT licenses, as listed in [NOTICE.md](./NOTICE.md).

---

<p align="center">
  <strong>Built with ❤️ for Bangladesh 🇧🇩 — and for developers who ship.</strong>
</p>
=======
## Development

```sh
npm run typecheck   # strict TypeScript check of src/
npm test            # compiles tests and runs node:test
npm run build       # dist/esm, dist/cjs, dist/types
```

Runtime dependencies: none. Dev dependency: `@types/node`, for test typings only.

## Attribution

Dataset sources and licenses are listed in [NOTICE.md](./NOTICE.md). This package is MIT licensed; see [LICENSE](./LICENSE).
>>>>>>> feat/foundation
