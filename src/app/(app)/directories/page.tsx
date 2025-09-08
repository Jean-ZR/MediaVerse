"use client";

import { useState } from 'react';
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

  const handleSelectFolder = async () => {
    setError(null);
    try {
      if ('showDirectoryPicker' in window) {
        const directoryHandle = await window.showDirectoryPicker();
        const newDirectory: FileSystemDirectory = {
          name: directoryHandle.name,
          kind: 'directory',
          children: [],
        };

        const directoryContent: FileSystemItem[] = [];
        for await (const entry of directoryHandle.values()) {
          if (entry.kind === 'file') {
            const fileType = entry.name.match(/\.(mp4|mkv|avi)$/i) ? 'video' :
                             entry.name.match(/\.(mp3|wav|flac|aac)$/i) ? 'audio' :
                             'unknown';
            if (fileType !== 'unknown') {
              directoryContent.push({ name: entry.name, kind: 'file', type: fileType });
            }
          }
        }
        newDirectory.children = directoryContent;
        
        setDirectories(prev => [...prev, newDirectory]);

      } else {
        setError('Tu navegador no soporta el acceso al sistema de archivos. Por favor, utiliza un navegador moderno como Chrome o Edge.');
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        // El usuario cerró el selector de directorios
        return;
      }
      console.error('Error al seleccionar la carpeta:', err);
      setError('Ocurrió un error al seleccionar la carpeta.');
    }
  };

  const renderContent = (items: FileSystemItem[]) => {
    if (items.length === 0) {
      return <p className="text-sm text-muted-foreground italic p-4">La carpeta no contiene archivos de video o audio soportados.</p>;
    }

    return (
      <ul className="space-y-2 pt-2">
        {items.map(item => (
          <li key={item.name} className="flex items-center gap-2 text-sm ml-4">
            {item.type === 'video' && <FileVideo className="h-4 w-4 text-muted-foreground" />}
            {item.type === 'audio' && <Music className="h-4 w-4 text-muted-foreground" />}
            <span>{item.name}</span>
          </li>
        ))}
      </ul>
    );
  };


  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight font-headline">Directorios</h2>
        <Button onClick={handleSelectFolder}>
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
