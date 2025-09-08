import { useState, useRef, useCallback } from 'react';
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

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      setFiles((prevFiles) => [...prevFiles, ...Array.from(event.target.files as FileList)]);
    }
  };

  const removeFile = (index: number) => {
    setFiles((prevFiles) => prevFiles.filter((_, i) => i !== index));
  };
  
  const onDrop = useCallback((event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    if (event.dataTransfer.files) {
        const acceptedFiles = Array.from(event.dataTransfer.files).filter(file => 
            mediaType === 'video' ? file.type.startsWith('video/') : file.type.startsWith('audio/')
        );
        setFiles(prevFiles => [...prevFiles, ...acceptedFiles]);
    }
  }, [mediaType]);

  const onDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
  };
  
  const onDragLeave = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
  };

  const acceptTypes = mediaType === 'video' ? 'video/*' : 'audio/mp3,audio/wav,audio/aac,audio/flac';

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]" onDragOver={onDragOver} onDragLeave={onDragLeave} onDrop={onDrop}>
        <DialogHeader>
          <DialogTitle>Cargar {mediaType === 'video' ? 'Videos' : 'Audio'}</DialogTitle>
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
                <li key={index} className="flex items-center justify-between p-2">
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
          <Button onClick={() => alert('Carga no implementada')} disabled={files.length === 0}>
            Subir {files.length} archivo(s)
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
