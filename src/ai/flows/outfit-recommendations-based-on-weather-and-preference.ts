'use server';

/**
 * @fileOverview This file defines a Genkit flow for providing outfit recommendations based on weather and user preferences.
 *
 * - outfitRecommendationsBasedOnWeatherAndPreference - A function that generates outfit recommendations based on weather and preferences.
 * - OutfitRecommendationsInput - The input type for the outfitRecommendationsBasedOnWeatherAndPreference function.
 * - OutfitRecommendationsOutput - The return type for the outfitRecommendationsBasedOnWeatherAndPreference function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const OutfitRecommendationsInputSchema = z.object({
  userPreferences: z
    .string()
    .describe('The user profile, including style preferences.'),
  weatherDescription: z.string().describe('The current weather conditions.'),
  outfitExamples: z
    .string()
    .describe(
      'Example outfits the user likes, as a JSON array of outfit descriptions.'
    ),
});
export type OutfitRecommendationsInput = z.infer<
  typeof OutfitRecommendationsInputSchema
>;

const OutfitRecommendationsOutputSchema = z.object({
  recommendation: z.string().describe('The outfit recommendation.'),
});
export type OutfitRecommendationsOutput = z.infer<
  typeof OutfitRecommendationsOutputSchema
>;

export async function outfitRecommendationsBasedOnWeatherAndPreference(
  input: OutfitRecommendationsInput
): Promise<OutfitRecommendationsOutput> {
  return outfitRecommendationsBasedOnWeatherAndPreferenceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'outfitRecommendationsBasedOnWeatherAndPreferencePrompt',
  input: {schema: OutfitRecommendationsInputSchema},
  output: {schema: OutfitRecommendationsOutputSchema},
  prompt: `You are a personal stylist. Given the user's style preferences, the current weather conditions, and example outfits they like, recommend an outfit.

User Preferences: {{{userPreferences}}}

Weather Conditions: {{{weatherDescription}}}

Example Outfits: {{{outfitExamples}}}

Recommendation:`,
});

const outfitRecommendationsBasedOnWeatherAndPreferenceFlow = ai.defineFlow(
  {
    name: 'outfitRecommendationsBasedOnWeatherAndPreferenceFlow',
    inputSchema: OutfitRecommendationsInputSchema,
    outputSchema: OutfitRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
