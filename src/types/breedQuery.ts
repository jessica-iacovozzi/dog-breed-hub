export interface RangeFilter {
  min?: number;
  max?: number;
}

export interface TraitFilters {
  shedding?: number;
  energy?: number;
  barking?: number;
  coatLength?: number;
  goodWithChildren?: number;
  weight?: RangeFilter;
  lifeExpectancy?: RangeFilter;
}

export interface BreedQuery extends TraitFilters {
  searchText?: string;
  sortOrder?: string;
}
