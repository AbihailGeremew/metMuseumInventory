import type { PageLoad } from './$types';
import type { MetObject } from '$lib/types';

export const load: PageLoad = async ({ fetch }) => {
  const response = await fetch('https://collectionapi.metmuseum.org/public/collection/v1/objects/436535');

  if (!response.ok) {
    throw new Error('Failed to load Wheat Field with Cypresses');
  }

  const object: MetObject = await response.json();
  return { object };
};
