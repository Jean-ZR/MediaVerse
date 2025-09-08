'use server';

/**
 * @fileOverview Generates smart playlists based on user-defined criteria.
 *
 * - generateSmartPlaylist - A function that generates a smart playlist.
 * - SmartPlaylistInput - The input type for the generateSmartPlaylist function.
 * - SmartPlaylistOutput - The return type for the generateSmartPlaylist function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SmartPlaylistInputSchema = z.object({
  criteria: z
    .string()
    .describe(
      'The criteria for generating the playlist, such as mood, genre, or recently added.'
    ),
  numberOfSongs: z
    .number()
    .describe('The number of songs to include in the playlist.')
    .default(10),
  exampleSongs: z
    .array(z.string())
    .optional()
    .describe(
      'Example songs that match the specified criteria. Use for style transfer.'
    ),
});
export type SmartPlaylistInput = z.infer<typeof SmartPlaylistInputSchema>;

const SmartPlaylistOutputSchema = z.object({
  playlist: z.array(z.string()).describe('A list of song titles for the playlist.'),
});
export type SmartPlaylistOutput = z.infer<typeof SmartPlaylistOutputSchema>;

export async function generateSmartPlaylist(
  input: SmartPlaylistInput
): Promise<SmartPlaylistOutput> {
  return smartPlaylistFlow(input);
}

const prompt = ai.definePrompt({
  name: 'smartPlaylistPrompt',
  input: {schema: SmartPlaylistInputSchema},
  output: {schema: SmartPlaylistOutputSchema},
  prompt: `You are a smart playlist generator.  Based on the following criteria, generate a playlist of {{numberOfSongs}} songs.

Criteria: {{{criteria}}}

{% if exampleSongs %}
Here are some example songs that match the criteria:
{{#each exampleSongs}}
- {{{this}}}
{{/each}}
{% endif %}

Respond with just a list of song titles.
`, // enforcing songs
});

const smartPlaylistFlow = ai.defineFlow(
  {
    name: 'smartPlaylistFlow',
    inputSchema: SmartPlaylistInputSchema,
    outputSchema: SmartPlaylistOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
