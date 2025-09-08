"use client";

import { useState, useMemo, useContext } from 'react';
import { MediaContext } from '@/context/media-context';
import type { MediaFile } from '@/lib/data';
import { MediaCard } from '@/components/media-card';
import { MediaControls } from '@/components/media-controls';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Music } from 'lucide-react';

export default function AudioPage() {
  const { mediaFiles } = useContext(MediaContext);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOrder, setSortOrder] = useState<'name-asc' | 'name-desc' | 'date-asc' | 'date-desc'>('date-desc');
  
  const audio = useMemo(() => mediaFiles.filter(f => f.type === 'audio'), [mediaFiles]);

  const filteredAndSortedAudio = useMemo(() => {
    let filtered = audio.filter((track) =>
      track.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return filtered.sort((a: MediaFile, b: MediaFile) => {
      switch (sortOrder) {
        case 'name-asc':
          return a.name.localeCompare(b.name);
        case 'name-desc':
          return b.name.localeCompare(a.name);
        case 'date-asc':
          return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        case 'date-desc':
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        default:
          return 0;
      }
    });
  }, [audio, searchTerm, sortOrder]);

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight font-headline">Audio</h2>
      </div>
      <MediaControls
        searchTerm={searchTerm}
        onSearchTermChange={setSearchTerm}
        sortOrder={sortOrder}
        onSortOrderChange={setSortOrder}
        mediaType="audio"
      />
      {filteredAndSortedAudio.length === 0 ? (
         <Card className="text-center">
            <CardHeader>
              <CardTitle>No hay archivos de audio</CardTitle>
              <CardDescription>
                Añade una carpeta en la sección "Directorios" para ver tu audio aquí.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Music className="mx-auto h-12 w-12 text-muted-foreground" />
            </CardContent>
          </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredAndSortedAudio.map((track) => (
            <MediaCard key={track.id} media={track} />
          ))}
        </div>
      )}
    </div>
  );
}
