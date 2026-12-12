import React from 'react';
import { Download, Film, ChevronLeft, Sparkles } from 'lucide-react';
import { Project, ViewMode } from '../types';

interface NavbarProps {
  activeProject: Project;
  currentView: ViewMode;
  onNavigate: (view: ViewMode) => void;
  onOpenExport: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeProject,
  currentView,
  onNavigate,
  onOpenExport
}) => {
  const getViewTitle = () => {
    switch (currentView) {
      case 'dashboard':
        return 'SHORT VIDEO STUDIO 360';
      case 'editor':
        return 'สตูดิโอตัดต่อวิดีโอ';
      case 'text-to-video':
        return 'AI สร้างวิดีโอจากข้อความ';
      case 'image-to-video':
        return 'AI แปลงภาพเป็นวิดีโอ';
      case 'video-to-video':
        return 'AI โคลนวิดีโอต้นแบบ';
      case 'storyboard':
        return 'AI สตอรี่บอร์ดหลายฉาก';
      case 'ai-avatar':
        return 'AI อวตารพิธีกร';
      case 'viral-hook':
        return 'AI สคริปต์ไวรัล';
      case 'green-screen':
        return 'AI กรีนสกรีนลบฉากหลัง';
      case 'voice-studio':
        return 'AI สตูดิโอเสียงพากย์';
      case 'auto-caption':
        return 'ซับไตเติลคาราโอเกะ';
      case 'music-studio':
        return 'คลังเพลงประกอบ BGM';
      case 'templates':
        return 'เทมเพลตโฆษณา';
      case 'projects':
        return 'โปรเจกต์ของฉัน';
      case 'export-center':
        return 'ส่งออกวิดีโอ';
      case 'android-apk':
        return 'ติดตั้ง Android APK';
      case 'settings':
        return 'ตั้งค่าระบบ & API';
      default:
        return 'SHORT VIDEO STUDIO 360';
    }
  };

  const isHome = currentView === 'dashboard';

  return (
    <header className="h-14 bg-black/95 backdrop-blur-xl border-b border-white/10 px-3.5 flex items-center justify-between sticky top-0 z-50 select-none">
      <div className="flex items-center gap-2 min-w-0">
        {!isHome ? (
          <button
            onClick={() => onNavigate('dashboard')}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 active:scale-95 flex items-center justify-center text-white transition-all shrink-0"
            title="กลับหน้าหลัก"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        ) : (
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-violet-600 via-indigo-600 to-cyan-400 flex items-center justify-center shadow-md shadow-violet-500/20 shrink-0">
            <Film className="w-4 h-4 text-white" />
          </div>
        )}

        <div className="min-w-0">
          <h1 className="font-bold text-white text-xs sm:text-sm tracking-wide truncate">
            {getViewTitle()}
          </h1>
          {activeProject && !isHome && (
            <p className="text-[10px] text-slate-400 truncate max-w-[150px] sm:max-w-[220px]">
              {activeProject.title}
            </p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        {/* Export Button */}
        <button
          onClick={onOpenExport}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-violet-600 via-indigo-600 to-cyan-500 hover:opacity-95 text-white font-bold text-xs shadow-md shadow-violet-500/25 active:scale-95 transition-all"
        >
          <Download className="w-3.5 h-3.5" />
          <span>ส่งออก</span>
        </button>
      </div>
    </header>
  );
};
