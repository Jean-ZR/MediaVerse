import { useState, useRef, useCallback, useContext } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { UploadCloud, File, X } from 'lucide-react';
import { MediaContext } from '@/context/media-context';
import type { MediaFile } from '@/lib/data';

type UploadDialogProps = {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  mediaType: 'audio' | 'video';
};

export function UploadDialog({
  isOpen,
  onOpenChange,
  mediaType,
}: UploadDialogProps) {
  const [files, setFiles] = useState<File[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { addMediaFiles } = useContext(MediaContext);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      const acceptedFiles = Array.from(event.target.files).filter((file) =>
        mediaType === 'video'
          ? file.type.startsWith('video/')
          : file.type.startsWith('audio/')
      );
      setFiles((prevFiles) => [...prevFiles, ...acceptedFiles]);
    }
  };

  const handleUpload = () => {
    const newMediaFiles: MediaFile[] = files.map((file) => {
      const fileType = file.type.startsWith('video/') ? 'video' : 'audio';
      const fileId = `${file.name}-${file.lastModified}`;
      
      const mediaFile: MediaFile = {
        id: fileId,
        name: file.name.split('.').slice(0, -1).join('.'),
        type: fileType,
        format: file.type.split('/')[1]?.toUpperCase() || 'N/A',
        duration: 'N/A', // This would require reading file metadata
        createdAt: new Date(file.lastModified).toISOString().split('T')[0],
        size: `${(file.size / (1024 * 1024)).toFixed(2)} MB`,
        thumbnailUrl: 'https://picsum.photos/600/400', // Placeholder
        path: 'Uploaded',
        aiHint: fileType,
        url: URL.createObjectURL(file), // Create a URL for playback
      };
      return mediaFile;
    });

    if (newMediaFiles.length > 0) {
      addMediaFiles(newMediaFiles);
    }
    
    setFiles([]); // Clear files after adding
    onOpenChange(false); // Close dialog
  };

  const removeFile = (index: number) => {
    setFiles((prevFiles) => prevFiles.filter((_, i) => i !== index));
  };

  const onDrop = useCallback(
    (event: React.DragEvent<HTMLDivElement>) => {
      event.preventDefault();
      event.stopPropagation();
      if (event.dataTransfer.files) {
        const acceptedFiles = Array.from(event.dataTransfer.files).filter(
          (file) =>
            mediaType === 'video'
              ? file.type.startsWith('video/')
              : file.type.startsWith('audio/')
        );
        setFiles((prevFiles) => [...prevFiles, ...acceptedFiles]);
      }
    },
    [mediaType]
  );

  const onDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
  };

  const onDragLeave = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
  };

  const acceptTypes =
    mediaType === 'video'
      ? 'video/*'
      : 'audio/mp3,audio/wav,audio/aac,audio/flac';

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent
        className="sm:max-w-[425px]"
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
      >
        <DialogHeader>
          <DialogTitle>
            Cargar {mediaType === 'video' ? 'Videos' : 'Audio'}
          </DialogTitle>
          <DialogDescription>
            Arrastra y suelta tus archivos aquí o haz clic para seleccionarlos.
          </DialogDescription>
        </DialogHeader>
        <div
          className="relative border-2 border-dashed border-muted-foreground/50 rounded-lg p-8 text-center cursor-pointer hover:bg-muted/50"
          onClick={() => fileInputRef.current?.click()}
        >
          <div className="flex flex-col items-center gap-2 text-muted-foreground">
            <UploadCloud className="h-12 w-12" />
            <span className="font-semibold">Haz clic para cargar</span>
            <p className="text-xs">o arrastra y suelta</p>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept={acceptTypes}
            className="hidden"
            onChange={handleFileChange}
          />
        </div>

        {files.length > 0 && (
          <div className="mt-4 space-y-2 max-h-48 overflow-y-auto">
            <h4 className="font-semibold">Archivos seleccionados:</h4>
            <ul className="divide-y rounded-md border">
              {files.map((file, index) => (
                <li
                  key={`${file.name}-${index}`}
                  className="flex items-center justify-between p-2"
                >
                  <div className="flex items-center gap-2 overflow-hidden">
                    <File className="h-5 w-5 shrink-0" />
                    <span className="truncate text-sm">{file.name}</span>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6"
                    onClick={() => removeFile(index)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </li>
              ))}
            </ul>
          </div>
        )}

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancelar
          </Button>
          <Button onClick={handleUpload} disabled={files.length === 0}>
            Subir {files.length} archivo(s)
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
