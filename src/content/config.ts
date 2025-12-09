import { defineCollection, z } from 'astro:content';

const carsCollection = defineCollection({
    schema: z.object({
        title: z.string(),
        description: z.string(),
        price: z.string(),
        category: z.string(),
        mainImage: z.string(),
        imagesExterior: z.array(z.string()),
        descriptionExterior: z.string(),
        imagesInterior: z.array(z.string()),
        specs: z.array(
            z.object({
                title: z.string(),
                description: z.string(),
            })
        ),
    }),
});


export const collections = {
    cars: carsCollection,
};