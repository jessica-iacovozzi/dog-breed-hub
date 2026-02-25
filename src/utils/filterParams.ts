import { BreedQuery, TraitFilters, TRAIT_KEYS, DEFAULT_TRAIT_FILTERS } from '../types/breedQuery';

const clamp = (value: number, min = 0, max = 5) => Math.min(Math.max(value, min), max);

const normalizeRange = (range: { min: number; max: number }) => {
  const min = clamp(range.min);
  const max = clamp(range.max);
  if (min > max) return { min: max, max: min };
  return { min, max };
};

export const parseQueryToFilters = (fallback: TraitFilters = DEFAULT_TRAIT_FILTERS): BreedQuery => {
  const searchParams = new URLSearchParams(window.location.search);
  const searchText = searchParams.get('name') || '';
  const traitFilters = TRAIT_KEYS.reduce((acc, key) => {
    const rawMin = Number(searchParams.get(`${key}_min`));
    const rawMax = Number(searchParams.get(`${key}_max`));
    const defaultRange = fallback[key];
    const min = Number.isNaN(rawMin) ? defaultRange.min : rawMin;
    const max = Number.isNaN(rawMax) ? defaultRange.max : rawMax;
    return { ...acc, [key]: normalizeRange({ min, max }) } as TraitFilters;
  }, {} as TraitFilters);

  return { searchText, traitFilters };
};

export const syncQueryString = (breedQuery: BreedQuery) => {
  const params = new URLSearchParams();
  if (breedQuery.searchText) params.set('name', breedQuery.searchText);
  TRAIT_KEYS.forEach((key) => {
    const range = breedQuery.traitFilters?.[key] || DEFAULT_TRAIT_FILTERS[key];
    params.set(`${key}_min`, String(range.min));
    params.set(`${key}_max`, String(range.max));
  });
  const nextUrl = `${window.location.pathname}?${params.toString()}`;
  window.history.replaceState({}, '', nextUrl);
};

export const resetTraitFilters = (): TraitFilters =>
  TRAIT_KEYS.reduce(
    (acc, key) => ({ ...acc, [key]: { ...DEFAULT_TRAIT_FILTERS[key] } }),
    {} as TraitFilters,
  );
