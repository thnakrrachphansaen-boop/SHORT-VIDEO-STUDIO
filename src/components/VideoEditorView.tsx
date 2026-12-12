import React, { useState, useRef, useEffect } from 'react';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Scissors, 
  Volume2, 
  Sliders, 
  Type, 
  Music, 
  Mic, 
  Sparkles,
  Download,
  Plus,
  Trash2,
  CheckCircle2,
  X,
  Palette,
  Film
} from 'lucide-react';
import { Project, TimelineClip, Scene } from '../types';

interface VideoEditorViewProps {
  activeProject: Project;
  onUpdateProject: (proj: Project) => void;
  onOpenExport: () => void;
}

export const VideoEditorView: React.FC<VideoEditorViewProps> = ({
  activeProject,
  onUpdateProject,
  onOpenExport
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [activeSheet, setActiveSheet] = useState<null | 'split' | 'voice' | 'caption' | 'music' | 'filter' | 'ai-scene'>(null);

  // Tool values
  const [voiceText, setVoiceText] = useState('ยินดีต้อนรับสู่วิดีโอใหม่ของเรา');
  const [subText, setSubText] = useState('SHORT VIDEO STUDIO 360');
  const [subColor, setSubColor] = useState('#ffffff');
  const [activeFilter, setActiveFilter] = useState('normal');
  const [clipSpeed, setClipSpeed] = useState(1.0);
  const [aiPrompt, setAiPrompt] = useState('วิดีโอโปรโมตสินค้า แสงนีออน สไตล์โมเดิร์น');
  const [toast, setToast] = useState('');

  const duration = activeProject.duration || 15;
  const scenes = activeProject.scenes || [];
  const tracks = activeProject.tracks || { video: [], image: [], text: [], voice: [], music: [], sfx: [] };
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2500);
  };

  // Playback loop
  useEffect(() => {
    let timer: any;
    if (isPlaying) {
      timer = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= duration) {
            setIsPlaying(false);
            return 0;
          }
          return prev + 0.1;
        });
      }, 100);
    }
    return () => clearInterval(timer);
  }, [isPlaying, duration]);

  // Canvas preview rendering
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Background
    ctx.fillStyle = '#090d16';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Apply color filter
    if (activeFilter === 'vibrant') {
      ctx.filter = 'saturate(1.5) contrast(1.1)';
    } else if (activeFilter === 'noir') {
      ctx.filter = 'grayscale(1) contrast(1.2)';
    } else if (activeFilter === 'cyberpunk') {
      ctx.filter = 'hue-rotate(180deg) saturate(1.6)';
    } else {
      ctx.filter = 'none';
    }

    // Draw active scene image
    if (scenes.length > 0) {
      const sceneIdx = Math.min(scenes.length - 1, Math.floor((currentTime / duration) * scenes.length));
      const scene = scenes[sceneIdx];
      if (scene && scene.imageUrl) {
        const img = new window.Image();
        img.crossOrigin = 'anonymous';
        img.src = scene.imageUrl;
        img.onload = () => {
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          drawSubtitle(ctx, canvas);
        };
      } else {
        drawSubtitle(ctx, canvas);
      }
    } else {
      drawSubtitle(ctx, canvas);
    }
  }, [currentTime, duration, scenes, activeFilter, subText, subColor]);

  const drawSubtitle = (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement) => {
    ctx.filter = 'none';
    if (subText) {
      ctx.save();
      ctx.font = 'bold 30px Inter, sans-serif';
      ctx.fillStyle = subColor;
      ctx.textAlign = 'center';
      ctx.shadowColor = 'rgba(0,0,0,0.85)';
      ctx.shadowBlur = 10;
      ctx.fillText(subText, canvas.width / 2, canvas.height - 70);
      ctx.restore();
    }
  };

  // Add Voice
  const handleAddVoice = () => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(voiceText);
      utterance.lang = 'th-TH';
      window.speechSynthesis.speak(utterance);
    }

    const voiceClip: TimelineClip = {
      id: `v_voice_${Date.now()}`,
      trackId: 'voice',
      title: voiceText.slice(0, 15),
      startTime: currentTime,
      duration: Math.max(3, Math.round(voiceText.length / 8))
    };

    onUpdateProject({
      ...activeProject,
      tracks: {
        ...activeProject.tracks,
        voice: [...(activeProject.tracks.voice || []), voiceClip]
      }
    });

    setActiveSheet(null);
    showToast('เพิ่มเสียงพากย์เรียบร้อยแล้ว!');
  };

  // Add AI Scene
  const handleAddAiScene = () => {
    const newScene: Scene = {
      id: `sc_${Date.now()}`,
      title: aiPrompt.slice(0, 20),
      narration: aiPrompt,
      visualPrompt: aiPrompt,
      duration: 5,
      imageUrl: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&auto=format&fit=crop&q=80'
    };

    const newClip: TimelineClip = {
      id: `v_clip_${Date.now()}`,
      trackId: 'video',
      title: 'AI Scene',
      startTime: duration,
      duration: 5,
      sourceUrl: newScene.imageUrl
    };

    onUpdateProject({
      ...activeProject,
      duration: duration + 5,
      scenes: [...scenes, newScene],
      tracks: {
        ...activeProject.tracks,
        video: [...(activeProject.tracks.video || []), newClip]
      }
    });

    setActiveSheet(null);
    showToast('สร้างฉากวิดีโอใหม่ด้วย AI สำเร็จ!');
  };

  // Add Music
  const handleAddMusic = (trackTitle: string) => {
    const musicClip: TimelineClip = {
      id: `m_clip_${Date.now()}`,
      trackId: 'music',
      title: trackTitle,
      startTime: 0,
      duration: duration,
      volume: 0.8
    };

    onUpdateProject({
      ...activeProject,
      tracks: {
        ...activeProject.tracks,
        music: [musicClip]
      }
    });

    setActiveSheet(null);
    showToast(`ใส่เพลง ${trackTitle} เรียบร้อย!`);
  };

  return (
    <div className="space-y-4 pb-24 select-none relative max-w-sm mx-auto">
      {/* Toast Alert */}
      {toast && (
        <div className="fixed top-16 left-1/2 transform -translate-x-1/2 z-50 px-4 py-2 bg-emerald-600 text-white rounded-full text-xs font-bold shadow-xl flex items-center gap-1.5 animate-bounce">
          <CheckCircle2 className="w-4 h-4" />
          <span>{toast}</span>
        </div>
      )}

      {/* 1. Mobile 9:16 Video Canvas Player (CapCut style) */}
      <div className="relative w-full aspect-[9/16] max-h-[380px] bg-slate-950 rounded-3xl overflow-hidden border border-white/10 shadow-2xl flex items-center justify-center">
        <canvas
          ref={canvasRef}
          width={540}
          height={960}
          className="w-full h-full object-contain cursor-pointer"
          onClick={() => setIsPlaying(!isPlaying)}
        />

        {/* Center Big Play/Pause Button on Pause */}
        {!isPlaying && (
          <button
            onClick={() => setIsPlaying(true)}
            className="absolute w-14 h-14 rounded-full bg-black/60 backdrop-blur-md text-white flex items-center justify-center shadow-lg border border-white/20 active:scale-90 transition-transform"
          >
            <Play className="w-6 h-6 fill-white ml-0.5" />
          </button>
        )}

        {/* Floating Top Time Badge */}
        <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md text-[11px] font-mono font-bold text-cyan-400 border border-white/10">
          {currentTime.toFixed(1)}s / {duration}s
        </div>

        {/* Top Right Aspect Badge */}
        <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-violet-600/90 backdrop-blur-md text-[10px] font-bold text-white shadow">
          {activeProject.settings?.aspectRatio || '9:16'}
        </div>
      </div>

      {/* 2. CapCut Style Horizontal Filmstrip Timeline Scrubber */}
      <div className="bg-slate-900/90 border border-white/10 rounded-2xl p-3 space-y-2">
        <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
          <button
            onClick={() => setCurrentTime(0)}
            className="flex items-center gap-1 text-[11px] text-slate-300 hover:text-white"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>เริ่มใหม่</span>
          </button>
          <span className="text-white font-bold">{currentTime.toFixed(1)}s</span>
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="text-violet-400 font-bold"
          >
            {isPlaying ? 'หยุด' : 'เล่น'}
          </button>
        </div>

        {/* Filmstrip Clips Bar */}
        <div className="relative h-12 bg-black rounded-xl overflow-hidden border border-white/10 flex items-center px-1">
          {/* Red Playhead Indicator */}
          <div 
            className="absolute top-0 bottom-0 w-1 bg-rose-500 z-20 shadow-md"
            style={{ left: `${(currentTime / duration) * 100}%` }}
          ></div>

          {/* Filmstrip thumbnails */}
          <div className="flex-1 flex gap-1 h-10 overflow-hidden">
            {scenes.map((sc, i) => (
              <div 
                key={sc.id || i}
                onClick={() => setCurrentTime((i / scenes.length) * duration)}
                className="flex-1 h-full rounded-md overflow-hidden bg-slate-800 relative cursor-pointer opacity-90 hover:opacity-100 border border-white/10"
              >
                {sc.imageUrl && (
                  <img src={sc.imageUrl} alt={sc.title} className="w-full h-full object-cover" />
                )}
                <span className="absolute bottom-0.5 right-1 text-[8px] font-mono text-white/90 bg-black/60 px-1 rounded">
                  {sc.duration}s
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Touch Slider Scrubber */}
        <input
          type="range"
          min="0"
          max={duration}
          step="0.1"
          value={currentTime}
          onChange={(e) => setCurrentTime(Number(e.target.value))}
          className="w-full accent-violet-500 bg-slate-950 rounded cursor-pointer"
        />
      </div>

      {/* 3. Mobile Action Tool Ribbon (CapCut Style Icon Bar) */}
      <div className="grid grid-cols-6 gap-1 bg-slate-900/90 border border-white/10 rounded-2xl p-2 text-center">
        {[
          { id: 'split', label: 'ตัดคลิป', icon: Scissors, color: 'text-violet-400' },
          { id: 'voice', label: 'พากย์เสียง', icon: Mic, color: 'text-rose-400' },
          { id: 'caption', label: 'ซับไตเติล', icon: Type, color: 'text-purple-400' },
          { id: 'music', label: 'เพลง BGM', icon: Music, color: 'text-cyan-400' },
          { id: 'filter', label: 'ฟิลเตอร์', icon: Palette, color: 'text-amber-400' },
          { id: 'ai-scene', label: 'ฉาก AI', icon: Sparkles, color: 'text-emerald-400' },
        ].map((tool) => {
          const Icon = tool.icon;
          return (
            <button
              key={tool.id}
              onClick={() => setActiveSheet(tool.id as any)}
              className="flex flex-col items-center justify-center p-2 rounded-xl hover:bg-white/5 active:scale-90 transition-transform"
            >
              <Icon className={`w-5 h-5 mb-1 ${tool.color}`} />
              <span className="text-[10px] text-slate-300 font-medium leading-none">{tool.label}</span>
            </button>
          );
        })}
      </div>

      {/* 4. Bottom Sheet Modal (Popup for Selected Tool) */}
      {activeSheet && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex flex-col justify-end p-2 animate-in fade-in duration-200">
          <div className="bg-slate-900 border border-white/15 rounded-3xl p-4 space-y-4 max-w-sm mx-auto w-full shadow-2xl">
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-2 border-b border-white/10">
              <h4 className="font-bold text-white text-sm">
                {activeSheet === 'split' && 'ตัดและปรับความเร็วคลิป'}
                {activeSheet === 'voice' && 'สร้างเสียงพากย์ AI'}
                {activeSheet === 'caption' && 'ตั้งค่าซับไตเติล'}
                {activeSheet === 'music' && 'เลือกเพลงประกอบ'}
                {activeSheet === 'filter' && 'เลือกฟิลเตอร์สี'}
                {activeSheet === 'ai-scene' && 'สร้างฉากใหม่ด้วย AI'}
              </h4>
              <button
                onClick={() => setActiveSheet(null)}
                className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Split / Speed Content */}
            {activeSheet === 'split' && (
              <div className="space-y-3 text-xs">
                <div>
                  <div className="flex justify-between mb-1 text-slate-300">
                    <span>ความเร็วคลิป</span>
                    <span className="font-bold text-violet-400">{clipSpeed}x</span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="2.0"
                    step="0.1"
                    value={clipSpeed}
                    onChange={(e) => setClipSpeed(Number(e.target.value))}
                    className="w-full accent-violet-500"
                  />
                </div>
                <button
                  onClick={() => {
                    setActiveSheet(null);
                    showToast(`ตัดแบ่งคลิป ณ วินาทีที่ ${currentTime.toFixed(1)} แล้ว!`);
                  }}
                  className="w-full py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-bold"
                >
                  ตัดแบ่งคลิปทันที
                </button>
              </div>
            )}

            {/* Voice Content */}
            {activeSheet === 'voice' && (
              <div className="space-y-3 text-xs">
                <textarea
                  rows={3}
                  value={voiceText}
                  onChange={(e) => setVoiceText(e.target.value)}
                  placeholder="พิมพ์ข้อความที่ต้องการให้เสียง AI พูด..."
                  className="w-full bg-black/60 border border-white/10 rounded-xl p-2.5 text-white focus:outline-none focus:border-rose-500 resize-none"
                />
                <button
                  onClick={handleAddVoice}
                  className="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold"
                >
                  พากย์เสียงลงคลิป
                </button>
              </div>
            )}

            {/* Caption Content */}
            {activeSheet === 'caption' && (
              <div className="space-y-3 text-xs">
                <input
                  type="text"
                  value={subText}
                  onChange={(e) => setSubText(e.target.value)}
                  className="w-full bg-black/60 border border-white/10 rounded-xl p-2 text-white"
                />
                <div className="flex items-center gap-2">
                  <span className="text-slate-400">สีตัวอักษร:</span>
                  {['#ffffff', '#facc15', '#38bdf8', '#4ade80'].map((c) => (
                    <button
                      key={c}
                      onClick={() => setSubColor(c)}
                      className={`w-6 h-6 rounded-full border-2 ${subColor === c ? 'border-white scale-110' : 'border-transparent'}`}
                      style={{ backgroundColor: c }}
                    />
                  ))}
                </div>
                <button
                  onClick={() => {
                    setActiveSheet(null);
                    showToast('บันทึกซับไตเติลเรียบร้อย!');
                  }}
                  className="w-full py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold"
                >
                  ใช้ซับไตเติลนี้
                </button>
              </div>
            )}

            {/* Music Content */}
            {activeSheet === 'music' && (
              <div className="space-y-2 text-xs">
                {[
                  'Cyberpunk Electronic Beats',
                  'Lofi Chillhop Acoustic',
                  'Upbeat Corporate Commercial',
                  'Cinematic Epic Orchestral'
                ].map((track) => (
                  <button
                    key={track}
                    onClick={() => handleAddMusic(track)}
                    className="w-full p-2.5 rounded-xl bg-black/60 hover:bg-cyan-600/20 border border-white/10 flex items-center justify-between text-left text-slate-200"
                  >
                    <span className="truncate">{track}</span>
                    <span className="text-cyan-400 font-bold text-[10px]">เลือก</span>
                  </button>
                ))}
              </div>
            )}

            {/* Filter Content */}
            {activeSheet === 'filter' && (
              <div className="grid grid-cols-2 gap-2 text-xs">
                {[
                  { id: 'normal', name: 'ปกติ (Normal)' },
                  { id: 'vibrant', name: 'สีสดใส (Vibrant)' },
                  { id: 'noir', name: 'ขาวดำ (Noir)' },
                  { id: 'cyberpunk', name: 'นีออน (Cyber)' },
                ].map((f) => (
                  <button
                    key={f.id}
                    onClick={() => {
                      setActiveFilter(f.id);
                      setActiveSheet(null);
                      showToast(`เปลี่ยนฟิลเตอร์เป็น ${f.name}`);
                    }}
                    className={`p-2.5 rounded-xl border text-center font-bold ${
                      activeFilter === f.id ? 'bg-amber-600 text-white border-white' : 'bg-black/60 border-white/10 text-slate-300'
                    }`}
                  >
                    {f.name}
                  </button>
                ))}
              </div>
            )}

            {/* AI Scene Content */}
            {activeSheet === 'ai-scene' && (
              <div className="space-y-3 text-xs">
                <textarea
                  rows={3}
                  value={aiPrompt}
                  onChange={(e) => setAiPrompt(e.target.value)}
                  placeholder="พิมพ์สิ่งที่ต้องการให้ AI วาดและขยับเป็นฉากวิดีโอ..."
                  className="w-full bg-black/60 border border-white/10 rounded-xl p-2.5 text-white focus:outline-none focus:border-emerald-500 resize-none"
                />
                <button
                  onClick={handleAddAiScene}
                  className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold"
                >
                  เสกฉากวิดีโอ AI ทันที
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
