import { BASE_POKEAPI_URL, BASE_SPRITE_URL, DEFAULT_IMAGE_URL } from '../constants/api';
import {  ITEMS_PER_PAGE } from '../constants/pagination';

const fetchPokeAPI = (url = BASE_POKEAPI_URL, limit =  ITEMS_PER_PAGE) => {
  const parsedUrl = new URL(url);

  parsedUrl.searchParams.set('limit', limit);

  return fetch(parsedUrl)
    .then(response => response.json())
    .then(json => {
      return json;
    })
    .catch(error => {
      throw error;
    });
};

export const getPokemonImage = (id = 1) => id <= 1025 ? `${BASE_SPRITE_URL}/${id}.png` : DEFAULT_IMAGE_URL;

export default fetchPokeAPI;