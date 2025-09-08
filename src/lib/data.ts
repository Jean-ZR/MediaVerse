export type MediaFile = {
  id: string;
  name: string;
  type: 'video' | 'audio';
  format: string;
  duration: string;
  createdAt: string;
  size: string;
  thumbnailUrl: string;
  path: string;
  aiHint: string;
  url: string; // Add URL for local file playback
};

export const videos: MediaFile[] = [];

export const audio: MediaFile[] = [];

export const allMedia: MediaFile[] = [];

export type Directory = {
  name: string;
  path: string;
  type: 'folder';
  children: (MediaFile | Directory)[];
};

export const directories: Directory[] = [];
