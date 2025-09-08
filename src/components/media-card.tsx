
import Image from 'next/image';
import { Music, Video, Clock, PlayCircle, SkipBack, SkipForward, Shuffle, Repeat, Volume2, PauseCircle, Repeat1 } from 'lucide-react';
import type { MediaFile } from '@/lib/data';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useState, useRef, useEffect, useContext } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Slider } from '@/components/ui/slider';
import { MediaContext } from '@/context/media-context';
import { Button } from '@/components/ui/button';

type MediaCardProps = {
  media: MediaFile;
};

export function MediaCard({ media }: MediaCardProps) {
  const [isPlayerOpen, setIsPlayerOpen] = useState(false);
  
  const thumbnailUrl = media.type === 'audio' 
    ? `https://picsum.photos/seed/${media.id}/600/400` 
    : media.thumbnailUrl;

  return (
    <>
      <Card className="overflow-hidden flex flex-col group cursor-pointer" onClick={() => setIsPlayerOpen(true)}>
        <CardHeader className="p-0 relative">
          <div className="aspect-video relative">
            <Image
              src={thumbnailUrl}
              alt={`Thumbnail for ${media.name}`}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              data-ai-hint={media.aiHint}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-center justify-center">
               <PlayCircle className="h-16 w-16 text-white/70 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </div>
          <div className="absolute bottom-0 left-0 p-4">
            <CardTitle className="text-lg font-bold text-white drop-shadow-lg">{media.name}</CardTitle>
          </div>
          <Badge variant="secondary" className="absolute top-2 right-2">
            {media.format}
          </Badge>
        </CardHeader>
        <CardContent className="p-4 flex-grow">
          <p className="text-sm text-muted-foreground truncate">{media.path}</p>
        </CardContent>
        <CardFooter className="p-4 pt-0 flex justify-between items-center text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            {media.type === 'video' ? <Video className="h-4 w-4" /> : <Music className="h-4 w-4" />}
            <span>{media.type.charAt(0).toUpperCase() + media.type.slice(1)}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4" />
            <span>{media.createdAt}</span>
          </div>
        </CardFooter>
      </Card>

      <MediaPlayerDialog 
        isOpen={isPlayerOpen} 
        onOpenChange={setIsPlayerOpen} 
        initialMedia={media}
      />
    </>
  );
}


type MediaPlayerDialogProps = {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  initialMedia: MediaFile;
};

function MediaPlayerDialog({ isOpen, onOpenChange, initialMedia }: MediaPlayerDialogProps) {
  const { mediaFiles } = useContext(MediaContext);
  const [currentMedia, setCurrentMedia] = useState(initialMedia);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(0.75);
  const [duration, setDuration] = useState(0);
  const [repeatMode, setRepeatMode] = useState<'off' | 'all' | 'one'>('off');
  const [isShuffling, setIsShuffling] = useState(false);
  
  const mediaRef = useRef<HTMLVideoElement | HTMLAudioElement>(null);

  const playlist = mediaFiles.filter(f => f.type === currentMedia.type);
  const currentIndex = playlist.findIndex(item => item.id === currentMedia.id);

  useEffect(() => {
    setCurrentMedia(initialMedia);
    setProgress(0);
  }, [initialMedia]);

  useEffect(() => {
    const mediaElement = mediaRef.current;
    if (!mediaElement) return;

    const updateProgress = () => {
      setProgress((mediaElement.currentTime / mediaElement.duration) * 100);
    };
    const handleLoadedMetadata = () => {
      setDuration(mediaElement.duration);
      if(isPlaying) mediaElement.play().catch(console.error);
    };
    const handleEnded = () => {
      if (repeatMode !== 'one') {
        handleNext();
      }
    };

    mediaElement.addEventListener('timeupdate', updateProgress);
    mediaElement.addEventListener('loadedmetadata', handleLoadedMetadata);
    mediaElement.addEventListener('ended', handleEnded);

    return () => {
      mediaElement.removeEventListener('timeupdate', updateProgress);
      mediaElement.removeEventListener('loadedmetadata', handleLoadedMetadata);
      mediaElement.removeEventListener('ended', handleEnded);
    };
  }, [currentMedia, repeatMode, isShuffling, playlist]);

  useEffect(() => {
    const mediaElement = mediaRef.current;
    if (!mediaElement) return;
    if (isPlaying) {
      mediaElement.play().catch(console.error);
    } else {
      mediaElement.pause();
    }
  }, [isPlaying, currentMedia]);

  useEffect(() => {
    if (mediaRef.current) {
      mediaRef.current.volume = volume;
    }
  }, [volume]);
  
  useEffect(() => {
    if (mediaRef.current) {
      mediaRef.current.loop = repeatMode === 'one';
    }
  }, [repeatMode]);

  const handlePlayPause = () => setIsPlaying(!isPlaying);

  const handleNext = () => {
    if (playlist.length === 0) return;
    if (isShuffling) {
      const nextIndex = Math.floor(Math.random() * playlist.length);
      setCurrentMedia(playlist[nextIndex]);
    } else {
      const nextIndex = (currentIndex + 1);
      if(nextIndex < playlist.length) {
        setCurrentMedia(playlist[nextIndex]);
      } else if (repeatMode === 'all') {
        setCurrentMedia(playlist[0]);
      } else {
        setIsPlaying(false);
      }
    }
    setProgress(0);
  };
  
  const handlePrev = () => {
    if (playlist.length === 0) return;
    if (isShuffling) {
      const nextIndex = Math.floor(Math.random() * playlist.length);
      setCurrentMedia(playlist[nextIndex]);
    } else {
      const prevIndex = (currentIndex - 1 + playlist.length) % playlist.length;
      setCurrentMedia(playlist[prevIndex]);
    }
    setProgress(0);
  };
  
  const toggleRepeatMode = () => {
    setRepeatMode(prev => {
        if (prev === 'off') return 'all';
        if (prev === 'all') return 'one';
        return 'off';
    });
  };

  const handleProgressChange = (value: number[]) => {
    if (mediaRef.current) {
      const newTime = (value[0] / 100) * mediaRef.current.duration;
      mediaRef.current.currentTime = newTime;
    }
  };
  
  const formatTime = (seconds: number) => {
    if (isNaN(seconds) || seconds < 0) return '0:00';
    const minutes = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${minutes}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const thumbnailUrl = currentMedia.type === 'audio' 
    ? `https://picsum.photos/seed/${currentMedia.id}/600/400` 
    : currentMedia.thumbnailUrl;

  return (
    <Dialog open={isOpen} onOpenChange={(open) => {
      if(!open) setIsPlaying(false);
      onOpenChange(open);
    }}>
      <DialogContent className="max-w-4xl h-auto p-0 bg-card border-0">
        <DialogHeader className="sr-only">
          <DialogTitle>{currentMedia.name}</DialogTitle>
          <DialogDescription>{currentMedia.path}</DialogDescription>
        </DialogHeader>
        <div className="flex flex-col">
          {currentMedia.type === 'video' ? (
            <video ref={mediaRef} src={currentMedia.url} className="w-full h-auto max-h-[70vh] rounded-t-lg" />
          ) : (
            <div className="flex items-center justify-center p-8">
              <Image src={thumbnailUrl} alt={`Thumbnail for ${currentMedia.name}`} width={256} height={256} className="object-cover rounded-lg shadow-2xl" />
            </div>
          )}

          <div className="p-6 space-y-4 bg-background/50 backdrop-blur-md rounded-b-lg">
             {/* Info */}
            <div className="text-center">
              <h2 className="text-xl font-bold text-foreground">{currentMedia.name}</h2>
              <p className="text-sm text-muted-foreground">{currentMedia.path}</p>
            </div>
            
            {/* Scrubber */}
            <div className="flex items-center gap-4">
                <span className="text-xs text-muted-foreground w-12 text-right">{formatTime(mediaRef.current?.currentTime || 0)}</span>
                <Slider value={[progress]} onValueChange={handleProgressChange} />
                <span className="text-xs text-muted-foreground w-12">{formatTime(duration)}</span>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" onClick={() => setIsShuffling(!isShuffling)} className={isShuffling ? 'text-primary' : 'text-muted-foreground'}>
                  <Shuffle className="h-5 w-5" />
                </Button>
                 <Button variant="ghost" size="icon" onClick={toggleRepeatMode} className={repeatMode !== 'off' ? 'text-primary' : 'text-muted-foreground'}>
                  {repeatMode === 'one' ? <Repeat1 className="h-5 w-5" /> : <Repeat className="h-5 w-5" />}
                </Button>
              </div>

              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" onClick={handlePrev} className="text-foreground">
                  <SkipBack className="h-6 w-6" />
                </Button>
                <Button variant="ghost" size="icon" onClick={handlePlayPause} className="text-foreground h-14 w-14">
                  {isPlaying ? <PauseCircle className="h-10 w-10" /> : <PlayCircle className="h-10 w-10" />}
                </Button>
                <Button variant="ghost" size="icon" onClick={handleNext} className="text-foreground">
                  <SkipForward className="h-6 w-6" />
                </Button>
              </div>

              <div className="flex items-center gap-2 w-32">
                <Volume2 className="h-5 w-5 text-muted-foreground" />
                <Slider value={[volume]} onValueChange={(v) => setVolume(v[0])} max={1} step={0.05} />
              </div>
            </div>
          </div>
        </div>

        {currentMedia.type === 'audio' && (
           <audio ref={mediaRef} src={currentMedia.url} />
        )}
      </DialogContent>
    </Dialog>
  );
}
