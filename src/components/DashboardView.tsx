import React, { useState } from 'react';
import { 
  Plus, 
  Video, 
  ImageIcon, 
  Repeat, 
  Mic, 
  FileText, 
  Sparkles, 
  Play, 
  Clock, 
  ArrowRight,
  Scissors,
  Wand2,
  Film
} from 'lucide-react';
import { Project, ViewMode } from '../types';

interface DashboardViewProps {
  projects: Project[];
  activeProject: Project;
  onNavigate: (view: ViewMode) => void;
  onSelectProject: (proj: Project) => void;
  onCreateNewProject: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  projects,
  activeProject,
  onNavigate,
  onSelectProject,
  onCreateNewProject
}) => {
  const [quickPrompt, setQuickPrompt] = useState('');

  // 6 Essential AI Studio Actions (CapCut / TikTok Creator style)
  const quickActions = [
    { id: 'text-to-video', title: 'ข้อความเป็นวิดีโอ', icon: Video, color: 'from-violet-500 to-indigo-600', badge: 'AI Video' },
    { id: 'image-to-video', title: 'ภาพเป็นวิดีโอ', icon: ImageIcon, color: 'from-blue-500 to-cyan-500', badge: 'เคลื่อนไหว' },
    { id: 'video-to-video', title: 'โคลนวิดีโอต้นแบบ', icon: Repeat, color: 'from-indigo-500 to-purple-600', badge: 'เลียนแบบ' },
    { id: 'voice-studio', title: 'เสียงพากย์ AI', icon: Mic, color: 'from-rose-500 to-pink-600', badge: 'พากย์ไทย' },
    { id: 'auto-caption', title: 'ซับคาราโอเกะ', icon: FileText, color: 'from-fuchsia-500 to-purple-600', badge: 'Auto Sub' },
    { id: 'templates', title: 'เทมเพลตขายดี', icon: Sparkles, color: 'from-amber-500 to-orange-500', badge: 'สำเร็จรูป' },
  ];

  const handleQuickCreate = () => {
    if (!quickPrompt.trim()) {
      onCreateNewProject();
      return;
    }
    onCreateNewProject();
  };

  return (
    <div className="space-y-5 pb-24 max-w-xl mx-auto px-1 sm:px-0 select-none">
      {/* 1. Main Action Button: Start New Project (CapCut Mobile Style) */}
      <div 
        onClick={onCreateNewProject}
        className="w-full bg-gradient-to-r from-violet-600 via-indigo-600 to-cyan-500 rounded-3xl p-5 shadow-xl shadow-violet-500/20 cursor-pointer active:scale-[0.98] transition-all flex items-center justify-between text-white relative overflow-hidden"
      >
        <div className="absolute right-0 top-0 w-32 h-32 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>
        <div className="relative z-10 space-y-1">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-black/25 text-[11px] font-bold tracking-wide">
            <Sparkles className="w-3 h-3 text-cyan-300" />
            <span>เริ่มต้นง่ายในคลิกเดียว</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black tracking-tight flex items-center gap-2">
            <span>สร้างโปรเจกต์ใหม่</span>
            <Plus className="w-6 h-6 stroke-[3]" />
          </h2>
          <p className="text-xs text-white/80">ตัดต่อคลิป วิดีโอสั้น TikTok และ Reels ระดับมืออาชีพ</p>
        </div>

        <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center shadow-inner shrink-0 ml-3">
          <Scissors className="w-7 h-7 text-white" />
        </div>
      </div>

      {/* 2. Quick AI Tools (6 Simple Touch Buttons) */}
      <div>
        <div className="flex items-center justify-between mb-3 px-1">
          <h3 className="text-sm font-bold text-white tracking-wide">เครื่องมือ AI ด่วน</h3>
          <span className="text-[11px] text-slate-400">แตะเพื่อสร้างทันที</span>
        </div>

        <div className="grid grid-cols-3 gap-2.5">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <button
                key={action.id}
                onClick={() => onNavigate(action.id as ViewMode)}
                className="bg-slate-900/90 hover:bg-slate-800/90 active:scale-95 border border-white/5 rounded-2xl p-3 flex flex-col items-center justify-center text-center transition-all shadow-sm hover:border-violet-500/30 group"
              >
                <div className={`w-11 h-11 rounded-2xl bg-gradient-to-tr ${action.color} flex items-center justify-center text-white shadow-md mb-2 group-hover:scale-105 transition-transform`}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className="font-bold text-white text-[11px] leading-tight line-clamp-1 mb-0.5">
                  {action.title}
                </span>
                <span className="text-[9px] text-slate-400 font-semibold">
                  {action.badge}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Fast Prompt Box: Type & Generate in 1 Step */}
      <div className="bg-slate-900/90 border border-white/5 rounded-2xl p-3.5 space-y-2">
        <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
          <Wand2 className="w-3.5 h-3.5 text-violet-400" />
          <span>พิมพ์ไอเดียวิดีโอเพื่อสร้างด่วน</span>
        </label>
        <div className="flex items-center gap-2">
          <input
            type="text"
            placeholder="เช่น วิดีโอรีวิวคาเฟ่ กาแฟหอมกรุ่นยามเช้า..."
            value={quickPrompt}
            onChange={(e) => setQuickPrompt(e.target.value)}
            className="flex-1 bg-black/60 border border-white/10 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-violet-500"
          />
          <button
            onClick={handleQuickCreate}
            className="px-3.5 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 active:scale-95 text-white font-bold text-xs shrink-0 shadow-md shadow-violet-500/20"
          >
            สร้างเลย
          </button>
        </div>
      </div>

      {/* 4. Recent Projects (Clean Mobile Card List) */}
      <div>
        <div className="flex items-center justify-between mb-3 px-1">
          <h3 className="text-sm font-bold text-white tracking-wide">โปรเจกต์ล่าสุด</h3>
          <button
            onClick={() => onNavigate('projects')}
            className="text-xs text-violet-400 font-bold flex items-center gap-1 active:scale-95"
          >
            <span>ดูทั้งหมด ({projects.length})</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="space-y-2.5">
          {projects.slice(0, 3).map((proj) => {
            const isSelected = activeProject?.id === proj.id;
            return (
              <div
                key={proj.id}
                onClick={() => {
                  onSelectProject(proj);
                  onNavigate('editor');
                }}
                className={`group bg-slate-900/80 active:bg-slate-800 border rounded-2xl p-3 flex items-center gap-3 cursor-pointer transition-all ${
                  isSelected ? 'border-violet-500 shadow-md shadow-violet-500/15' : 'border-white/5'
                }`}
              >
                {/* 9:16 Vertical Thumbnail */}
                <div className="w-16 h-20 rounded-xl overflow-hidden bg-black shrink-0 relative">
                  {proj.thumbnail ? (
                    <img src={proj.thumbnail} alt={proj.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-600">
                      <Film className="w-6 h-6" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                    <div className="w-7 h-7 rounded-full bg-black/60 backdrop-blur-sm flex items-center justify-center text-white">
                      <Play className="w-3.5 h-3.5 fill-white ml-0.5" />
                    </div>
                  </div>
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-extrabold bg-violet-500/20 text-violet-300">
                      {proj.settings?.aspectRatio || '9:16'}
                    </span>
                    <span className="text-[11px] text-slate-400 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {proj.duration} วินาที
                    </span>
                  </div>
                  <h4 className="font-bold text-white text-xs sm:text-sm truncate mb-0.5">
                    {proj.title}
                  </h4>
                  <p className="text-[11px] text-slate-400 line-clamp-1 mb-2">
                    {proj.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-slate-500">{proj.scenes?.length || 0} ฉากย่อย</span>
                    <span className="text-xs text-violet-400 font-bold group-hover:underline">เปิดตัดต่อ →</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
