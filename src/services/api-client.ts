import axios from 'axios';
import { BreedQuery, TRAIT_KEYS, DEFAULT_TRAIT_FILTERS } from '../types/breedQuery';

export const api = axios.create({
  baseURL: 'https://api.api-ninjas.com/v1',
  headers: {
    'X-Api-Key': '3XwDDJ4tF0WvfpedZ78fOg==hHebLcbYil6lDT1V'
  },
  params: {
    'min_life_expectancy': '1'
  }
})

interface GetBreedsPageArgs {
  offset?: number;
  breedQuery: BreedQuery;
  signal?: AbortSignal;
}

const buildParams = (offset: number, breedQuery: BreedQuery) => {
  const params: Record<string, string | number> = {
    offset,
  };

  if (breedQuery.searchText) params.name = breedQuery.searchText;

  const traitFilters = breedQuery.traitFilters || DEFAULT_TRAIT_FILTERS;
  TRAIT_KEYS.forEach((key) => {
    const range = traitFilters[key] || DEFAULT_TRAIT_FILTERS[key];
    params[`${key}_min`] = range.min;
    params[`${key}_max`] = range.max;
  });

  return params;
};

export const getBreedsPage = async ({ offset = 0, breedQuery, signal }: GetBreedsPageArgs) => {
  const params = buildParams(offset, breedQuery);
  const response = await api.get('/dogs', { params, signal });
  return response.data;
}
