import React, { useState } from 'react';
import { Layers, Sparkles, CheckCircle2, Image as ImageIcon, Video } from 'lucide-react';
import { Project, Scene } from '../types';

interface GreenScreenViewProps {
  activeProject: Project;
  onUpdateProject: (proj: Project) => void;
  onNavigate: (view: any) => void;
}

export const GreenScreenView: React.FC<GreenScreenViewProps> = ({
  activeProject,
  onUpdateProject,
  onNavigate
}) => {
  const [selectedBg, setSelectedBg] = useState('https://images.unsplash.com/photo-1519681393784-d120267933ba?w=600&auto=format&fit=crop&q=80');
  const [success, setSuccess] = useState(false);

  const backgroundPresets = [
    'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&auto=format&fit=crop&q=80'
  ];

  const handleApplyBackground = () => {
    setSuccess(true);
    const newScene: Scene = {
      id: `sc_gs_${Date.now()}`,
      title: 'AI Green Screen Background',
      narration: 'AI background removed and replaced with cinematic studio backdrop.',
      visualPrompt: 'AI subject with background replaced',
      duration: 5,
      imageUrl: selectedBg
    };

    const updatedProject: Project = {
      ...activeProject,
      updatedAt: Date.now(),
      scenes: [...activeProject.scenes, newScene],
      duration: activeProject.duration + 5
    };

    onUpdateProject(updatedProject);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-20 lg:pb-8">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">AI Background Remixer</span>
        </div>
        <h2 className="text-2xl font-extrabold text-white tracking-tight">AI Green Screen & Background Studio</h2>
        <p className="text-slate-400 text-xs sm:text-sm">ลบฉากหลังวิดีโอหรือภาพถ่ายอัตโนมัติด้วย AI และเปลี่ยนเป็นฉากหลังซีเนมาติกสุดอลังการทันที</p>
      </div>

      {success && (
        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 flex items-center justify-between text-sm">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            <span>เปลี่ยนฉากหลังด้วย AI สำเร็จและเพิ่มลงในโปรเจกต์แล้ว!</span>
          </div>
          <button
            onClick={() => onNavigate('editor')}
            className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg font-medium text-xs shadow"
          >
            เปิดตัวตัดต่อ →
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4 bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <label className="block text-sm font-semibold text-slate-200">เลือกฉากหลังใหม่ (New Background)</label>
          <div className="grid grid-cols-2 gap-3">
            {backgroundPresets.map((bg, i) => (
              <div
                key={i}
                onClick={() => setSelectedBg(bg)}
                className={`aspect-video rounded-xl overflow-hidden border-2 cursor-pointer transition-all ${
                  selectedBg === bg ? 'border-emerald-500 scale-105 shadow-md shadow-emerald-500/20' : 'border-slate-800 opacity-70 hover:opacity-100'
                }`}
              >
                <img src={bg} alt={`BG ${i}`} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-5 bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-white text-sm mb-2">ตัวอย่างการซ้อนฉากหลัง</h3>
            <div className="aspect-[9/16] max-h-[280px] bg-slate-950 rounded-xl overflow-hidden border border-slate-800 relative">
              <img src={selectedBg} alt="Background Preview" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                <span className="px-3 py-1.5 rounded-lg bg-black/70 backdrop-blur-md text-xs font-bold text-white border border-white/10">
                  AI Chroma Key Active
                </span>
              </div>
            </div>
          </div>

          <button
            onClick={handleApplyBackground}
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-sm shadow-lg shadow-emerald-500/25 flex items-center justify-center gap-2 transition-all mt-4"
          >
            <Sparkles className="w-5 h-5" />
            <span>ประมวลผลเปลี่ยนฉากหลัง AI</span>
          </button>
        </div>
      </div>
    </div>
  );
};
