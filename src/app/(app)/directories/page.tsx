"use client";

import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { FolderPlus, Folder, FileVideo, Music } from 'lucide-react';

interface FileSystemFile {
  name: string;
  kind: 'file';
  type: 'video' | 'audio' | 'unknown';
}

interface FileSystemDirectory {
  name: string;
  kind: 'directory';
  children: (FileSystemFile | FileSystemDirectory)[];
}

type FileSystemItem = FileSystemFile | FileSystemDirectory;

export default function DirectoriesPage() {
  const [directories, setDirectories] = useState<FileSystemDirectory[]>([]);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);


  const handleFilesSelected = (files: FileList | null) => {
    if (!files || files.length === 0) {
      return;
    }

    // Heurística para obtener un nombre de directorio (del path del primer archivo)
    const firstFile = files[0];
    const relativePath = (firstFile as any).webkitRelativePath || firstFile.name;
    const directoryName = relativePath.split('/')[0] || 'Selected Files';


    const directoryContent: FileSystemItem[] = [];
    for (const file of Array.from(files)) {
      const fileType = file.type.startsWith('video/') ? 'video' :
                       file.type.startsWith('audio/') ? 'audio' :
                       'unknown';
      if (fileType !== 'unknown') {
        directoryContent.push({ name: file.name, kind: 'file', type: fileType });
      }
    }

     if (directoryContent.length === 0) {
      setError('La selección no contiene archivos de video o audio soportados.');
      return;
    }

    const newDirectory: FileSystemDirectory = {
      name: directoryName,
      kind: 'directory',
      children: directoryContent,
    };
    
    setDirectories(prev => {
      // Evitar duplicados
      if(prev.find(d => d.name === newDirectory.name)) {
        return prev;
      }
      return [...prev, newDirectory]
    });
    setError(null);
  };

  const handleSelectFolderClick = () => {
    fileInputRef.current?.click();
  };


  const renderContent = (items: FileSystemItem[]) => {
    if (items.length === 0) {
      return <p className="text-sm text-muted-foreground italic p-4">La carpeta no contiene archivos de video o audio soportados.</p>;
    }

    return (
      <ul className="space-y-2 pt-2">
        {items.map((item, index) => (
          <li key={`${item.name}-${index}`} className="flex items-center gap-2 text-sm ml-4">
            {item.type === 'video' && <FileVideo className="h-4 w-4 text-muted-foreground" />}
            {item.type === 'audio' && <Music className="h-4 w-4 text-muted-foreground" />}
            <span className="truncate">{item.name}</span>
          </li>
        ))}
      </ul>
    );
  };


  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
       <input
        type="file"
        ref={fileInputRef}
        onChange={(e) => handleFilesSelected(e.target.files)}
        multiple
        style={{ display: 'none' }}
        // @ts-ignore
        webkitdirectory="true"
        mozdirectory="true"
        directory="true"
      />
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight font-headline">Directorios</h2>
        <Button onClick={handleSelectFolderClick}>
          <FolderPlus className="mr-2 h-4 w-4" />
          Añadir Carpeta
        </Button>
      </div>

      {error && (
        <Card className="bg-destructive/10 text-destructive-foreground">
          <CardHeader>
            <CardTitle>Error</CardTitle>
          </CardHeader>
          <CardContent>
            <p>{error}</p>
          </CardContent>
        </Card>
      )}

      <div className="space-y-4">
        {directories.length === 0 && !error ? (
          <Card className="text-center">
            <CardHeader>
              <CardTitle>No hay carpetas añadidas</CardTitle>
              <CardDescription>
                Añade una carpeta para empezar a gestionar tus archivos multimedia.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <FolderPlus className="mx-auto h-12 w-12 text-muted-foreground" />
            </CardContent>
          </Card>
        ) : (
          directories.map((dir) => (
            <Card key={dir.name}>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Folder className="h-6 w-6 text-primary" />
                  <CardTitle>{dir.name}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                {renderContent(dir.children)}
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
