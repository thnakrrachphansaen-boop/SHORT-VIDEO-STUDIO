import React, { useState } from 'react';
import { UserCheck, Sparkles, Play, CheckCircle2, Loader2, Mic } from 'lucide-react';
import { Project, Scene } from '../types';

interface AiAvatarViewProps {
  activeProject: Project;
  onUpdateProject: (proj: Project) => void;
  onNavigate: (view: any) => void;
}

export const AiAvatarView: React.FC<AiAvatarViewProps> = ({
  activeProject,
  onUpdateProject,
  onNavigate
}) => {
  const [selectedAvatar, setSelectedAvatar] = useState('https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=80');
  const [script, setScript] = useState('สวัสดีครับทุกคน วันนี้เราจะมาแนะนำผลิตภัณฑ์ใหม่ล่าสุดที่จะเปลี่ยนชีวิตคุณให้ง่ายขึ้น!');
  const [voice, setVoice] = useState('th-TH-Neural-Female-1');
  const [isGenerating, setIsGenerating] = useState(false);
  const [success, setSuccess] = useState(false);

  const avatars = [
    { id: 'av_1', name: 'AI Alex (Pro Presenter)', url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=80' },
    { id: 'av_2', name: 'AI Ben (Tech Reviewer)', url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&auto=format&fit=crop&q=80' },
    { id: 'av_3', name: 'AI Grace (Creator Host)', url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&auto=format&fit=crop&q=80' }
  ];

  const handleGenerateAvatar = () => {
    setIsGenerating(true);
    setSuccess(false);

    setTimeout(() => {
      setIsGenerating(false);
      setSuccess(true);

      const newScene: Scene = {
        id: `sc_avatar_${Date.now()}`,
        title: 'AI Avatar Presenter',
        narration: script,
        visualPrompt: 'AI talking head presenter in modern studio',
        duration: 8,
        imageUrl: selectedAvatar
      };

      const updatedProject: Project = {
        ...activeProject,
        title: `AI Avatar: ${script.slice(0, 20)}...`,
        updatedAt: Date.now(),
        scenes: [...activeProject.scenes, newScene],
        duration: activeProject.duration + 8
      };

      onUpdateProject(updatedProject);
    }, 2000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-20 lg:pb-8">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-violet-500/20 text-violet-300 border border-violet-500/30">AI Talking Head</span>
        </div>
        <h2 className="text-2xl font-extrabold text-white tracking-tight">AI Avatar & Presentation Studio</h2>
        <p className="text-slate-400 text-xs sm:text-sm">สร้างวิดีโอพิธีกรเสมือนจริง (AI Avatar) พูดตามสคริปต์ที่คุณต้องการ สำหรับรีวิวสินค้าและนำเสนอผลงาน</p>
      </div>

      {success && (
        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 flex items-center justify-between text-sm">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            <span>สร้างวิดีโอ AI Avatar สำเร็จและเพิ่มลงในโปรเจกต์แล้ว!</span>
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
          <label className="block text-sm font-semibold text-slate-200">เลือกตัวละคร AI Avatar</label>
          <div className="grid grid-cols-3 gap-3">
            {avatars.map((av) => (
              <div
                key={av.id}
                onClick={() => setSelectedAvatar(av.url)}
                className={`rounded-xl overflow-hidden border-2 cursor-pointer transition-all ${
                  selectedAvatar === av.url ? 'border-violet-500 scale-105 shadow-md shadow-violet-500/20' : 'border-slate-800 opacity-70 hover:opacity-100'
                }`}
              >
                <div className="aspect-square bg-slate-950">
                  <img src={av.url} alt={av.name} className="w-full h-full object-cover" />
                </div>
                <div className="p-2 bg-slate-950 text-[10px] font-bold text-center text-white truncate">{av.name}</div>
              </div>
            ))}
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">บทพูดสำหรับ AI (Script)</label>
            <textarea
              rows={4}
              value={script}
              onChange={(e) => setScript(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-violet-500 resize-none"
            />
          </div>
        </div>

        <div className="space-y-5 bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="font-bold text-white text-sm">ตัวอย่างตัวละครและเสียงพากย์</h3>
            <div className="aspect-[9/16] max-h-[300px] bg-slate-950 rounded-xl overflow-hidden border border-slate-800 relative flex items-center justify-center">
              <img src={selectedAvatar} alt="Avatar Preview" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                <Play className="w-12 h-12 text-white fill-white drop-shadow-lg" />
              </div>
            </div>
          </div>

          <button
            onClick={handleGenerateAvatar}
            disabled={isGenerating}
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-bold text-sm shadow-lg shadow-indigo-500/25 flex items-center justify-center gap-2 transition-all disabled:opacity-50"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>กำลังสร้างวิดีโอ AI Avatar...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                <span>สร้างวิดีโอ AI Avatar</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
