import type { PageLoad } from './$types';
import type { MetObject } from '$lib/types';

export const load: PageLoad = async ({ fetch, params }) => {
  const response = await fetch(
    `https://collectionapi.metmuseum.org/public/collection/v1/objects/${params.objectID}`
  );

  if (!response.ok) {
    throw new Error('Failed to load object');
  }

  const object: MetObject = await response.json();
  return { object };
};
