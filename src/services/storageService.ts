import { Project, ExportJob, MediaItem } from '../types';

const PROJECTS_KEY = 'svs_360_projects';
const ACTIVE_PROJECT_KEY = 'svs_360_active_project';
const EXPORT_JOBS_KEY = 'svs_360_export_jobs';
const MEDIA_LIBRARY_KEY = 'svs_360_media_library';

const defaultProjects: Project[] = [
  {
    id: 'proj_default_1',
    title: '🚀 AI Product Launch - SmartWatch X',
    description: 'High-end commercial advertisement for SmartWatch X featuring cinematic lighting and 3D product rotations.',
    createdAt: Date.now() - 86400000 * 2,
    updatedAt: Date.now() - 3600000,
    thumbnail: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80',
    duration: 15,
    scenes: [
      {
        id: 'sc_1',
        title: 'Introduction Cinematic Shot',
        narration: 'Discover the future on your wrist with SmartWatch X. Sleek, powerful, and truly limitless.',
        visualPrompt: 'Cinematic commercial shot of luxury smartwatch on dark reflective surface, neon blue lighting, 4k',
        duration: 5,
        imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80'
      },
      {
        id: 'sc_2',
        title: 'Health & Fitness Features',
        narration: 'Advanced health sensors track your heart rate, oxygen, and sleep with medical precision.',
        visualPrompt: 'Athlete running at sunrise wearing smart fitness watch, dynamic angle, dramatic sunlight, high speed',
        duration: 5,
        imageUrl: 'https://images.unsplash.com/photo-1510017803434-a899398421b3?w=600&auto=format&fit=crop&q=80'
      },
      {
        id: 'sc_3',
        title: 'Call to Action',
        narration: 'Upgrade your lifestyle today. Available now worldwide.',
        visualPrompt: 'Minimalist product shot of smartwatch floating in air with glowing particle effects, tech aesthetic',
        duration: 5,
        imageUrl: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=600&auto=format&fit=crop&q=80'
      }
    ],
    tracks: {
      video: [
        { id: 'v1', trackId: 'video', title: 'Cinematic Intro', startTime: 0, duration: 5, sourceUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80' },
        { id: 'v2', trackId: 'video', title: 'Fitness Action', startTime: 5, duration: 5, sourceUrl: 'https://images.unsplash.com/photo-1510017803434-a899398421b3?w=600&auto=format&fit=crop&q=80' },
        { id: 'v3', trackId: 'video', title: 'Product Outro', startTime: 10, duration: 5, sourceUrl: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=600&auto=format&fit=crop&q=80' }
      ],
      image: [],
      text: [
        { id: 't1', trackId: 'text', title: 'SmartWatch X Launch', startTime: 0, duration: 5, content: 'SMARTWATCH X 360', textStyle: { font: 'Inter', size: 28, color: '#ffffff', backgroundColor: 'rgba(0,0,0,0.6)', position: 'bottom', animation: 'fade' } },
        { id: 't2', trackId: 'text', title: 'Health Tracking', startTime: 5, duration: 5, content: 'Advanced Biometric Sensors', textStyle: { font: 'Inter', size: 24, color: '#38bdf8', backgroundColor: 'rgba(0,0,0,0.6)', position: 'bottom', animation: 'karaoke' } }
      ],
      voice: [
        { id: 'vo1', trackId: 'voice', title: 'AI Voiceover Full', startTime: 0, duration: 15, sourceUrl: 'voice_track_1' }
      ],
      music: [
        { id: 'm1', trackId: 'music', title: 'Cyberpunk Electronic Beats', startTime: 0, duration: 15, volume: 0.8 }
      ],
      sfx: [
        { id: 'sfx1', trackId: 'sfx', title: 'Whoosh Transition', startTime: 4.8, duration: 0.4 }
      ]
    },
    settings: {
      aspectRatio: '9:16',
      resolution: '1080p',
      fps: 30,
      bgmVolume: 0.7,
      voiceVolume: 1.0
    }
  },
  {
    id: 'proj_default_2',
    title: '☕ Cafe & Bakery Social Promo',
    description: 'Cozy and appetizing short video for Instagram Reels and TikTok showcasing artisanal coffee and fresh croissants.',
    createdAt: Date.now() - 86400000 * 5,
    updatedAt: Date.now() - 86400000,
    thumbnail: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=600&auto=format&fit=crop&q=80',
    duration: 10,
    scenes: [
      {
        id: 'sc_c1',
        title: 'Morning Coffee Brew',
        narration: 'Start your morning right with freshly brewed artisanal coffee at Cafe Nova.',
        visualPrompt: 'Close up of espresso machine pouring rich dark coffee into ceramic cup, warm morning sunlight, cinematic',
        duration: 5,
        imageUrl: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=600&auto=format&fit=crop&q=80'
      },
      {
        id: 'sc_c2',
        title: 'Freshly Baked Pastries',
        narration: 'Pair it with our buttery golden croissants baked fresh every morning.',
        visualPrompt: 'Warm flaky croissants on wooden tray, cozy cafe background, shallow depth of field, 4k',
        duration: 5,
        imageUrl: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&auto=format&fit=crop&q=80'
      }
    ],
    tracks: {
      video: [
        { id: 'vc1', trackId: 'video', title: 'Coffee Pour', startTime: 0, duration: 5, sourceUrl: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=600&auto=format&fit=crop&q=80' },
        { id: 'vc2', trackId: 'video', title: 'Croissants', startTime: 5, duration: 5, sourceUrl: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&auto=format&fit=crop&q=80' }
      ],
      image: [],
      text: [
        { id: 'tc1', trackId: 'text', title: 'Cafe Promo Text', startTime: 0, duration: 10, content: '☕ CAFE NOVA - Wake Up Happy', textStyle: { font: 'Inter', size: 26, color: '#fbbf24', backgroundColor: 'rgba(0,0,0,0.7)', position: 'bottom', animation: 'bounce' } }
      ],
      voice: [],
      music: [
        { id: 'mc1', trackId: 'music', title: 'Lofi Chillhop Acoustic', startTime: 0, duration: 10, volume: 0.8 }
      ],
      sfx: []
    },
    settings: {
      aspectRatio: '9:16',
      resolution: '1080p',
      fps: 30,
      bgmVolume: 0.8,
      voiceVolume: 1.0
    }
  }
];

export const storageService = {
  getProjects: (): Project[] => {
    try {
      const data = localStorage.getItem(PROJECTS_KEY);
      if (!data) {
        localStorage.setItem(PROJECTS_KEY, JSON.stringify(defaultProjects));
        return defaultProjects;
      }
      return JSON.parse(data);
    } catch {
      return defaultProjects;
    }
  },

  saveProjects: (projects: Project[]) => {
    try {
      localStorage.setItem(PROJECTS_KEY, JSON.stringify(projects));
    } catch (e) {
      console.error('Failed to save projects', e);
    }
  },

  getProject: (id: string): Project | undefined => {
    const projects = storageService.getProjects();
    return projects.find(p => p.id === id) || projects[0];
  },

  saveProject: (project: Project) => {
    const projects = storageService.getProjects();
    const index = projects.findIndex(p => p.id === project.id);
    project.updatedAt = Date.now();
    if (index >= 0) {
      projects[index] = project;
    } else {
      projects.unshift(project);
    }
    storageService.saveProjects(projects);
  },

  deleteProject: (id: string) => {
    const projects = storageService.getProjects();
    const filtered = projects.filter(p => p.id !== id);
    storageService.saveProjects(filtered);
  },

  getActiveProject: (): Project => {
    try {
      const activeId = localStorage.getItem(ACTIVE_PROJECT_KEY);
      const projects = storageService.getProjects();
      if (activeId) {
        const found = projects.find(p => p.id === activeId);
        if (found) return found;
      }
      return projects[0];
    } catch {
      return defaultProjects[0];
    }
  },

  setActiveProject: (id: string) => {
    try {
      localStorage.setItem(ACTIVE_PROJECT_KEY, id);
    } catch (e) {
      console.error('Failed to set active project', e);
    }
  },

  getExportJobs: (): ExportJob[] => {
    try {
      const data = localStorage.getItem(EXPORT_JOBS_KEY);
      if (!data) return [];
      return JSON.parse(data);
    } catch {
      return [];
    }
  },

  saveExportJobs: (jobs: ExportJob[]) => {
    try {
      localStorage.setItem(EXPORT_JOBS_KEY, JSON.stringify(jobs));
    } catch (e) {
      console.error('Failed to save export jobs', e);
    }
  },

  addExportJob: (job: ExportJob) => {
    const jobs = storageService.getExportJobs();
    jobs.unshift(job);
    storageService.saveExportJobs(jobs);
  },

  updateExportJob: (id: string, updates: Partial<ExportJob>) => {
    const jobs = storageService.getExportJobs();
    const index = jobs.findIndex(j => j.id === id);
    if (index >= 0) {
      jobs[index] = { ...jobs[index], ...updates };
      storageService.saveExportJobs(jobs);
    }
  },

  getMediaLibrary: (): MediaItem[] => {
    try {
      const data = localStorage.getItem(MEDIA_LIBRARY_KEY);
      if (!data) {
        const initialMedia: MediaItem[] = [
          { id: 'm_1', type: 'image', name: 'SmartWatch Hero', url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80', createdAt: Date.now() },
          { id: 'm_2', type: 'image', name: 'Fitness Runner', url: 'https://images.unsplash.com/photo-1510017803434-a899398421b3?w=600&auto=format&fit=crop&q=80', createdAt: Date.now() },
          { id: 'm_3', type: 'image', name: 'Coffee Brew', url: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=600&auto=format&fit=crop&q=80', createdAt: Date.now() }
        ];
        localStorage.setItem(MEDIA_LIBRARY_KEY, JSON.stringify(initialMedia));
        return initialMedia;
      }
      return JSON.parse(data);
    } catch {
      return [];
    }
  },

  addMediaItem: (item: MediaItem) => {
    const media = storageService.getMediaLibrary();
    media.unshift(item);
    localStorage.setItem(MEDIA_LIBRARY_KEY, JSON.stringify(media));
  }
};
