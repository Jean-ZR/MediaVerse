"use client";

import { useState, useRef, useContext, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { FolderPlus, Folder, FileVideo, Music } from 'lucide-react';
import { MediaContext } from '@/context/media-context';
import type { MediaFile } from '@/lib/data';

interface FileSystemFile {
  name: string;
  kind: 'file';
  type: 'video' | 'audio' | 'unknown';
}

interface FileSystemDirectory {
  name: string;
  kind: 'directory';
  children: (FileSystemFile)[];
}

const DIRECTORIES_STORAGE_KEY = 'mediaverse-directories';

export default function DirectoriesPage() {
  const [directories, setDirectories] = useState<FileSystemDirectory[]>([]);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { addMediaFiles, mediaFiles } = useContext(MediaContext);

  useEffect(() => {
    try {
      const storedDirectories = localStorage.getItem(DIRECTORIES_STORAGE_KEY);
      if (storedDirectories) {
        // We load the directory structure, but media context will be empty
        // as we can't persist file handles or playable URLs.
        setDirectories(JSON.parse(storedDirectories));
      }
    } catch (e) {
      console.error('Failed to load directories from localStorage', e);
    }
  }, []);

  const handleFilesSelected = (files: FileList | null) => {
    if (!files || files.length === 0) {
      return;
    }

    const firstFile = files[0];
    const relativePath = (firstFile as any).webkitRelativePath || firstFile.name;
    const directoryName = relativePath.split('/')[0] || 'Selected Files';


    const newMediaFiles: MediaFile[] = [];
    const directoryContent: FileSystemFile[] = [];

    for (const file of Array.from(files)) {
      const fileType = file.type.startsWith('video/') ? 'video' :
                       file.type.startsWith('audio/') ? 'audio' :
                       'unknown';
      if (fileType !== 'unknown') {
        const fileId = `${file.name}-${file.lastModified}`;
        directoryContent.push({ name: file.name, kind: 'file', type: fileType });
        
        if (!mediaFiles.some(mf => mf.id === fileId)) {
            const mediaFile: MediaFile = {
              id: fileId,
              name: file.name.split('.').slice(0, -1).join('.'),
              type: fileType,
              format: file.type.split('/')[1]?.toUpperCase() || 'N/A',
              duration: 'N/A', 
              createdAt: new Date(file.lastModified).toISOString().split('T')[0],
              size: `${(file.size / (1024 * 1024)).toFixed(2)} MB`,
              thumbnailUrl: 'https://picsum.photos/600/400', 
              path: relativePath.substring(0, relativePath.lastIndexOf('/')) || '/',
              aiHint: fileType,
              url: URL.createObjectURL(file), 
            };
            newMediaFiles.push(mediaFile);
        }
      }
    }

     if (directoryContent.length === 0) {
      setError('La selección no contiene archivos de video o audio soportados.');
      return;
    }
    
    if (newMediaFiles.length > 0) {
        addMediaFiles(newMediaFiles);
    }

    const newDirectory: FileSystemDirectory = {
      name: directoryName,
      kind: 'directory',
      children: directoryContent,
    };
    
    setDirectories(prev => {
      const updatedDirs = [...prev];
      const existingDirIndex = prev.findIndex(d => d.name === newDirectory.name);
      if (existingDirIndex > -1) {
        
        const existingDir = updatedDirs[existingDirIndex];
        const updatedChildren = [...existingDir.children];
        
        newDirectory.children.forEach(newChild => {
          if(!existingDir.children.find(c => c.name === newChild.name)) {
            updatedChildren.push(newChild);
          }
        });

        updatedDirs[existingDirIndex] = { ...existingDir, children: updatedChildren.sort((a,b) => a.name.localeCompare(b.name)) };
        
        try {
          localStorage.setItem(DIRECTORIES_STORAGE_KEY, JSON.stringify(updatedDirs));
        } catch (e) {
          console.error("Failed to save directories to localStorage", e);
        }
        return updatedDirs;
      }
      
      const finalDirs = [...prev, newDirectory];
       try {
        localStorage.setItem(DIRECTORIES_STORAGE_KEY, JSON.stringify(finalDirs));
      } catch (e) {
        console.error("Failed to save directories to localStorage", e);
      }
      return finalDirs;
    });
    setError(null);
  };

  const handleSelectFolderClick = () => {
    fileInputRef.current?.click();
  };


  const renderContent = (items: FileSystemFile[]) => {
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
