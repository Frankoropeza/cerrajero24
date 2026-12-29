import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { FOTOS, type NombreFoto } from "./data/fotos";

const servicios = defineCollection({
  loader: glob({ base: "./src/content/servicios", pattern: "**/*.{md,mdx}" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    price: z.string().optional(),
    icon: z.string(),
    urgent: z.boolean().default(false),
    features: z.array(z.string()).default([]),
  }).strict(),
});

const zonas = defineCollection({
  loader: glob({ base: "./src/content/zonas", pattern: "**/*.{md,mdx}" }),
  schema: z.object({
    name: z.string(),
    city: z.string(),
    description: z.string(),
    phone: z.string(),
  }).strict(),
});

const blog = defineCollection({
  loader: glob({ base: "./src/content/blog", pattern: "**/*.{md,mdx}" }),
  schema: z.object({
    title: z.string(),
    seo: z.string().max(60),
    description: z.string(),
    pubDate: z.coerce.date(),
    foto: z.enum(Object.keys(FOTOS) as [NombreFoto, ...NombreFoto[]]),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).min(8),
    author: z.string().default("Cerrajero 24"),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }).strict(),
});

export const collections = { servicios, zonas, blog };
