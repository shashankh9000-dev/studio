'use server';

/**
 * @fileOverview Generates real-time announcements summarizing changes to event schedule, team information, or point standings.
 *
 * - generateAnnouncement - A function that generates a concise announcement based on the provided changes.
 * - AnnouncementInput - The input type for the generateAnnouncement function, detailing the type and content of the change.
 * - AnnouncementOutput - The return type for the generateAnnouncement function, containing the generated announcement text.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnnouncementInputSchema = z.object({
  changeType: z.enum(['eventSchedule', 'teamInformation', 'pointStandings']).describe('The type of change that occurred.'),
  changeDetails: z.string().describe('Detailed description of the change.'),
});
export type AnnouncementInput = z.infer<typeof AnnouncementInputSchema>;

const AnnouncementOutputSchema = z.object({
  announcementText: z.string().describe('A concise announcement summarizing the changes.'),
});
export type AnnouncementOutput = z.infer<typeof AnnouncementOutputSchema>;

export async function generateAnnouncement(input: AnnouncementInput): Promise<AnnouncementOutput> {
  return generateAnnouncementFlow(input);
}

const announcementPrompt = ai.definePrompt({
  name: 'announcementPrompt',
  input: {schema: AnnouncementInputSchema},
  output: {schema: AnnouncementOutputSchema},
  prompt: `You are an AI assistant designed to generate short, engaging announcements for a college fest website.

  Based on the type of change and the details provided, create a concise announcement that informs users about the update.

  Change Type: {{{changeType}}}
  Change Details: {{{changeDetails}}}

  Announcement:`,
});

const generateAnnouncementFlow = ai.defineFlow(
  {
    name: 'generateAnnouncementFlow',
    inputSchema: AnnouncementInputSchema,
    outputSchema: AnnouncementOutputSchema,
  },
  async input => {
    const {output} = await announcementPrompt(input);
    return output!;
  }
);
