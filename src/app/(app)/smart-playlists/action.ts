"use server";

import {
  generateSmartPlaylist,
  SmartPlaylistInput,
} from '@/ai/flows/smart-playlist-generation';
import { z } from 'zod';

const SmartPlaylistFormSchema = z.object({
  criteria: z.string().min(10, {
    message: 'Please describe your playlist criteria in at least 10 characters.',
  }),
  numberOfSongs: z.coerce.number().min(5).max(50),
  exampleSongs: z.string().optional(),
});

type PlaylistState = {
  formErrors?: z.ZodError<typeof SmartPlaylistFormSchema>['formErrors'];
  error?: string;
  playlist?: string[];
};

export async function createSmartPlaylist(
  prevState: PlaylistState,
  formData: FormData
): Promise<PlaylistState> {
  const validatedFields = SmartPlaylistFormSchema.safeParse({
    criteria: formData.get('criteria'),
    numberOfSongs: formData.get('numberOfSongs'),
    exampleSongs: formData.get('exampleSongs'),
  });

  if (!validatedFields.success) {
    return {
      formErrors: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    const exampleSongsArray = validatedFields.data.exampleSongs
      ? validatedFields.data.exampleSongs.split(',').map((s) => s.trim()).filter(Boolean)
      : undefined;

    const input: SmartPlaylistInput = {
      ...validatedFields.data,
      exampleSongs: exampleSongsArray,
    };

    const result = await generateSmartPlaylist(input);

    if (result.playlist && result.playlist.length > 0) {
      return { playlist: result.playlist };
    } else {
      return { error: 'The AI could not generate a playlist with the given criteria. Please try being more specific.' };
    }
  } catch (e) {
    console.error(e);
    return { error: 'An unexpected error occurred. Please try again later.' };
  }
}
