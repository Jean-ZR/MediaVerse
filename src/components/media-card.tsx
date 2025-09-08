import Image from 'next/image';
import { Music, Video, Clock } from 'lucide-react';
import type { MediaFile } from '@/lib/data';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

type MediaCardProps = {
  media: MediaFile;
};

export function MediaCard({ media }: MediaCardProps) {
  return (
    <Card className="overflow-hidden flex flex-col group">
      <CardHeader className="p-0 relative">
        <div className="aspect-video relative">
          <Image
            src={media.thumbnailUrl}
            alt={`Thumbnail for ${media.name}`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            data-ai-hint={media.aiHint}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        </div>
        <div className="absolute bottom-0 left-0 p-4">
          <CardTitle className="text-lg font-bold text-white drop-shadow-lg">{media.name}</CardTitle>
        </div>
        <Badge variant="secondary" className="absolute top-2 right-2">
          {media.format}
        </Badge>
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <p className="text-sm text-muted-foreground">{media.path}</p>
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
  );
}
