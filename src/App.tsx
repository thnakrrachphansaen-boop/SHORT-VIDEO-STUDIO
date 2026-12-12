import React, { useState, useEffect } from 'react';
import { ViewMode, Project, AdTemplate } from './types';
import { storageService } from './services/storageService';
import { Navbar } from './components/Navbar';
import { Navigation } from './components/Navigation';
import { DashboardView } from './components/DashboardView';
import { TextToVideoView } from './components/TextToVideoView';
import { ImageToVideoView } from './components/ImageToVideoView';
import { StoryboardView } from './components/StoryboardView';
import { VideoEditorView } from './components/VideoEditorView';
import { VoiceStudioView } from './components/VoiceStudioView';
import { AutoCaptionView } from './components/AutoCaptionView';
import { MusicStudioView } from './components/MusicStudioView';
import { TemplateStudioView } from './components/TemplateStudioView';
import { ProjectsMediaView } from './components/ProjectsMediaView';
import { ExportCenterView } from './components/ExportCenterView';
import { SettingsView } from './components/SettingsView';
import { AndroidApkView } from './components/AndroidApkView';
import { AiAvatarView } from './components/AiAvatarView';
import { ViralHookView } from './components/ViralHookView';
import { GreenScreenView } from './components/GreenScreenView';
import { VideoToVideoView } from './components/VideoToVideoView';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewMode>('dashboard');
  const [projects, setProjects] = useState<Project[]>([]);
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [isMobileFrame, setIsMobileFrame] = useState(true);

  useEffect(() => {
    const loadedProjects = storageService.getProjects();
    setProjects(loadedProjects);
    const active = storageService.getActiveProject();
    setActiveProject(active || loadedProjects[0]);
  }, []);

  const handleUpdateProject = (updatedProj: Project) => {
    setActiveProject(updatedProj);
    storageService.saveProject(updatedProj);
    setProjects(storageService.getProjects());
  };

  const handleCreateNewProject = () => {
    const newProj: Project = {
      id: `proj_${Date.now()}`,
      title: '✨ โปรเจกต์วิดีโอ AI ใหม่',
      description: 'วิดีโอสั้นสร้างสรรค์ด้วย SHORT VIDEO STUDIO 360 AI Suite.',
      createdAt: Date.now(),
      updatedAt: Date.now(),
      thumbnail: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80',
      duration: 10,
      scenes: [
        {
          id: `sc_${Date.now()}_1`,
          title: 'ฉากเปิดตัว',
          narration: 'ยินดีต้อนรับสู่การสร้างวิดีโอสั้นด้วย AI ระดับมืออาชีพ',
          visualPrompt: 'Cinematic wide shot, stunning 4k lighting',
          duration: 5,
          imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80'
        },
        {
          id: `sc_${Date.now()}_2`,
          title: 'ฉากปิดท้าย',
          narration: 'แปลงจินตนาการของคุณให้เป็นวิดีโอจริงได้อย่างง่ายดาย',
          visualPrompt: 'Minimalist product showcase, premium studio lighting',
          duration: 5,
          imageUrl: 'https://images.unsplash.com/photo-1510017803434-a899398421b3?w=600&auto=format&fit=crop&q=80'
        }
      ],
      tracks: {
        video: [
          { id: 'v_init_1', trackId: 'video', title: 'เปิดตัว', startTime: 0, duration: 5, sourceUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80' },
          { id: 'v_init_2', trackId: 'video', title: 'ปิดท้าย', startTime: 5, duration: 5, sourceUrl: 'https://images.unsplash.com/photo-1510017803434-a899398421b3?w=600&auto=format&fit=crop&q=80' }
        ],
        image: [],
        text: [
          { id: 't_init_1', trackId: 'text', title: 'ชื่อเรื่อง', startTime: 0, duration: 10, content: 'SHORT VIDEO STUDIO 360', textStyle: { font: 'Inter', size: 28, color: '#ffffff', backgroundColor: 'rgba(0,0,0,0.6)', position: 'bottom', animation: 'karaoke' } }
        ],
        voice: [],
        music: [
          { id: 'm_init_1', trackId: 'music', title: 'Cyberpunk Electronic Beats', startTime: 0, duration: 10, volume: 0.8 }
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
    };

    storageService.saveProject(newProj);
    storageService.setActiveProject(newProj.id);
    setActiveProject(newProj);
    setProjects(storageService.getProjects());
    setCurrentView('editor');
  };

  const handleSelectTemplate = (template: AdTemplate) => {
    const newProj: Project = {
      id: `proj_tpl_${Date.now()}`,
      title: template.title,
      description: template.description,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      thumbnail: template.thumbnail,
      duration: template.scenes.reduce((acc, s) => acc + s.duration, 0),
      scenes: template.scenes,
      tracks: {
        video: template.scenes.map((s, idx) => ({
          id: `v_tpl_${idx}`,
          trackId: 'video',
          title: s.title,
          startTime: idx * 5,
          duration: s.duration,
          sourceUrl: s.imageUrl
        })),
        image: [],
        text: [
          {
            id: `t_tpl_1`,
            trackId: 'text',
            title: template.title,
            startTime: 0,
            duration: template.scenes.reduce((acc, s) => acc + s.duration, 0),
            content: template.title,
            textStyle: { font: 'Inter', size: 26, color: '#fbbf24', backgroundColor: 'rgba(0,0,0,0.7)', position: 'bottom', animation: 'bounce' }
          }
        ],
        voice: [],
        music: [
          { id: 'm_tpl_1', trackId: 'music', title: 'Upbeat Commercial BGM', startTime: 0, duration: 15, volume: 0.8 }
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
    };

    storageService.saveProject(newProj);
    storageService.setActiveProject(newProj.id);
    setActiveProject(newProj);
    setProjects(storageService.getProjects());
  };

  if (!activeProject) return <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white">กำลังโหลดสตูดิโอ...</div>;

  const renderCurrentView = () => {
    switch (currentView) {
      case 'dashboard':
        return <DashboardView projects={projects} activeProject={activeProject} onNavigate={setCurrentView} onSelectProject={(p) => { storageService.setActiveProject(p.id); setActiveProject(p); }} onCreateNewProject={handleCreateNewProject} />;
      case 'text-to-video':
        return <TextToVideoView activeProject={activeProject} onUpdateProject={handleUpdateProject} onNavigate={setCurrentView} />;
      case 'image-to-video':
        return <ImageToVideoView activeProject={activeProject} onUpdateProject={handleUpdateProject} onNavigate={setCurrentView} />;
      case 'video-to-video':
        return <VideoToVideoView activeProject={activeProject} onUpdateProject={handleUpdateProject} onNavigate={setCurrentView} />;
      case 'storyboard':
        return <StoryboardView activeProject={activeProject} onUpdateProject={handleUpdateProject} onNavigate={setCurrentView} />;
      case 'ai-avatar':
        return <AiAvatarView activeProject={activeProject} onUpdateProject={handleUpdateProject} onNavigate={setCurrentView} />;
      case 'viral-hook':
        return <ViralHookView activeProject={activeProject} onUpdateProject={handleUpdateProject} onNavigate={setCurrentView} />;
      case 'green-screen':
        return <GreenScreenView activeProject={activeProject} onUpdateProject={handleUpdateProject} onNavigate={setCurrentView} />;
      case 'editor':
        return <VideoEditorView activeProject={activeProject} onUpdateProject={handleUpdateProject} onOpenExport={() => setCurrentView('export-center')} />;
      case 'voice-studio':
        return <VoiceStudioView activeProject={activeProject} onUpdateProject={handleUpdateProject} />;
      case 'auto-caption':
        return <AutoCaptionView activeProject={activeProject} onUpdateProject={handleUpdateProject} />;
      case 'music-studio':
        return <MusicStudioView activeProject={activeProject} onUpdateProject={handleUpdateProject} />;
      case 'templates':
        return <TemplateStudioView onSelectTemplate={handleSelectTemplate} onNavigate={setCurrentView} />;
      case 'projects':
        return <ProjectsMediaView projects={projects} activeProject={activeProject} onSelectProject={(p) => { storageService.setActiveProject(p.id); setActiveProject(p); }} onCreateProject={handleCreateNewProject} onNavigate={setCurrentView} />;
      case 'export-center':
        return <ExportCenterView activeProject={activeProject} />;
      case 'android-apk':
        return <AndroidApkView />;
      case 'settings':
        return <SettingsView />;
      default:
        return <DashboardView projects={projects} activeProject={activeProject} onNavigate={setCurrentView} onSelectProject={(p) => { storageService.setActiveProject(p.id); setActiveProject(p); }} onCreateNewProject={handleCreateNewProject} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex justify-center font-sans selection:bg-violet-600 selection:text-white">
      {/* Mobile App Container (100% width on mobile, clean max-w-md on desktop) */}
      <div className="w-full max-w-md min-h-screen bg-black flex flex-col shadow-2xl relative border-x border-white/5">
        {/* Top Mobile Header */}
        <Navbar
          activeProject={activeProject}
          currentView={currentView}
          onNavigate={setCurrentView}
          onOpenExport={() => setCurrentView('export-center')}
        />

        {/* Main Mobile Screen Viewport */}
        <main className="flex-1 overflow-y-auto px-3.5 py-3 pb-20">
          {renderCurrentView()}
        </main>

        {/* Fixed Native Mobile Navigation Bar */}
        <Navigation currentView={currentView} onNavigate={setCurrentView} />
      </div>
    </div>
  );
}
