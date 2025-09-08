"use client";

import { useContext, useMemo } from 'react';
import { MediaContext } from '@/context/media-context';
import { MediaCard } from '@/components/media-card';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function DashboardPage() {
  const { mediaFiles } = useContext(MediaContext);
  
  const recentVideos = useMemo(() => 
    mediaFiles
      .filter(f => f.type === 'video')
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 3), 
    [mediaFiles]
  );

  const recentAudio = useMemo(() =>
    mediaFiles
      .filter(f => f.type === 'audio')
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 3),
    [mediaFiles]
  );


  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight font-headline">Dashboard</h2>
      </div>

      <div className="space-y-8">
        <Card>
          <CardHeader>
            <CardTitle>Recently Added Videos</CardTitle>
          </CardHeader>
          <CardContent>
            {recentVideos.length > 0 ? (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {recentVideos.map((video) => (
                  <MediaCard key={video.id} media={video} />
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">No videos added yet. Add a directory to get started.</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recently Added Audio</CardTitle>
          </CardHeader>
          <CardContent>
             {recentAudio.length > 0 ? (
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {recentAudio.map((audio) => (
                    <MediaCard key={audio.id} media={audio} />
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">No audio files added yet. Add a directory to get started.</p>
              )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
