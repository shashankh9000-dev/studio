'use server';

/**
 * @fileOverview Optimizes the event schedule for maximum readability.
 *
 * - optimizeEventSchedule - A function that optimizes the event schedule.
 * - OptimizeEventScheduleInput - The input type for the optimizeEventSchedule function.
 * - OptimizeEventScheduleOutput - The return type for the optimizeEventSchedule function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const OptimizeEventScheduleInputSchema = z.object({
  events: z.array(
    z.object({
      date: z.string().describe('The date of the event (YYYY-MM-DD).'),
      time: z.string().describe('The time of the event (HH:MM).'),
      description: z.string().describe('The description of the event.'),
    })
  ).describe('An array of event objects to be scheduled.'),
});
export type OptimizeEventScheduleInput = z.infer<typeof OptimizeEventScheduleInputSchema>;

const OptimizeEventScheduleOutputSchema = z.object({
  optimizedSchedule: z.array(
    z.object({
      date: z.string().describe('The date of the event (YYYY-MM-DD).'),
      time: z.string().describe('The time of the event (HH:MM).'),
      description: z.string().describe('The description of the event.'),
    })
  ).describe('The optimized event schedule, grouped by date and time for readability.'),
});
export type OptimizeEventScheduleOutput = z.infer<typeof OptimizeEventScheduleOutputSchema>;

export async function optimizeEventSchedule(input: OptimizeEventScheduleInput): Promise<OptimizeEventScheduleOutput> {
  return optimizeEventScheduleFlow(input);
}

const prompt = ai.definePrompt({
  name: 'optimizeEventSchedulePrompt',
  input: {schema: OptimizeEventScheduleInputSchema},
  output: {schema: OptimizeEventScheduleOutputSchema},
  prompt: `You are an expert event scheduler. Given the list of events, re-arrange the schedule for maximum readability.
Events on the same day should be grouped together. Time slots should be ordered chronologically. Any conflicting events should be highlighted.

Here are the events:

{{#each events}}
Date: {{date}}
Time: {{time}}
Description: {{description}}
\n
{{/each}}

Please provide the optimized event schedule in JSON format.
`,
});

const optimizeEventScheduleFlow = ai.defineFlow(
  {
    name: 'optimizeEventScheduleFlow',
    inputSchema: OptimizeEventScheduleInputSchema,
    outputSchema: OptimizeEventScheduleOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
