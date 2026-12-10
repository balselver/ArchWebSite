import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const projeler = defineCollection({
	loader: glob({ pattern: "*.md", base: "./src/content/projeler" }),
	schema: ({ image }) =>
		z.object({
			baslik: z.string(),
			ozet: z.string().max(160),
			kategori: z.enum([
				"villa-konut-projeleri",
				"ic-mimarlik",
				"ofis-ticari",
				"ruhsat-projesi",
				"kentsel-donusum",
			]),
			konum: z.string(),
			yil: z.number(),
			alan: z.number().optional(),
			kapak: image(),
			kapakAlt: z.string(),
			galeri: z.array(z.object({ src: image(), alt: z.string() })).default([]),
			oneCikan: z.boolean().default(false),
		}),
});

export const collections = { projeler };