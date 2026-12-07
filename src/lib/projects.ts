import { getCollection, type CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projects'>;

/** Tag groups shown on cards, project pages and in the filter. Add a key here and in the schema to add a group. */
export const FACETS = ['platforms', 'technologies', 'languages'] as const;
export type Facet = (typeof FACETS)[number];

export const slugify = (value: string): string =>
  value
    .toLowerCase()
    .replace(/#/g, 'sharp')
    .replace(/\+/g, 'p')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

/** Route of a project page (the folder name is the project id). */
export const projectUrl = (id: string): string => `/projects/${id}`;

/** Link to the project list pre-filtered by one tag; the filter reads these query parameters. */
export const facetUrl = (facet: Facet, value: string): string => `/?${facet}=${slugify(value)}#projects`;

/** Every project folder in src/content/projects, listed at build time and sorted by `order`, then title. */
export async function getProjects(): Promise<Project[]> {
  const projects = await getCollection('projects');
  return projects.sort(
    (a, b) => a.data.order - b.data.order || a.data.title.localeCompare(b.data.title),
  );
}

export interface FacetOption {
  value: string;
  slug: string;
  count: number;
}

/** Unique tag values per facet (most used first), built from the projects on disk. */
export function getFacetOptions(projects: Project[]): Record<Facet, FacetOption[]> {
  const result = {} as Record<Facet, FacetOption[]>;
  for (const facet of FACETS) {
    const counts = new Map<string, number>();
    for (const project of projects) {
      for (const value of project.data[facet]) counts.set(value, (counts.get(value) ?? 0) + 1);
    }
    result[facet] = [...counts.entries()]
      .map(([value, count]) => ({ value, slug: slugify(value), count }))
      .sort((a, b) => b.count - a.count || a.value.localeCompare(b.value));
  }
  return result;
}

/** Extracts the video id from a youtube.com or youtu.be URL. */
export function youtubeId(url: string): string | undefined {
  const match = url.match(/(?:youtu\.be\/|[?&]v=|\/embed\/)([\w-]{11})/);
  return match?.[1];
}
