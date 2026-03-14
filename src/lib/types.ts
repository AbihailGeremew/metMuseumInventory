export type MetObject = {
  objectID: number;
  title: string;
  primaryImage: string;
  objectURL: string;
  medium: string;
  dimensions: string;
  artistDisplayName: string;
  artistDisplayBio: string;
  department: string;
  repository: string;
  isPublicDomain: boolean;
};

export type MetSearchResponse = {
  total: number;
  objectIDs: number[] | null;
};
