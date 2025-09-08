"use client";

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { createSmartPlaylist } from './action';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { List, ListChecks, Sparkles, Terminal } from 'lucide-react';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? 'Generating...' : 'Generate Playlist'}
      <Sparkles className="ml-2 h-4 w-4" />
    </Button>
  );
}

export default function SmartPlaylistsPage() {
  const initialState = {};
  const [state, dispatch] = useActionState(createSmartPlaylist, initialState);

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight font-headline">Smart Playlists</h2>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        <Card>
          <form action={dispatch}>
            <CardHeader>
              <CardTitle>Create a Playlist</CardTitle>
              <CardDescription>
                Describe the kind of playlist you want, and our AI will generate it for you.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="criteria">Playlist Criteria</Label>
                <Textarea
                  id="criteria"
                  name="criteria"
                  placeholder="e.g., 'Upbeat indie rock for a road trip', 'Chill lofi beats for studying'"
                  required
                />
                {state.formErrors?.criteria && (
                  <p className="text-sm text-destructive">{state.formErrors.criteria.join(', ')}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="numberOfSongs">Number of Songs</Label>
                <Input id="numberOfSongs" name="numberOfSongs" type="number" defaultValue="10" min="5" max="50" />
                {state.formErrors?.numberOfSongs && (
                  <p className="text-sm text-destructive">{state.formErrors.numberOfSongs.join(', ')}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="exampleSongs">Example Songs (optional)</Label>
                <Input
                  id="exampleSongs"
                  name="exampleSongs"
                  placeholder="e.g., 'Fleetwood Mac - Dreams, Tame Impala - The Less I Know The Better'"
                />
                <p className="text-xs text-muted-foreground">Separate songs with a comma.</p>
                 {state.formErrors?.exampleSongs && (
                  <p className="text-sm text-destructive">{state.formErrors.exampleSongs.join(', ')}</p>
                )}
              </div>
            </CardContent>
            <CardFooter>
              <SubmitButton />
            </CardFooter>
          </form>
        </Card>

        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle>Generated Playlist</CardTitle>
            <CardDescription>Your AI-curated playlist will appear here.</CardDescription>
          </CardHeader>
          <CardContent className="flex-grow flex items-center justify-center">
            {state.error && (
              <Alert variant="destructive">
                <Terminal className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{state.error}</AlertDescription>
              </Alert>
            )}
            {!state.playlist && !state.error && (
              <div className="text-center text-muted-foreground">
                <List className="mx-auto h-12 w-12" />
                <p>Your playlist is waiting to be created.</p>
              </div>
            )}
            {state.playlist && (
              <div className="w-full space-y-2">
                <ul className="divide-y rounded-md border">
                  {state.playlist.map((song, index) => (
                    <li key={index} className="flex items-center gap-4 p-3">
                      <ListChecks className="h-5 w-5 text-primary" />
                      <span className="font-medium">{song}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
