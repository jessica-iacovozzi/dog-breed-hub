export type TraitKey =
  | 'energy'
  | 'barking'
  | 'shedding'
  | 'grooming'
  | 'trainability'
  | 'playfulness'
  | 'protectiveness'
  | 'good_with_children'
  | 'good_with_other_dogs'
  | 'good_with_strangers';

export interface TraitRange {
  min: number;
  max: number;
}

export type TraitFilters = Record<TraitKey, TraitRange>;

export interface BreedQuery {
  searchText?: string;
  sortOrder?: string;
  traitFilters: TraitFilters;
}

export const TRAIT_KEYS: TraitKey[] = [
  'energy',
  'barking',
  'shedding',
  'grooming',
  'trainability',
  'playfulness',
  'protectiveness',
  'good_with_children',
  'good_with_other_dogs',
  'good_with_strangers',
];

export const DEFAULT_TRAIT_RANGE: TraitRange = { min: 0, max: 5 };

export const DEFAULT_TRAIT_FILTERS: TraitFilters = TRAIT_KEYS.reduce(
  (acc, key) => ({ ...acc, [key]: { ...DEFAULT_TRAIT_RANGE } }),
  {} as TraitFilters,
);
