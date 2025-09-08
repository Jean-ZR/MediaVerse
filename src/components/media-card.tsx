import Image from 'next/image';
import { Music, Video, Clock, PlayCircle } from 'lucide-react';
import type { MediaFile } from '@/lib/data';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useState } from 'react';
import { Dialog, DialogContent } from '@/components/ui/dialog';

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
            <span>{media.duration}</span>
          </div>
        </CardFooter>
      </Card>

      <Dialog open={isPlayerOpen} onOpenChange={setIsPlayerOpen}>
        <DialogContent className="max-w-4xl h-auto p-0">
          {media.type === 'video' ? (
            <video src={media.url} controls autoPlay className="w-full h-full rounded-lg" />
          ) : (
             <div className="flex flex-col items-center justify-center p-8 space-y-4">
                <div className="w-48 h-48 relative">
                   <Image
                      src={thumbnailUrl}
                      alt={`Thumbnail for ${media.name}`}
                      fill
                      className="object-cover rounded-lg"
                   />
                </div>
                <h2 className="text-2xl font-bold">{media.name}</h2>
                <audio src={media.url} controls autoPlay className="w-full" />
             </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
