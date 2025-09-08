"use client";

import { useState, useMemo } from 'react';
import { videos, MediaFile } from '@/lib/data';
import { MediaCard } from '@/components/media-card';
import { MediaControls } from '@/components/media-controls';

export default function VideosPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOrder, setSortOrder] = useState<'name-asc' | 'name-desc' | 'date-asc' | 'date-desc'>('date-desc');

  const filteredAndSortedVideos = useMemo(() => {
    let filtered = videos.filter((video) =>
      video.name.toLowerCase().includes(searchTerm.toLowerCase())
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
  }, [searchTerm, sortOrder]);

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight font-headline">Videos</h2>
      </div>
      <MediaControls
        searchTerm={searchTerm}
        onSearchTermChange={setSearchTerm}
        sortOrder={sortOrder}
        onSortOrderChange={setSortOrder}
        mediaType="video"
      />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredAndSortedVideos.map((video) => (
          <MediaCard key={video.id} media={video} />
        ))}
      </div>
    </div>
  );
}
