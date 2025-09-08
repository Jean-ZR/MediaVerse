"use client";

import { useContext, useMemo } from 'react';
import { MediaContext } from '@/context/media-context';
import { MediaCard } from '@/components/media-card';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus, Shuffle, Download, Heart, Volume2, Video, Music, Settings } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  const { mediaFiles, addMediaFiles } = useContext(MediaContext);
  
  const stats = useMemo(() => {
    const videoCount = mediaFiles.filter(f => f.type === 'video').length;
    const audioCount = mediaFiles.filter(f => f.type === 'audio').length;
    const totalSize = mediaFiles.reduce((acc, file) => {
        const size = parseFloat(file.size);
        return acc + size;
    }, 0);

    return [
        { label: "Total Videos", value: videoCount, change: "+0%", color: "from-purple-500 to-pink-500" },
        { label: "Audio Files", value: audioCount, change: "+0%", color: "from-blue-500 to-cyan-500" },
        { label: "Storage Used", value: `${totalSize.toFixed(2)} MB`, change: "+0%", color: "from-green-500 to-emerald-500" },
        { label: "Playlists", value: "0", change: "+0%", color: "from-orange-500 to-red-500" }
    ];
  }, [mediaFiles]);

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
        <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-foreground">
                Dashboard
              </h2>
              <p className="text-muted-foreground mt-1">
                Welcome back! Here's what's happening with your media.
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <Button asChild className="bg-gradient-to-r from-primary to-accent text-primary-foreground font-medium hover:scale-105 transition-transform duration-200 shadow-lg">
                <Link href="/directories">
                    <Plus className="w-4 h-4 inline mr-2" />
                    Add Media
                </Link>
              </Button>
            </div>
          </div>

        <div className="p-2 md:p-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => (
              <Card key={index} className="bg-card/50 backdrop-blur-xl border-border/50 hover:scale-105 transition-all duration-300 shadow-lg">
                 <CardHeader className={`flex flex-row items-center justify-between space-y-0 pb-2`}>
                    <CardTitle className="text-sm font-medium">{stat.label}</CardTitle>
                 </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{stat.value}</div>
                    <p className="text-xs text-green-500 font-medium">{stat.change} vs last month</p>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card className="bg-card/50 backdrop-blur-xl border-border/50 shadow-lg">
                <CardHeader className="flex flex-row items-center justify-between">
                  <div className="flex items-center space-x-3">
                     <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                        <Video className="w-4 h-4 text-white" />
                     </div>
                     <CardTitle className="text-xl">Recently Added Videos</CardTitle>
                  </div>
                  <Button variant="link" asChild className="text-sm text-primary font-medium">
                      <Link href="/videos">View All</Link>
                  </Button>
                </CardHeader>
                <CardContent>
                  {recentVideos.length > 0 ? (
                    <div className="space-y-4">
                      {recentVideos.map((video) => (
                        <div key={video.id} className="flex items-center space-x-4 p-2 rounded-xl bg-muted/30 hover:bg-muted/50 transition-all duration-200 cursor-pointer group">
                           <div className="w-16 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center text-2xl">
                                <Video className="w-6 h-6 text-white"/>
                           </div>
                           <div className="flex-1">
                                <h4 className="font-medium text-foreground group-hover:text-primary transition-colors">{video.name}</h4>
                                <p className="text-sm text-muted-foreground">{video.duration} • {video.size}</p>
                           </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12">
                      <Video className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground mb-4">No videos added yet. Add a directory to get started.</p>
                       <Button asChild className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-2 rounded-lg hover:scale-105 transition-transform duration-200">
                          <Link href="/directories">Add Directory</Link>
                       </Button>
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card className="bg-card/50 backdrop-blur-xl border-border/50 shadow-lg">
                 <CardHeader className="flex flex-row items-center justify-between">
                  <div className="flex items-center space-x-3">
                     <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-blue-500 rounded-lg flex items-center justify-center">
                        <Music className="w-4 h-4 text-white" />
                     </div>
                     <CardTitle className="text-xl">Recently Added Audio</CardTitle>
                  </div>
                  <Button variant="link" asChild className="text-sm text-primary font-medium">
                      <Link href="/audio">View All</Link>
                  </Button>
                </CardHeader>
                <CardContent>
                   {recentAudio.length > 0 ? (
                    <div className="space-y-4">
                      {recentAudio.map((audio) => (
                         <div key={audio.id} className="flex items-center space-x-4 p-2 rounded-xl bg-muted/30 hover:bg-muted/50 transition-all duration-200 cursor-pointer group">
                           <div className="w-16 h-12 bg-gradient-to-br from-green-500 to-blue-500 rounded-xl flex items-center justify-center text-2xl">
                               <Music className="w-6 h-6 text-white"/>
                           </div>
                           <div className="flex-1">
                                <h4 className="font-medium text-foreground group-hover:text-primary transition-colors">{audio.name}</h4>
                                <p className="text-sm text-muted-foreground">{audio.duration} • {audio.size}</p>
                           </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                     <div className="text-center py-12">
                      <Music className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground mb-4">No audio files added yet. Add a directory to get started.</p>
                       <Button asChild className="bg-gradient-to-r from-green-500 to-blue-500 text-white px-6 py-2 rounded-lg hover:scale-105 transition-transform duration-200">
                         <Link href="/directories">Add Directory</Link>
                       </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
          </div>

          <div className="mt-8">
            <h3 className="text-xl font-bold text-foreground mb-6">
              Quick Actions
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { icon: Shuffle, label: "Shuffle Play", color: "from-purple-500 to-pink-500" },
                { icon: Download, label: "Import Media", color: "from-blue-500 to-cyan-500" },
                { icon: Heart, label: "Create Playlist", color: "from-red-500 to-orange-500" },
                { icon: Volume2, label: "Audio Settings", color: "from-green-500 to-emerald-500" }
              ].map((action, index) => (
                <button key={index} className="bg-card/50 backdrop-blur-xl rounded-xl p-6 border border-border/50 hover:scale-105 transition-all duration-300 shadow-lg group">
                  <div className={`w-10 h-10 bg-gradient-to-br ${action.color} rounded-lg mb-3 mx-auto flex items-center justify-center group-hover:scale-110 transition-transform duration-200`}>
                    <action.icon className="w-5 h-5 text-white" />
                  </div>
                  <p className="text-sm font-medium text-foreground text-center">
                    {action.label}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>
    </div>
  );
}
