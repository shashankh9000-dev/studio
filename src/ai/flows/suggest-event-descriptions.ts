'use server';

/**
 * @fileOverview An AI agent for suggesting event descriptions.
 *
 * - suggestEventDescriptions - A function that suggests event descriptions using GenAI.
 * - SuggestEventDescriptionsInput - The input type for the suggestEventDescriptions function.
 * - SuggestEventDescriptionsOutput - The return type for the suggestEventDescriptions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestEventDescriptionsInputSchema = z.object({
  eventName: z.string().describe('The name of the event.'),
  eventCategory: z.string().describe('The category of the event (e.g., sports, music, academic).'),
  targetAudience: z.string().describe('The target audience for the event (e.g., students, faculty, general public).'),
});
export type SuggestEventDescriptionsInput = z.infer<typeof SuggestEventDescriptionsInputSchema>;

const SuggestEventDescriptionsOutputSchema = z.object({
  description: z.string().describe('A suggested description for the event.'),
});
export type SuggestEventDescriptionsOutput = z.infer<typeof SuggestEventDescriptionsOutputSchema>;

export async function suggestEventDescriptions(input: SuggestEventDescriptionsInput): Promise<SuggestEventDescriptionsOutput> {
  return suggestEventDescriptionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestEventDescriptionsPrompt',
  input: {schema: SuggestEventDescriptionsInputSchema},
  output: {schema: SuggestEventDescriptionsOutputSchema},
  prompt: `You are an expert event description writer for college festivals.

  Based on the event name, category, and target audience, generate an engaging and informative event description.

  Event Name: {{{eventName}}}
  Event Category: {{{eventCategory}}}
  Target Audience: {{{targetAudience}}}
  `,
});

const suggestEventDescriptionsFlow = ai.defineFlow(
  {
    name: 'suggestEventDescriptionsFlow',
    inputSchema: SuggestEventDescriptionsInputSchema,
    outputSchema: SuggestEventDescriptionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
