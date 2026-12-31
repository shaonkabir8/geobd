// Regenerates src/data/*.ts and docs/data-quality.md from three MIT-licensed sources:
//   1. bangladesh-geo-data (shodorsonnath): administrative hierarchy, canonical IDs, postal codes
//   2. bangladesh-geocode (Nuhil Mehdy): coordinates for divisions, districts, upazilas, unions
//   3. bd-geo (@olism/bd-geo): coordinates for divisions, districts, upazilas, thanas, city
//      corporations; pourashava/union localities; villages
// Coordinate precedence (first match wins; unmatched records keep no coordinates):
//   divisions, districts, upazilas: bd-geo, then geocode
//   thanas, city corporations:       bd-geo
//   unions:                          geocode
// Matching is always scoped by parent and uses NFC-normalized Bangla or English names.
// Usage: node scripts/build-data.mjs <geo-data/src/data> <geocode-dir> <bd-geo/src/data>
import fs from 'node:fs';
import path from 'node:path';

const [, , geoDataDir, geocodeDir, bdGeoDir] = process.argv;
if (!geoDataDir || !geocodeDir || !bdGeoDir) {
  console.error('usage: node scripts/build-data.mjs <geo-data/src/data> <geocode-dir> <bd-geo/src/data>');
  process.exit(1);
}
const OUT = path.resolve('src/data');
const DOCS = path.resolve('docs');
const nfc = (s) => (s ?? '').normalize('NFC').trim();
const readJson = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));
const num = (v) => {
  const n = typeof v === 'number' ? v : parseFloat(v);
  return Number.isFinite(n) ? n : undefined;
};
const normalizeRecord = (r) =>
  Object.fromEntries(Object.entries(r).map(([k, v]) => [k, typeof v === 'string' ? nfc(v) : v]));
const withCoords = (rec, lat, lon) =>
  lat !== undefined && lon !== undefined ? { ...rec, latitude: lat, longitude: lon } : rec;
const haversineKm = (a, b, c, d) => {
  const R = 6371, t = Math.PI / 180;
  const dLa = (c - a) * t, dLo = (d - b) * t;
  const x = Math.sin(dLa / 2) ** 2 + Math.cos(a * t) * Math.cos(c * t) * Math.sin(dLo / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(x));
};

// ---------- load sources
const base = {};
for (const f of ['divisions', 'districts', 'upazilas', 'unions', 'city_corporations', 'wards', 'thanas']) {
  base[f] = readJson(path.join(geoDataDir, f + '.json')).map(normalizeRecord);
}
const geoTable = (name) => {
  const dump = readJson(path.join(geocodeDir, name, name + '.json'));
  const t = dump.find((x) => x.type === 'table' && x.name === name);
  if (!t) throw new Error('table not found: ' + name);
  return t.data;
};
const gDiv = geoTable('divisions'), gDis = geoTable('districts'), gUpa = geoTable('upazilas'), gUni = geoTable('unions');
const bd = {};
for (const f of ['divisions', 'districts', 'upazilas', 'city-corporations', 'areas', 'villages']) {
  bd[f] = readJson(path.join(bdGeoDir, f + '.json')).map(normalizeRecord);
}

const qa = { disagreements: [], notes: [] };
const stats = {};
const count = (k, arr) => (stats[k] = { matched: arr.filter((r) => r.latitude !== undefined).length, total: arr.length });

// ---------- divisions
const bdDivByBn = new Map(bd.divisions.map((d) => [d.nameBn, d]));
const gDivByBn = new Map(gDiv.map((g) => [nfc(g.bn_name), g]));
const divisions = base.divisions.map((d) => {
  const b = bdDivByBn.get(d.nameBn);
  if (b) return withCoords(d, b.latitude, b.longitude);
  const g = gDivByBn.get(d.nameBn);
  return withCoords(d, g && num(g.lat), g && num(g.lon));
});
count('divisions', divisions);

// ---------- districts (bd-geo first, geocode fallback; disagreement logged)
const disBdToCanon = new Map();
const bdDisByBn = new Map(bd.districts.map((d) => [d.nameBn, d]));
const gDisByBn = new Map();
for (const g of gDis) if (!gDisByBn.has(nfc(g.bn_name))) gDisByBn.set(nfc(g.bn_name), g);
const disGeoByEn = new Map(gDis.map((g) => [g.name.toLowerCase(), g]));
const geoDisToCanon = new Map();
const districts = base.districts.map((d) => {
  const b = bdDisByBn.get(d.nameBn);
  if (b) disBdToCanon.set(b.id, d.id);
  const g = gDisByBn.get(d.nameBn) ?? disGeoByEn.get(d.name.toLowerCase());
  if (g) geoDisToCanon.set(g.id, d.id);
  if (b) {
    if (g && num(g.lat) !== undefined) {
      const km = haversineKm(b.latitude, b.longitude, num(g.lat), num(g.lon));
      if (km > 25) qa.disagreements.push(`district ${d.name}: ${km.toFixed(1)} km`);
    }
    return withCoords(d, b.latitude, b.longitude);
  }
  return withCoords(d, g && num(g.lat), g && num(g.lon));
});
count('districts', districts);

// ---------- upazilas (bd-geo first, geocode fallback)
const upaKey = (bn, canonDisId) => bn + '|' + canonDisId;
const bdUpaIndex = new Map();
for (const b of bd.upazilas) {
  const canonDis = disBdToCanon.get(b.districtId);
  if (canonDis) bdUpaIndex.set(upaKey(b.nameBn, canonDis), b);
}
const gUpaIndex = new Map();
for (const g of gUpa) {
  const canonDis = geoDisToCanon.get(g.district_id);
  if (canonDis) {
    const k = upaKey(nfc(g.bn_name), canonDis);
    if (!gUpaIndex.has(k)) gUpaIndex.set(k, g);
  }
}
const bdUpaToCanon = new Map(); // bd-geo upazila id -> { kind, id }
const geoUpaToCanon = new Map();
const upazilas = base.upazilas.map((u) => {
  const b = bdUpaIndex.get(upaKey(u.nameBn, u.districtId));
  const g = gUpaIndex.get(upaKey(u.nameBn, u.districtId));
  if (b) bdUpaToCanon.set(b.id, { kind: 'upazila', id: u.id });
  if (g) geoUpaToCanon.set(g.id, u.id);
  if (b) {
    if (g && num(g.lat) !== undefined) {
      const km = haversineKm(b.latitude, b.longitude, num(g.lat), num(g.lon));
      if (km > 25) qa.disagreements.push(`upazila ${u.name}: ${km.toFixed(1)} km`);
    }
    return withCoords(u, b.latitude, b.longitude);
  }
  return withCoords(u, g && num(g.lat), g && num(g.lon));
});
count('upazilas', upazilas);

// ---------- thanas (bd-geo thana-type records only; no other coordinate source)
const bdThanaIndex = new Map();
for (const b of bd.upazilas.filter((x) => x.type === 'thana')) {
  const canonDis = disBdToCanon.get(b.districtId);
  if (canonDis) bdThanaIndex.set(upaKey(b.nameBn, canonDis), b);
}
const thanas = base.thanas.map((t) => {
  const b = bdThanaIndex.get(upaKey(t.nameBn, t.districtId));
  if (b) {
    if (!bdUpaToCanon.has(b.id)) bdUpaToCanon.set(b.id, { kind: 'thana', id: t.id });
    return withCoords(t, b.latitude, b.longitude);
  }
  return t;
});
count('thanas', thanas);

// ---------- unions (geocode only)
const stripUnion = (bn) => nfc(bn).replace(/\s*ইউনিয়ন\s*$/u, '');
const uniGeoIndex = new Map();
for (const g of gUni) {
  const canonUpa = geoUpaToCanon.get(g.upazilla_id);
  if (!canonUpa) continue;
  const k = stripUnion(g.bn_name) + '|' + canonUpa;
  if (!uniGeoIndex.has(k)) uniGeoIndex.set(k, g);
}
const unions = base.unions.map((u) => {
  const g = uniGeoIndex.get(stripUnion(u.nameBn) + '|' + u.upazilaId);
  return withCoords(u, g && num(g.lat), g && num(g.lon));
});
count('unions', unions);

// ---------- city corporations (bd-geo by English name; Bogura excluded, see docs)
const bdCcByEn = new Map(bd['city-corporations'].map((c) => [c.name.toLowerCase(), c]));
const cityCorporations = base.city_corporations.map((c) => {
  const short = c.name.replace(/\s*City Corporation\s*$/i, '').toLowerCase();
  const b = bdCcByEn.get(short);
  return b ? withCoords(c, b.latitude, b.longitude) : c;
});
count('city_corporations', cityCorporations);
const bdCcUnmatched = bd['city-corporations'].filter(
  (b) => !base.city_corporations.some((c) => c.name.replace(/\s*City Corporation\s*$/i, '').toLowerCase() === b.name.toLowerCase()),
);
for (const b of bdCcUnmatched) qa.notes.push(`bd-geo city corporation "${b.name}" is not in the canonical set (no ward data available to satisfy totalWards)`);

// ---------- wards (no coordinate source)
const wards = base.wards;

// ---------- areas (pourashava and union localities from bd-geo)
const areas = bd.areas.map((a) => {
  const link = bdUpaToCanon.get(a.upazilaOrThanaId) ?? null;
  const prefix = a.type === 'pourashava' ? 'pou' : 'uar';
  const rec = {
    id: `${prefix}-${String(a.id).padStart(4, '0')}`,
    name: a.name,
    nameBn: a.nameBn,
    type: a.type,
    parentKind: link ? link.kind : null,
    parentId: link ? link.id : null,
  };
  if (a.pourashavaNo !== undefined) rec.pourashavaNo = a.pourashavaNo;
  return withCoords(rec, a.latitude, a.longitude);
});
const areaIdByBd = new Map(bd.areas.map((a, i) => [a.id, areas[i].id]));
count('areas', areas);
if (areas.some((a) => a.parentId === null)) {
  qa.notes.push(`${areas.filter((a) => a.parentId === null).length} areas have no linkable parent upazila or thana and carry parentId null`);
}

// ---------- villages (bd-geo; all under union-type areas)
const villages = bd.villages.map((v) => {
  const areaId = areaIdByBd.get(v.areaId);
  if (!areaId) throw new Error(`village ${v.id} references unknown area ${v.areaId}`);
  return withCoords(
    { id: `vil-${String(v.id).padStart(5, '0')}`, name: v.name, nameBn: v.nameBn, areaId },
    v.latitude, v.longitude,
  );
});
count('villages', villages);

// ---------- emit typed modules
const HEADER = `// GENERATED by scripts/build-data.mjs. Do not edit by hand.
// Sources (all MIT): bangladesh-geo-data (Shodorson); bangladesh-geocode (Nuhil Mehdy); bd-geo (@olism/bd-geo contributors).
// See NOTICE.md for full attribution.
`;
const emit = (file, typeName, exportName, rows, extraImport = '') => {
  const body = rows.map((r) => `  ${JSON.stringify(r)},`).join('\n');
  const src = `${HEADER}import type { ${typeName} } from "../types/index.js";${extraImport}

// Annotated so TypeScript checks each record against ${typeName} without
// inferring a huge union across every literal.
const ROWS: ${typeName}[] = [
${body}
];

export const ${exportName}: readonly ${typeName}[] = Object.freeze(
  ROWS.map((row) => Object.freeze(row)),
);
`;
  fs.writeFileSync(path.join(OUT, file + '.ts'), src);
};
emit('divisions', 'Division', 'DIVISIONS', divisions);
emit('districts', 'District', 'DISTRICTS', districts);
emit('upazilas', 'Upazila', 'UPAZILAS', upazilas);
emit('thanas', 'Thana', 'THANAS', thanas);
emit('unions', 'Union', 'UNIONS', unions);
emit('city_corporations', 'CityCorporation', 'CITY_CORPORATIONS', cityCorporations);
emit('wards', 'Ward', 'WARDS', wards);
emit('areas', 'Area', 'AREAS', areas);
emit('villages', 'Village', 'VILLAGES', villages);

// ---------- data quality report
const lines = [
  '# Data quality report',
  '',
  'Generated by `scripts/build-data.mjs`. Do not edit by hand.',
  '',
  '## Coordinate coverage',
  '',
  '| Entity | With coordinates | Total |',
  '| --- | ---: | ---: |',
  ...Object.entries(stats).map(([k, v]) => `| ${k} | ${v.matched} | ${v.total} |`),
  '',
  '## Coordinate disagreements between sources (> 25 km)',
  '',
  qa.disagreements.length ? qa.disagreements.map((d) => `- ${d}`).join('\n') : 'None.',
  '',
  '## Notes',
  '',
  ...(qa.notes.length ? qa.notes.map((n) => `- ${n}`) : ['None.']),
  '',
];
fs.mkdirSync(DOCS, { recursive: true });
fs.writeFileSync(path.join(DOCS, 'data-quality.md'), lines.join('\n'));

console.log('coordinate coverage (matched / total):');
for (const [k, v] of Object.entries(stats)) console.log(`  ${k}: ${v.matched} / ${v.total}`);
console.log(`disagreements > 25 km: ${qa.disagreements.length}`);
console.log(`notes: ${qa.notes.length}`);
