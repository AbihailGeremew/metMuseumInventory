import type { PageLoad } from './$types';
import type { MetObject } from '$lib/types';

export const load: PageLoad = async ({ fetch }) => {
  const response = await fetch('https://collectionapi.metmuseum.org/public/collection/v1/objects/11417');

  if (!response.ok) {
    throw new Error('Failed to load Washington Crossing the Delaware');
  }

  const object: MetObject = await response.json();
  return { object };
};
