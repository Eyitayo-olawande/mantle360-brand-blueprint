// Shaped like a Strapi collection type so a Strapi adapter can replace the local one.
export type ResourceFormat = "Article" | "Guide" | "Insight" | "Video" | "Product update";

export interface Resource {
  slug: string;
  title: string;
  format: ResourceFormat;
  category: string;
  excerpt: string;
  body: string[];
  readingMinutes: number;
  publishedAt: string;
  placeholder: boolean;
}
