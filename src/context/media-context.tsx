"use client";

import { createContext, useState, ReactNode } from 'react';
import type { MediaFile } from '@/lib/data';

interface MediaContextType {
  mediaFiles: MediaFile[];
  addMediaFiles: (files: MediaFile[]) => void;
}

export const MediaContext = createContext<MediaContextType>({
  mediaFiles: [],
  addMediaFiles: () => {},
});

export const MediaProvider = ({ children }: { children: ReactNode }) => {
  const [mediaFiles, setMediaFiles] = useState<MediaFile[]>([]);

  const addMediaFiles = (files: MediaFile[]) => {
    setMediaFiles(prevFiles => {
      const newFiles = files.filter(file => !prevFiles.some(pf => pf.id === file.id));
      return [...prevFiles, ...newFiles];
    });
  };

  return (
    <MediaContext.Provider value={{ mediaFiles, addMediaFiles }}>
      {children}
    </MediaContext.Provider>
  );
};
