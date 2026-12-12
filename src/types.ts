export type ViewMode = 
  | 'dashboard' 
  | 'text-to-video' 
  | 'image-to-video' 
  | 'storyboard' 
  | 'editor' 
  | 'voice-studio' 
  | 'auto-caption' 
  | 'music-studio' 
  | 'templates' 
  | 'projects' 
  | 'media-library' 
  | 'export-center' 
  | 'ai-avatar'
  | 'viral-hook'
  | 'green-screen'
  | 'video-to-video'
  | 'android-apk'
  | 'settings';

export type VideoStyle = 
  | 'Cinematic' 
  | 'Realistic' 
  | 'Commercial' 
  | 'Cartoon' 
  | 'Anime' 
  | '3D Animation' 
  | 'Documentary' 
  | 'Product Advertisement' 
  | 'Social Media' 
  | 'Storytelling';

export type AspectRatio = '9:16' | '16:9' | '1:1' | '4:5';

export type Resolution = '720p' | '1080p' | '4K';

export interface Scene {
  id: string;
  title: string;
  narration: string;
  visualPrompt: string;
  duration: number; // seconds
  imageUrl?: string;
  videoUrl?: string;
  voiceUrl?: string;
}

export type TrackType = 'video' | 'image' | 'text' | 'voice' | 'music' | 'sfx';

export interface TimelineClip {
  id: string;
  trackId: TrackType;
  title: string;
  startTime: number; // seconds from start of timeline
  duration: number; // seconds
  sourceUrl?: string;
  content?: string; // for text clips
  volume?: number; // 0 to 1
  speed?: number; // 0.5 to 2.0
  filter?: string;
  colorAdjust?: {
    brightness: number;
    contrast: number;
    saturation: number;
  };
  textStyle?: {
    font: string;
    size: number;
    color: string;
    backgroundColor?: string;
    position: 'top' | 'middle' | 'bottom';
    animation?: 'none' | 'fade' | 'karaoke' | 'bounce';
  };
}

export interface ProjectSettings {
  aspectRatio: AspectRatio;
  resolution: Resolution;
  fps: number;
  bgmVolume: number;
  voiceVolume: number;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  createdAt: number;
  updatedAt: number;
  thumbnail?: string;
  duration: number;
  scenes: Scene[];
  tracks: Record<TrackType, TimelineClip[]>;
  settings: ProjectSettings;
}

export interface AdTemplate {
  id: string;
  title: string;
  category: string;
  description: string;
  thumbnail: string;
  defaultPrompt: string;
  defaultStyle: VideoStyle;
  scenesCount: number;
  scenes: Scene[];
}

export type QueueStatus = 'pending' | 'processing' | 'completed' | 'failed' | 'cancelled';

export interface ExportJob {
  id: string;
  projectId: string;
  projectTitle: string;
  status: QueueStatus;
  progress: number; // 0 to 100
  resolution: Resolution;
  format: 'MP4' | 'WebM';
  aspectRatio: AspectRatio;
  downloadUrl?: string;
  createdAt: number;
  error?: string;
}

export interface MediaItem {
  id: string;
  type: 'image' | 'video' | 'audio';
  name: string;
  url: string;
  size?: number;
  duration?: number;
  createdAt: number;
}
