// Copyright-free music library - curated tracks stored in S3
// These would be pre-uploaded music files

export interface MusicTrack {
  id: string;
  title: string;
  artist: string;
  genre: string;
  duration: number;
  url: string;
  mood: string;
}

const MUSIC_LIBRARY: MusicTrack[] = [
  {
    id: 'upbeat_1',
    title: 'Energetic Vibes',
    artist: 'Qlaa Library',
    genre: 'Electronic',
    duration: 60,
    url: '/music/upbeat_1.mp3',
    mood: 'energetic',
  },
  {
    id: 'chill_1',
    title: 'Lo-Fi Chill',
    artist: 'Qlaa Library',
    genre: 'Lo-Fi',
    duration: 60,
    url: '/music/chill_1.mp3',
    mood: 'chill',
  },
  {
    id: 'cinematic_1',
    title: 'Epic Journey',
    artist: 'Qlaa Library',
    genre: 'Cinematic',
    duration: 60,
    url: '/music/cinematic_1.mp3',
    mood: 'dramatic',
  },
  {
    id: 'happy_1',
    title: 'Sunny Day',
    artist: 'Qlaa Library',
    genre: 'Pop',
    duration: 60,
    url: '/music/happy_1.mp3',
    mood: 'happy',
  },
  {
    id: 'motivational_1',
    title: 'Rise Up',
    artist: 'Qlaa Library',
    genre: 'Motivational',
    duration: 60,
    url: '/music/motivational_1.mp3',
    mood: 'motivational',
  },
  {
    id: 'dark_1',
    title: 'Midnight',
    artist: 'Qlaa Library',
    genre: 'Ambient',
    duration: 60,
    url: '/music/dark_1.mp3',
    mood: 'dark',
  },
];

export function getMusicLibrary(): MusicTrack[] {
  return MUSIC_LIBRARY;
}

export function getMusicTrack(id: string): MusicTrack | undefined {
  return MUSIC_LIBRARY.find((track) => track.id === id);
}
