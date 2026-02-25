import axios from 'axios';
import { BreedQuery } from '../types/breedQuery';
import { buildFilterParams } from '../components/FilterPanel/utils';

export const api = axios.create({
  baseURL: 'https://api.api-ninjas.com/v1',
  headers: {
    'X-Api-Key': '3XwDDJ4tF0WvfpedZ78fOg==hHebLcbYil6lDT1V'
  },
  params: {
    'min_life_expectancy': '1'
  }
})

export const getBreedsPage = async (offset = 0, breedQuery: BreedQuery = {}, options = {}) => {
  const params = new URLSearchParams();
  params.set('offset', String(offset));
  if (breedQuery.searchText) params.set('name', breedQuery.searchText);
  const filterParams = buildFilterParams(breedQuery);
  Object.entries(filterParams).forEach(([key, value]) => params.set(key, String(value)));

  const response = await api.get(`/dogs?${params.toString()}`, options);
  return response.data;
}
