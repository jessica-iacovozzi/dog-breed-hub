import { BreedQuery, RangeFilter, TraitFilters } from '../../types/breedQuery';

const TRAIT_MIN = 1;
const TRAIT_MAX = 5;
const WEIGHT_LIMITS = { min: 0, max: 200 };
const LIFE_LIMITS = { min: 1, max: 25 };
const STORAGE_KEY = 'breedFilterState';

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

export const sanitizeTrait = (value?: number) => {
  if (typeof value !== 'number') return undefined;
  return clamp(value, TRAIT_MIN, TRAIT_MAX);
};

export const sanitizeRange = (range?: RangeFilter, limits = WEIGHT_LIMITS): RangeFilter | undefined => {
  if (!range) return undefined;
  const min = typeof range.min === 'number' ? clamp(range.min, limits.min, limits.max) : undefined;
  const max = typeof range.max === 'number' ? clamp(range.max, limits.min, limits.max) : undefined;
  if (min === undefined && max === undefined) return undefined;
  if (min !== undefined && max !== undefined && min > max) return undefined;
  return { min, max };
};

export const normalizeFilters = (filters: TraitFilters): TraitFilters => ({
  shedding: sanitizeTrait(filters.shedding),
  energy: sanitizeTrait(filters.energy),
  barking: sanitizeTrait(filters.barking),
  coatLength: sanitizeTrait(filters.coatLength),
  goodWithChildren: sanitizeTrait(filters.goodWithChildren),
  weight: sanitizeRange(filters.weight, WEIGHT_LIMITS),
  lifeExpectancy: sanitizeRange(filters.lifeExpectancy, LIFE_LIMITS),
});

export const buildFilterParams = (filters: TraitFilters) => {
  const sanitized = normalizeFilters(filters);
  const params: Record<string, number> = {};
  if (sanitized.shedding !== undefined) params.shedding = sanitized.shedding;
  if (sanitized.energy !== undefined) params.energy = sanitized.energy;
  if (sanitized.barking !== undefined) params.barking = sanitized.barking;
  if (sanitized.coatLength !== undefined) params.coat_length = sanitized.coatLength;
  if (sanitized.goodWithChildren !== undefined) params.good_with_children = sanitized.goodWithChildren;
  if (sanitized.weight?.min !== undefined) params.min_weight = sanitized.weight.min;
  if (sanitized.weight?.max !== undefined) params.max_weight = sanitized.weight.max;
  if (sanitized.lifeExpectancy?.min !== undefined) params.min_life_expectancy = sanitized.lifeExpectancy.min;
  if (sanitized.lifeExpectancy?.max !== undefined) params.max_life_expectancy = sanitized.lifeExpectancy.max;
  return params;
};

export const toSearchParams = (query: BreedQuery) => {
  const params = new URLSearchParams();
  if (query.searchText) params.set('q', query.searchText);
  const filterParams = buildFilterParams(query);
  Object.entries(filterParams).forEach(([key, value]) => params.set(key, String(value)));
  return params;
};

const parseNumber = (value?: string) => {
  if (!value) return undefined;
  const parsed = Number(value);
  return Number.isNaN(parsed) ? undefined : parsed;
};

export const fromSearchParams = (params: URLSearchParams): BreedQuery => {
  const searchText = params.get('q') || undefined;
  const filters: TraitFilters = {
    shedding: sanitizeTrait(parseNumber(params.get('shedding') || undefined)),
    energy: sanitizeTrait(parseNumber(params.get('energy') || undefined)),
    barking: sanitizeTrait(parseNumber(params.get('barking') || undefined)),
    coatLength: sanitizeTrait(parseNumber(params.get('coat_length') || undefined)),
    goodWithChildren: sanitizeTrait(parseNumber(params.get('good_with_children') || undefined)),
    weight: sanitizeRange({
      min: parseNumber(params.get('min_weight') || undefined),
      max: parseNumber(params.get('max_weight') || undefined),
    }, WEIGHT_LIMITS),
    lifeExpectancy: sanitizeRange({
      min: parseNumber(params.get('min_life_expectancy') || undefined),
      max: parseNumber(params.get('max_life_expectancy') || undefined),
    }, LIFE_LIMITS),
  };
  return { ...filters, searchText };
};

export const saveFilters = (query: BreedQuery) => {
  try {
    const sanitized = normalizeFilters(query);
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...sanitized, searchText: query.searchText }));
  } catch (error) {
    console.warn('Unable to persist filters', error);
  }
};

export const loadFilters = (): BreedQuery => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return {};
    const parsed = JSON.parse(stored) as BreedQuery;
    return { ...normalizeFilters(parsed), searchText: parsed.searchText };
  } catch (error) {
    console.warn('Unable to load persisted filters', error);
    return {};
  }
};
