import React, { useState } from 'react';
import { ImageIcon, Sparkles, Upload, Play, CheckCircle2, Loader2, ArrowRight, ShieldCheck, Sliders } from 'lucide-react';
import { Project, Scene } from '../types';

interface ImageToVideoViewProps {
  activeProject: Project;
  onUpdateProject: (proj: Project) => void;
  onNavigate: (view: any) => void;
}

export const ImageToVideoView: React.FC<ImageToVideoViewProps> = ({
  activeProject,
  onUpdateProject,
  onNavigate
}) => {
  const [selectedImage, setSelectedImage] = useState<string>(
    'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80'
  );
  const [matchOriginalStyle, setMatchOriginalStyle] = useState(true);
  const [motionType, setMotionType] = useState('รักษาองค์ประกอบและโทนสีเดิม 100% (Exact Match)');
  const [motionPrompt, setMotionPrompt] = useState('Animate original image while preserving exact character, lighting, and color palette');
  const [duration, setDuration] = useState(5);
  const [isProcessing, setIsProcessing] = useState(false);
  const [success, setSuccess] = useState(false);

  const sampleImages = [
    'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1510017803434-a899398421b3?w=600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&auto=format&fit=crop&q=80'
  ];

  const handleAnimate = () => {
    setIsProcessing(true);
    setSuccess(false);

    setTimeout(() => {
      setIsProcessing(false);
      setSuccess(true);

      const newScene: Scene = {
        id: `sc_i2v_${Date.now()}`,
        title: 'Animated Exact Replica Scene',
        narration: motionPrompt,
        visualPrompt: motionPrompt,
        duration: duration,
        imageUrl: selectedImage
      };

      const updatedProject: Project = {
        ...activeProject,
        title: `Image-to-Video Match: SmartWatch`,
        updatedAt: Date.now(),
        scenes: [...activeProject.scenes, newScene],
        duration: activeProject.duration + duration
      };

      onUpdateProject(updatedProject);
    }, 2000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-20 lg:pb-8">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-500/20 text-blue-300 border border-blue-500/30">Exact Source Fidelity AI</span>
        </div>
        <h2 className="text-2xl font-extrabold text-white tracking-tight">AI แปลงภาพนิ่งเป็นวิดีโอ (คงความเหมือนภาพต้นฉบับ 100%)</h2>
        <p className="text-slate-400 text-xs sm:text-sm">สร้างวิดีโอที่มีสีสัน องค์ประกอบ ตัวละคร และแสงเงาตรงกับภาพต้นฉบับทุกประการ พร้อมเพิ่มการเคลื่อนไหวซีเนมาติก</p>
      </div>

      {success && (
        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 flex items-center justify-between text-sm">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            <span>สร้างวิดีโอรักษาความเหมือนภาพต้นฉบับสำเร็จและเพิ่มลงในโปรเจกต์แล้ว!</span>
          </div>
          <button
            onClick={() => onNavigate('editor')}
            className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg font-medium text-xs shadow flex items-center gap-1"
          >
            <span>เปิดตัวตัดต่อ</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Source Image Picker & Comparison */}
        <div className="space-y-4 bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <label className="block text-sm font-semibold text-slate-200">ภาพต้นฉบับ (Source Image Reference)</label>
          <div className="aspect-video bg-slate-950 rounded-xl overflow-hidden border border-slate-800 relative">
            <img src={selectedImage} alt="Source preview" className="w-full h-full object-cover" />
            <div className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-emerald-600/90 text-[11px] font-bold text-white shadow flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Reference Locked</span>
            </div>
          </div>

          <div>
            <span className="block text-xs font-semibold text-slate-400 mb-2">เลือกภาพจากคลังหรืออัปโหลด</span>
            <div className="grid grid-cols-4 gap-2">
              {sampleImages.map((img, i) => (
                <div
                  key={i}
                  onClick={() => setSelectedImage(img)}
                  className={`aspect-square rounded-xl overflow-hidden border-2 cursor-pointer transition-all ${
                    selectedImage === img ? 'border-blue-500 scale-105' : 'border-slate-800 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`Sample ${i}`} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Fidelity Match Settings */}
        <div className="space-y-5 bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="font-bold text-white text-sm">การตั้งค่าความเหมือนภาพต้นฉบับ</h3>

            <div className="flex items-center justify-between p-3 bg-slate-950 border border-slate-800 rounded-xl">
              <div>
                <div className="font-bold text-xs text-white">ล็อกสีและองค์ประกอบเดิม 100%</div>
                <div className="text-[10px] text-slate-400">ป้องกัน AI เปลี่ยนแปลงหน้าตาหรือโทนสีของภาพ</div>
              </div>
              <input
                type="checkbox"
                checked={matchOriginalStyle}
                onChange={(e) => setMatchOriginalStyle(e.target.checked)}
                className="w-4 h-4 accent-blue-500 rounded cursor-pointer"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">รูปแบบการเคลื่อนไหว (Motion Style)</label>
              <select
                value={motionType}
                onChange={(e) => setMotionType(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-blue-500"
              >
                <option>รักษาองค์ประกอบและโทนสีเดิม 100% (Exact Match)</option>
                <option>ซูมเข้าและหมุนรอบวัตถุต้นฉบับ</option>
                <option>แพนกล้องซ้ายไปขวา รักษาคาแรกเตอร์เดิม</option>
                <option>เพิ่มเอฟเฟกต์แสงและบรรยากาศ (Ambient Motion)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">ระยะเวลาคลิป: {duration} วินาที</label>
              <input
                type="range"
                min="3"
                max="15"
                step="1"
                value={duration}
                onChange={(e) => setDuration(Number(e.target.value))}
                className="w-full accent-blue-500 bg-slate-950 rounded-lg cursor-pointer"
              />
            </div>
          </div>

          <button
            onClick={handleAnimate}
            disabled={isProcessing}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white font-bold text-sm shadow-lg shadow-blue-500/25 flex items-center justify-center gap-2 transition-all disabled:opacity-50 mt-6"
          >
            {isProcessing ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>กำลังประมวลผลสร้างวิดีโอเหมือนภาพต้นฉบับ...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                <span>สร้างวิดีโอ (คงความเหมือนต้นฉบับ)</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
