export type ThanaType = "rural" | "sub-district" | "metropolitan";

export interface Coordinates {
  latitude?: number;
  longitude?: number;
}

export interface Division extends Coordinates {
  id: string;
  name: string;
  nameBn: string;
}

export interface District extends Coordinates {
  id: string;
  name: string;
  nameBn: string;
  divisionId: string;
}

export interface Upazila extends Coordinates {
  id: string;
  name: string;
  nameBn: string;
  districtId: string;
}

export interface Union extends Coordinates {
  id: string;
  name: string;
  nameBn: string;
  upazilaId: string;
  postOffice: string;
  postalCode: string;
}

export interface CityCorporation extends Coordinates {
  id: string;
  name: string;
  nameBn: string;
  shortName: string;
  districtId: string;
  totalWards: number;
}

export interface Ward {
  id: string;
  wardNo: number;
  name: string;
  nameBn: string;
  cityCorpId: string;
}

export interface Thana extends Coordinates {
  id: string;
  name: string;
  nameBn: string;
  type: ThanaType;
  upazilaId: string | null;
  districtId: string;
  cityCorpId: string | null;
}

// "pourashava" localities and "union" localities from the bd-geo dataset.
// Pourashava records are sub-municipal localities (blocks, housing societies),
// not verified municipality boundaries. See docs/data-quality.md.
export type AreaType = "pourashava" | "union";

export interface Area extends Coordinates {
  id: string;
  name: string;
  nameBn: string;
  type: AreaType;
  parentKind: "upazila" | "thana" | null;
  parentId: string | null;
  pourashavaNo?: number;
}

export interface Village extends Coordinates {
  id: string;
  name: string;
  nameBn: string;
  // Always references an Area whose type is "union".
  areaId: string;
}

// Composite shapes
export interface DivisionWithDistricts extends Division {
  districts: readonly District[];
}

export interface DistrictWithUpazilas extends District {
  upazilas: readonly Upazila[];
}

export interface UpazilaWithUnions extends Upazila {
  unions: readonly Union[];
}

export interface AreaWithVillages extends Area {
  villages: readonly Village[];
}

export interface CityCorporationWithWards extends CityCorporation {
  wards: readonly Ward[];
}

export interface FullLocation {
  division: Division;
  district: District;
  upazila: Upazila;
  union: Union;
}

export interface FullUrbanLocation {
  division: Division;
  district: District;
  cityCorporation: CityCorporation;
  ward: Ward;
}
