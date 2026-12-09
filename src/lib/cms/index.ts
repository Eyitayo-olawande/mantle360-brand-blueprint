import { localResources } from "./local-resources";
import type { Resource } from "./types";

export type { Resource, ResourceFormat } from "./types";

// Content source adapter. Swap these for Strapi REST calls when the CMS is connected.
export async function getResources(): Promise<Resource[]> {
  return [...localResources].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export async function getResource(slug: string): Promise<Resource | null> {
  return localResources.find((r) => r.slug === slug) ?? null;
}

export const resourcesQuery = { queryKey: ["resources"] as const, queryFn: getResources };
