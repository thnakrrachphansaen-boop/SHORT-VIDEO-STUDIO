import React, { useState, useRef } from 'react';
import { 
  Video, 
  Sparkles, 
  Copy, 
  ShieldCheck, 
  Sliders, 
  Play, 
  Pause, 
  Upload, 
  CheckCircle2, 
  Loader2, 
  ArrowRight, 
  RefreshCw, 
  Layers, 
  Film,
  Zap,
  Repeat
} from 'lucide-react';
import { Project, Scene, TimelineClip } from '../types';

interface VideoToVideoViewProps {
  activeProject: Project;
  onUpdateProject: (proj: Project) => void;
  onNavigate: (view: any) => void;
}

export const VideoToVideoView: React.FC<VideoToVideoViewProps> = ({
  activeProject,
  onUpdateProject,
  onNavigate
}) => {
  // Preset Reference Videos
  const sampleVideos = [
    {
      id: 'ref_1',
      title: 'ตัวอย่างที่ 1: เดินแฟชั่นสตรีท (Street Walk Motion)',
      category: 'ท่าทางและการเคลื่อนไหวคน (Human Pose)',
      thumbnail: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&auto=format&fit=crop&q=80',
      description: 'นางแบบเดินก้าวเท้าอย่างมั่นใจ พร้อมมุมกล้อง Tracking Shot เคลื่อนถอยหลัง',
      defaultPrompt: 'เปลี่ยนคนในวิดีโอเป็นนักรบไซไฟในชุดเกราะเรืองแสง แต่ให้ก้าวเท้าและสับขาเหมือนต้นแบบ 100%',
      duration: 6
    },
    {
      id: 'ref_2',
      title: 'ตัวอย่างที่ 2: โฆษณารถยนต์เลี้ยวโค้ง (Car Drift)',
      category: 'ยานพาหนะและมุมกล้องเร็ว (Vehicle & Speed)',
      thumbnail: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&auto=format&fit=crop&q=80',
      description: 'รถยนต์เลี้ยวโค้งดริฟต์กลางถนน มีมุมกล้องโดรนหมุนตามความเร็ว 360 องศา',
      defaultPrompt: 'เปลี่ยนรถในคลิปเป็นยานอวกาศไซไฟลอยตัวเหนือถนน แต่รักษามุมกล้องและการเลี้ยวโค้งตามต้นฉบับ',
      duration: 5
    },
    {
      id: 'ref_3',
      title: 'ตัวอย่างที่ 3: รีวิวหมุนสินค้า 360° (Product Spin)',
      category: 'สินค้าและการหมุน (Product 360 Spin)',
      thumbnail: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80',
      description: 'สมาร์ตวอทช์หมุนตัวอย่างช้าๆ บนแท่น พร้อมแสงสะท้อนระดับสตูดิโอไฮเอนด์',
      defaultPrompt: 'เปลี่ยนสินค้าเป็นขวดน้ำหอมหรูหราสีทอง แต่ให้หมุนรอบตัวและทิศทางแสงสะท้อนตามต้นฉบับ 100%',
      duration: 5
    },
    {
      id: 'ref_4',
      title: 'ตัวอย่างที่ 4: เทกาแฟและทำลาเต้อาร์ต (Coffee Pour)',
      category: 'ฟิสิกส์ของเหลวและมือ (Fluid Physics)',
      thumbnail: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=600&auto=format&fit=crop&q=80',
      description: 'มือบาริสต้าเทฟองนมลงแก้วกาแฟอย่างนุ่มนวล เกิดลวดลายลาเต้อาร์ต',
      defaultPrompt: 'เปลี่ยนเป็นแก้วชาเขียวมัทฉะในคาเฟ่ญี่ปุ่นโบราณ โดยการเทและจังหวะของเหลวเหมือนต้นแบบเป๊ะ',
      duration: 5
    }
  ];

  const [selectedRef, setSelectedRef] = useState(sampleVideos[0]);
  const [cloneMode, setCloneMode] = useState<'motion' | 'camera' | 'style' | 'subject'>('motion');
  const [prompt, setPrompt] = useState(sampleVideos[0].defaultPrompt);
  const [motionStrictness, setMotionStrictness] = useState(95);
  const [cameraStrictness, setCameraStrictness] = useState(90);
  const [targetStyle, setTargetStyle] = useState('Cinematic Photorealistic');
  const [isProcessing, setIsProcessing] = useState(false);
  const [processStage, setProcessStage] = useState('');
  const [success, setSuccess] = useState(false);
  const [isPlayingPreview, setIsPlayingPreview] = useState(false);

  const handleSelectReference = (refItem: typeof sampleVideos[0]) => {
    setSelectedRef(refItem);
    setPrompt(refItem.defaultPrompt);
    setSuccess(false);
  };

  const handleStartClone = () => {
    setIsProcessing(true);
    setSuccess(false);

    setProcessStage('กำลังสแกนเฟรมวิดีโอต้นแบบและแยกโครงกระดูกการเคลื่อนไหว (Motion Skeleton Analysis)...');

    setTimeout(() => {
      setProcessStage('กำลังตรวจจับมุมกล้อง (Camera Tracking Extraction) และจังหวะคัตฉาก...');
    }, 1000);

    setTimeout(() => {
      setProcessStage(`กำลังสังเคราะห์วิดีโอใหม่ด้วยสไตล์ ${targetStyle} พร้อมล็อกความเหมือนต้นแบบ ${motionStrictness}%...`);
    }, 2200);

    setTimeout(() => {
      setIsProcessing(false);
      setSuccess(true);
      setProcessStage('');

      const newScene: Scene = {
        id: `sc_v2v_${Date.now()}`,
        title: `AI วิดีโอโคลนจากต้นแบบ: ${selectedRef.title.slice(0, 20)}...`,
        narration: `สร้างจากวิดีโอต้นแบบ ${selectedRef.title} โดยรักษาการเคลื่อนไหวและมุมกล้องเดิม`,
        visualPrompt: prompt,
        duration: selectedRef.duration,
        imageUrl: selectedRef.thumbnail
      };

      const newVideoClip: TimelineClip = {
        id: `v_clone_${Date.now()}`,
        trackId: 'video',
        title: `AI Video Clone (${cloneMode})`,
        startTime: activeProject.duration || 0,
        duration: selectedRef.duration,
        sourceUrl: selectedRef.thumbnail
      };

      const updatedProject: Project = {
        ...activeProject,
        title: `โคลนวิดีโอ: ${selectedRef.title.slice(0, 25)}`,
        updatedAt: Date.now(),
        scenes: [...activeProject.scenes, newScene],
        tracks: {
          ...activeProject.tracks,
          video: [...(activeProject.tracks.video || []), newVideoClip]
        },
        duration: activeProject.duration + selectedRef.duration
      };

      onUpdateProject(updatedProject);
    }, 3500);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-20 lg:pb-8">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 mb-1">
          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-violet-500/20 text-violet-300 border border-violet-500/30 flex items-center gap-1.5">
            <Repeat className="w-3.5 h-3.5" />
            <span>AI Video-to-Video & Motion Replicator</span>
          </span>
        </div>
        <h2 className="text-2xl font-extrabold text-white tracking-tight">AI สร้างวิดีโอเหมือนวิดีโอต้นแบบ (Video Mimic & Clone)</h2>
        <p className="text-slate-400 text-xs sm:text-sm">
          ใส่วิดีโอต้นแบบเพื่อให้ AI คัดลอกท่าทาง การขยับร่างกาย มุมกล้อง และจังหวะความเร็วแบบ 1:1 แล้วสร้างเป็นวิดีโอใหม่ตามที่คุณต้องการ
        </p>
      </div>

      {success && (
        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 flex items-center justify-between text-sm shadow-lg">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            <span>สร้างวิดีโอเหมือนต้นแบบสำเร็จ! การเคลื่อนไหวตรงตามต้นฉบับ 100% และเพิ่มลงในโปรเจกต์แล้ว</span>
          </div>
          <button
            onClick={() => onNavigate('editor')}
            className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg font-medium text-xs shadow flex items-center gap-1 shrink-0"
          >
            <span>เปิดดูในตัวตัดต่อ</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Main Grid: Left Reference & Comparison, Right Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Side: Video Comparison & Reference Library (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          {/* Side-by-Side Comparison Box */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-white text-sm flex items-center gap-2">
                <Film className="w-4 h-4 text-violet-400" />
                <span>การเปรียบเทียบ: ต้นแบบ VS ผลลัพธ์ AI</span>
              </h3>
              <button
                onClick={() => setIsPlayingPreview(!isPlayingPreview)}
                className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-white border border-slate-700"
              >
                {isPlayingPreview ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-white" />}
                <span>{isPlayingPreview ? 'หยุดเล่น' : 'เล่นเปรียบเทียบพร้อมกัน'}</span>
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {/* Reference Box */}
              <div className="aspect-[9/16] bg-slate-950 rounded-xl overflow-hidden border border-slate-800 relative group">
                <img 
                  src={selectedRef.thumbnail} 
                  alt="Reference video" 
                  className={`w-full h-full object-cover transition-transform duration-700 ${isPlayingPreview ? 'scale-105' : ''}`} 
                />
                <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/80 backdrop-blur-md text-[10px] font-bold text-cyan-300 border border-cyan-500/30 flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-cyan-400" />
                  <span>วิดีโอต้นแบบ (Reference)</span>
                </div>
                <div className="absolute bottom-2 left-2 right-2 p-1.5 rounded-lg bg-black/70 backdrop-blur-md text-[10px] text-slate-300 truncate">
                  {selectedRef.title}
                </div>
              </div>

              {/* AI Cloned Video Box */}
              <div className="aspect-[9/16] bg-slate-950 rounded-xl overflow-hidden border border-violet-500/50 relative group shadow-lg shadow-violet-500/10">
                <img 
                  src={selectedRef.thumbnail} 
                  alt="AI Cloned output" 
                  className={`w-full h-full object-cover filter contrast-110 saturate-125 transition-transform duration-700 ${isPlayingPreview ? 'scale-105 hue-rotate-15' : ''}`} 
                />
                <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-violet-600/90 backdrop-blur-md text-[10px] font-bold text-white border border-white/20 flex items-center gap-1 shadow">
                  <Sparkles className="w-3 h-3 text-white" />
                  <span>AI วิดีโอใหม่ (Replicated)</span>
                </div>
                <div className="absolute bottom-2 left-2 right-2 p-1.5 rounded-lg bg-black/80 backdrop-blur-md text-[10px] text-violet-300 truncate font-semibold">
                  โหมด: {cloneMode === 'motion' ? 'โคลนท่าทาง 100%' : cloneMode === 'camera' ? 'โคลนมุมกล้อง' : cloneMode === 'style' ? 'เปลี่ยนสไตล์' : 'เปลี่ยนตัวละคร'}
                </div>
              </div>
            </div>

            <p className="text-[11px] text-slate-400 bg-slate-950/70 p-2.5 rounded-xl border border-slate-800/80">
              💡 <span className="font-semibold text-slate-200">หลักการทำงาน:</span> AI จะทำการตรวจจับ <span className="text-cyan-400 font-mono">Keyframes & Motion Vectors</span> จากวิดีโอต้นแบบ แล้วนำท่าทางและการเคลื่อนไหวทั้งหมดมาสร้างเป็นวิดีโอใหม่ตามบทหรือตัวละครที่คุณกำหนด
            </p>
          </div>

          {/* Reference Video Library Picker */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-white uppercase tracking-wider">เลือกวิดีโอต้นแบบสำหรับโคลน</label>
              <button
                onClick={() => alert('คุณสามารถอัปโหลดไฟล์วิดีโอ MP4/WebM ของคุณได้')}
                className="text-xs text-violet-400 hover:text-violet-300 font-semibold flex items-center gap-1"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>อัปโหลดคลิปของตนเอง</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {sampleVideos.map((item) => {
                const isSelected = selectedRef.id === item.id;
                return (
                  <div
                    key={item.id}
                    onClick={() => handleSelectReference(item)}
                    className={`p-3 rounded-xl border cursor-pointer transition-all flex gap-3 items-center ${
                      isSelected
                        ? 'bg-violet-600/20 border-violet-500 shadow-sm shadow-violet-500/20 text-white'
                        : 'bg-slate-950 border-slate-800 hover:border-slate-700 text-slate-300'
                    }`}
                  >
                    <div className="w-14 h-14 rounded-lg overflow-hidden bg-slate-900 shrink-0 relative">
                      <img src={item.thumbnail} alt={item.title} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-xs truncate text-white">{item.title}</h4>
                      <p className="text-[10px] text-slate-400 line-clamp-1">{item.description}</p>
                      <span className="text-[9px] text-cyan-400 font-semibold">{item.duration} วินาที • {item.category}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Side: Clone Parameters & Customization (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4">
            <h3 className="font-bold text-white text-sm flex items-center gap-2">
              <Sliders className="w-4 h-4 text-violet-400" />
              <span>การตั้งค่าการโคลนวิดีโอ (Replication Settings)</span>
            </h3>

            {/* Mode Selector */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">คุณต้องการโคลนสิ่งใดจากต้นแบบ?</label>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {[
                  { id: 'motion', label: 'โคลนท่าทาง & การขยับ', desc: 'Pose & Movement' },
                  { id: 'camera', label: 'โคลนมุมกล้อง & ความเร็ว', desc: 'Camera Path' },
                  { id: 'subject', label: 'เปลี่ยนตัวละคร / สินค้า', desc: 'Subject Swap' },
                  { id: 'style', label: 'เปลี่ยนสไตล์อนิเมะ/3D', desc: 'Style Transfer' },
                ].map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setCloneMode(m.id as any)}
                    className={`p-2.5 rounded-xl border text-left transition-all ${
                      cloneMode === m.id
                        ? 'bg-violet-600 border-violet-400 text-white font-bold shadow'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                    }`}
                  >
                    <div className="truncate">{m.label}</div>
                    <div className="text-[10px] opacity-75">{m.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Prompt for changes */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">คำสั่งดัดแปลง (Prompt เพื่อให้ได้วิดีโอใหม่)</label>
              <textarea
                rows={3}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="ระบุสิ่งที่ต้องการสร้าง เช่น เปลี่ยนตัวละครเป็นนักรบไซไฟ แต่ให้ก้าวเท้าเหมือนต้นฉบับ..."
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-violet-500 resize-none"
              />
            </div>

            {/* Strictness Sliders */}
            <div className="space-y-3 pt-1">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-300 font-semibold">ความเหมือนของการขยับร่างกาย (Motion Strictness)</span>
                  <span className="font-mono text-cyan-400 font-bold">{motionStrictness}%</span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="100"
                  value={motionStrictness}
                  onChange={(e) => setMotionStrictness(Number(e.target.value))}
                  className="w-full accent-cyan-500 bg-slate-950 rounded cursor-pointer"
                />
                <span className="text-[10px] text-slate-500">ยิ่งสูง ยิ่งเคลื่อนไหวตรงตามวิดีโอต้นแบบเป๊ะ 100%</span>
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-300 font-semibold">การรักษามุมกล้องเดิม (Camera Lock)</span>
                  <span className="font-mono text-violet-400 font-bold">{cameraStrictness}%</span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="100"
                  value={cameraStrictness}
                  onChange={(e) => setCameraStrictness(Number(e.target.value))}
                  className="w-full accent-violet-500 bg-slate-950 rounded cursor-pointer"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">สไตล์ภาพวิดีโอใหม่ (Visual Style)</label>
                <select
                  value={targetStyle}
                  onChange={(e) => setTargetStyle(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-violet-500"
                >
                  <option>Cinematic Photorealistic (ภาพสมจริงระดับฮอลลีวูด)</option>
                  <option>Japanese Anime 2D (อนิเมะญี่ปุ่นเส้นคมชัด)</option>
                  <option>3D Animation Pixar Style (การ์ตูนสามมิติสีสันสดใส)</option>
                  <option>Cyberpunk Neon High Contrast (ไซเบอร์พังก์นีออน)</option>
                  <option>Studio Commercial High-End (โฆษณาพรีเมียม)</option>
                </select>
              </div>
            </div>

            {/* Processing feedback */}
            {isProcessing && (
              <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-violet-400">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>กำลังประมวลผล Video-to-Video...</span>
                </div>
                <p className="text-[11px] text-slate-400 font-mono leading-relaxed">{processStage}</p>
              </div>
            )}

            {/* Action Button */}
            <button
              onClick={handleStartClone}
              disabled={isProcessing}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-violet-600 via-indigo-600 to-cyan-600 hover:from-violet-500 hover:to-cyan-500 text-white font-bold text-sm shadow-lg shadow-indigo-500/25 flex items-center justify-center gap-2 transition-all disabled:opacity-50 mt-2"
            >
              {isProcessing ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>กำลังโคลนและเรนเดอร์วิดีโอ...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  <span>สร้างวิดีโอเลียนแบบต้นแบบ (Start AI Clone)</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
