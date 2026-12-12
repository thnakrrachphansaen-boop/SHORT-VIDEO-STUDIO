import React from 'react';
import { 
  Home, 
  Scissors, 
  Sparkles, 
  FolderKanban, 
  Settings,
  Video,
  ImageIcon,
  Repeat,
  Layers,
  UserCheck,
  Mic,
  FileText,
  Music,
  Download,
  Smartphone
} from 'lucide-react';
import { ViewMode } from '../types';

interface NavigationProps {
  currentView: ViewMode;
  onNavigate: (view: ViewMode) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ currentView, onNavigate }) => {
  // 5 Core Mobile Tabs (CapCut / TikTok Style)
  const mobileTabs = [
    { id: 'dashboard', label: 'หน้าแรก', icon: Home },
    { id: 'editor', label: 'ตัดต่อ', icon: Scissors },
    { id: 'text-to-video', label: 'สร้าง AI', icon: Sparkles, isCenter: true },
    { id: 'projects', label: 'โปรเจกต์', icon: FolderKanban },
    { id: 'settings', label: 'ตั้งค่า', icon: Settings },
  ];

  const sidebarLinks = [
    { id: 'dashboard', label: 'หน้าแรก', icon: Home },
    { id: 'editor', label: 'ตัดต่อวิดีโอ', icon: Scissors },
    { id: 'text-to-video', label: 'AI สร้างวิดีโอ', icon: Video },
    { id: 'image-to-video', label: 'AI ภาพเป็นวิดีโอ', icon: ImageIcon },
    { id: 'video-to-video', label: 'AI โคลนวิดีโอต้นแบบ', icon: Repeat },
    { id: 'storyboard', label: 'สตอรี่บอร์ดหลายฉาก', icon: Layers },
    { id: 'voice-studio', label: 'เสียงพากย์ AI', icon: Mic },
    { id: 'auto-caption', label: 'ซับไตเติลคาราโอเกะ', icon: FileText },
    { id: 'music-studio', label: 'คลังเพลง BGM', icon: Music },
    { id: 'templates', label: 'เทมเพลตโฆษณา', icon: Sparkles },
    { id: 'projects', label: 'โปรเจกต์ของฉัน', icon: FolderKanban },
    { id: 'export-center', label: 'ส่งออกวิดีโอ', icon: Download },
    { id: 'android-apk', label: 'ไฟล์ Android APK', icon: Smartphone },
    { id: 'settings', label: 'ตั้งค่า & API', icon: Settings },
  ];

  return (
    <>
      {/* Desktop Sidebar (Only shows on wide desktop screens) */}
      <aside className="hidden md:flex flex-col w-56 bg-black border-r border-white/10 p-3 overflow-y-auto shrink-0 select-none">
        <div className="mb-3 px-3 py-1.5">
          <span className="text-[10px] font-bold tracking-wider text-slate-500 uppercase">เมนูสตูดิโอ</span>
        </div>
        <nav className="space-y-1">
          {sidebarLinks.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id as ViewMode)}
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl font-medium text-xs transition-all ${
                  isActive
                    ? 'bg-violet-600/30 text-violet-300 border border-violet-500/40 font-bold'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-violet-400' : 'text-slate-400'}`} />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Real Mobile Bottom Navigation Bar (Fixed for Mobile Screens) */}
      <nav className="fixed bottom-0 left-0 right-0 h-16 bg-black/95 backdrop-blur-2xl border-t border-white/10 z-50 px-2 flex items-center justify-around select-none">
        {mobileTabs.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;

          if (item.isCenter) {
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id as ViewMode)}
                className="flex flex-col items-center justify-center -mt-5 active:scale-90 transition-transform group"
              >
                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-violet-600 via-indigo-600 to-cyan-400 flex items-center justify-center text-white shadow-lg shadow-violet-500/30 border-2 border-black">
                  <Icon className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-bold text-violet-400 mt-1">{item.label}</span>
              </button>
            );
          }

          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id as ViewMode)}
              className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all active:scale-90 ${
                isActive ? 'text-violet-400 font-bold' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Icon className={`w-5 h-5 mb-1 ${isActive ? 'text-violet-400 stroke-[2.5]' : 'text-slate-400'}`} />
              <span className="text-[10px] tracking-tight">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
};
