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
};

export const videos: MediaFile[] = [
  { id: 'v1', name: 'Alps Adventure', type: 'video', format: 'MP4', duration: '15:32', createdAt: '2023-10-26', size: '1.2 GB', path: '/Movies/Trips', thumbnailUrl: 'https://picsum.photos/600/400?random=1', aiHint: 'alps mountain' },
  { id: 'v2', name: 'Ocean Wonders', type: 'video', format: 'MKV', duration: '45:10', createdAt: '2023-10-25', size: '3.5 GB', path: '/Movies/Documentaries', thumbnailUrl: 'https://picsum.photos/600/400?random=2', aiHint: 'ocean documentary' },
  { id: 'v3', name: 'City Nights', type: 'video', format: 'AVI', duration: '5:45', createdAt: '2023-10-24', size: '500 MB', path: '/Videos/Clips', thumbnailUrl: 'https://picsum.photos/600/400?random=3', aiHint: 'city night' },
  { id: 'v4', name: 'Cooking Masterclass', type: 'video', format: 'MP4', duration: '25:00', createdAt: '2023-10-22', size: '850 MB', path: '/Videos/Tutorials', thumbnailUrl: 'https://picsum.photos/600/400?random=4', aiHint: 'cooking class' },
  { id: 'v5', name: 'Summer Festival', type: 'video', format: 'MP4', duration: '1:12:03', createdAt: '2023-09-15', size: '4.1 GB', path: '/Movies/Events', thumbnailUrl: 'https://picsum.photos/600/400?random=5', aiHint: 'summer festival' },
  { id: 'v6', name: 'Desert Drive', type: 'video', format: 'MKV', duration: '8:20', createdAt: '2023-09-10', size: '720 MB', path: '/Videos/Clips', thumbnailUrl: 'https://picsum.photos/600/400?random=6', aiHint: 'desert road' },
];

export const audio: MediaFile[] = [
  { id: 'a1', name: 'Sunrise Melody', type: 'audio', format: 'MP3', duration: '3:45', createdAt: '2023-10-20', size: '8.6 MB', path: '/Music/Chill', thumbnailUrl: 'https://picsum.photos/600/400?random=7', aiHint: 'sunrise landscape' },
  { id: 'a2', name: 'Midnight Groove', type: 'audio', format: 'AAC', duration: '4:15', createdAt: '2023-10-19', size: '9.8 MB', path: '/Music/Electronic', thumbnailUrl: 'https://picsum.photos/600/400?random=8', aiHint: 'neon lights' },
  { id: 'a3', name: 'Acoustic Dreams', type: 'audio', format: 'FLAC', duration: '2:55', createdAt: '2023-10-18', size: '25 MB', path: '/Music/Acoustic', thumbnailUrl: 'https://picsum.photos/600/400?random=9', aiHint: 'acoustic guitar' },
  { id: 'a4', name: 'Podcast Ep. 121', type: 'audio', format: 'MP3', duration: '58:30', createdAt: '2023-10-15', size: '134 MB', path: '/Podcasts', thumbnailUrl: 'https://picsum.photos/600/400?random=10', aiHint: 'microphone podcast' },
  { id: 'a5', name: 'Classical Suite', type: 'audio', format: 'FLAC', duration: '12:00', createdAt: '2023-10-12', size: '150 MB', path: '/Music/Classical', thumbnailUrl: 'https://picsum.photos/600/400?random=11', aiHint: 'violin sheet' },
  { id: 'a6', name: 'Rock Anthem', type: 'audio', format: 'MP3', duration: '5:02', createdAt: '2023-10-11', size: '11.5 MB', path: '/Music/Rock', thumbnailUrl: 'https://picsum.photos/600/400?random=12', aiHint: 'rock concert' },
];

export const allMedia = [...videos, ...audio];

export type Directory = {
  name: string;
  path: string;
  type: 'folder';
  children: (MediaFile | Directory)[];
};

// This data is no longer used directly by the directories page,
// but is kept for other parts of the app that might still use it.
export const directories: Directory[] = [
  {
    name: 'Music',
    path: '/Music',
    type: 'folder',
    children: [
      { name: 'Chill', path: '/Music/Chill', type: 'folder', children: [audio[0]] },
      { name: 'Electronic', path: '/Music/Electronic', type: 'folder', children: [audio[1]] },
      { name: 'Acoustic', path: '/Music/Acoustic', type: 'folder', children: [audio[2]] },
      { name: 'Classical', path: '/Music/Classical', type: 'folder', children: [audio[4]] },
      { name: 'Rock', path: '/Music/Rock', type: 'folder', children: [audio[5]] },
    ],
  },
  {
    name: 'Movies',
    path: '/Movies',
    type: 'folder',
    children: [
      { name: 'Trips', path: '/Movies/Trips', type: 'folder', children: [videos[0]] },
      { name: 'Documentaries', path: '/Movies/Documentaries', type: 'folder', children: [videos[1]] },
      { name: 'Events', path: '/Movies/Events', type: 'folder', children: [videos[4]] },
    ],
  },
  {
    name: 'Videos',
    path: '/Videos',
    type: 'folder',
    children: [
      { name: 'Clips', path: '/Videos/Clips', type: 'folder', children: [videos[2], videos[5]] },
      { name: 'Tutorials', path: '/Videos/Tutorials', type: 'folder', children: [videos[3]] },
    ],
  },
    {
    name: 'Podcasts',
    path: '/Podcasts',
    type: 'folder',
    children: [audio[3]],
  },
];
