import { videos, audio } from '@/lib/data';
import { MediaCard } from '@/components/media-card';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function DashboardPage() {
  const recentVideos = videos.slice(0, 3);
  const recentAudio = audio.slice(0, 3);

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
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {recentVideos.map((video) => (
                <MediaCard key={video.id} media={video} />
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recently Added Audio</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {recentAudio.map((audio) => (
                <MediaCard key={audio.id} media={audio} />
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
