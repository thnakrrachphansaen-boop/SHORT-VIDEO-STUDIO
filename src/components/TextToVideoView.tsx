import React, { useState } from 'react';
import { Video, Sparkles, Wand2, Sliders, Clock, Film, CheckCircle2, Loader2 } from 'lucide-react';
import { Project, VideoStyle, AspectRatio, Resolution, Scene } from '../types';

interface TextToVideoViewProps {
  activeProject: Project;
  onUpdateProject: (proj: Project) => void;
  onNavigate: (view: any) => void;
}

export const TextToVideoView: React.FC<TextToVideoViewProps> = ({
  activeProject,
  onUpdateProject,
  onNavigate
}) => {
  const [prompt, setPrompt] = useState('Cinematic commercial for luxury electric vehicle driving through neon Tokyo at night');
  const [style, setStyle] = useState<VideoStyle>('Cinematic');
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('9:16');
  const [resolution, setResolution] = useState<Resolution>('1080p');
  const [duration, setDuration] = useState<number>(15);
  const [scenesCount, setScenesCount] = useState<number>(3);
  const [cameraMotion, setCameraMotion] = useState('Dynamic Tracking Shot');
  const [lighting, setLighting] = useState('Neon & Dramatic Rim Light');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationLogs, setGenerationLogs] = useState<string[]>([]);
  const [successMessage, setSuccessMessage] = useState('');

  const styles: VideoStyle[] = [
    'Cinematic', 'Realistic', 'Commercial', 'Cartoon', 'Anime', 
    '3D Animation', 'Documentary', 'Product Advertisement', 'Social Media', 'Storytelling'
  ];

  const aspectRatios: AspectRatio[] = ['9:16', '16:9', '1:1', '4:5'];
  const resolutions: Resolution[] = ['720p', '1080p', '4K'];

  const handleEnhancePrompt = async () => {
    try {
      const res = await fetch('/api/enhance-prompt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, style })
      });
      const data = await res.json();
      if (data.success && data.enhancedPrompt) {
        setPrompt(data.enhancedPrompt);
      }
    } catch (e) {
      console.error('Enhance failed', e);
    }
  };

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setIsGenerating(true);
    setGenerationLogs(['Initializing AI Video Generator Engine...', 'Connecting to Gemini AI Provider...']);

    setTimeout(() => {
      setGenerationLogs(prev => [...prev, `Analyzing prompt & building ${scenesCount} scenes storyboard...`]);
    }, 800);

    try {
      const res = await fetch('/api/generate-script', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, style, duration, scenesCount, language: 'th' })
      });
      const data = await res.json();

      setTimeout(() => {
        setGenerationLogs(prev => [...prev, 'Rendering visual scenes and aligning multi-track timeline...']);
      }, 1500);

      setTimeout(() => {
        setIsGenerating(false);
        if (data.success && data.scenes) {
          const newScenes: Scene[] = data.scenes.map((s: any, idx: number) => ({
            id: `sc_gen_${Date.now()}_${idx}`,
            title: s.title || `Scene ${idx + 1}`,
            narration: s.narration || prompt,
            visualPrompt: s.visualPrompt || prompt,
            duration: s.duration || Math.round(duration / scenesCount),
            imageUrl: idx === 0 
              ? 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&auto=format&fit=crop&q=80'
              : idx === 1 
              ? 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=600&auto=format&fit=crop&q=80'
              : 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=600&auto=format&fit=crop&q=80'
          }));

          const updatedProject: Project = {
            ...activeProject,
            title: `AI Video: ${prompt.slice(0, 25)}...`,
            description: prompt,
            updatedAt: Date.now(),
            duration: duration,
            scenes: newScenes,
            settings: {
              ...activeProject.settings,
              aspectRatio,
              resolution
            }
          };

          onUpdateProject(updatedProject);
          setSuccessMessage('AI Video generated successfully! Loaded into Storyboard and Video Editor.');
        }
      }, 2500);
    } catch (e: any) {
      setIsGenerating(false);
      setGenerationLogs(prev => [...prev, `Error: ${e.message || 'Generation failed'}`]);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-20 lg:pb-8">
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-violet-500/20 text-violet-300 border border-violet-500/30">AI Power Module</span>
          </div>
          <h2 className="text-2xl font-extrabold text-white tracking-tight">AI Text to Video Generator</h2>
          <p className="text-slate-400 text-xs sm:text-sm">Transform detailed text descriptions into professional multi-scene video productions.</p>
        </div>
      </div>

      {successMessage && (
        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 flex items-center justify-between text-sm">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            <span>{successMessage}</span>
          </div>
          <button
            onClick={() => onNavigate('editor')}
            className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg font-medium text-xs shadow"
          >
            Open in Editor →
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Main Prompt Form */}
        <div className="md:col-span-2 space-y-5 bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-semibold text-slate-200">Video Description / Prompt</label>
              <button
                onClick={handleEnhancePrompt}
                className="flex items-center gap-1.5 text-xs text-violet-400 hover:text-violet-300 font-medium"
              >
                <Wand2 className="w-3.5 h-3.5" />
                <span>AI Enhance Prompt</span>
              </button>
            </div>
            <textarea
              rows={4}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe your video in detail (e.g., Cinematic commercial for futuristic electric car...)"
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-violet-500 resize-none"
            />
          </div>

          {/* Style Selector */}
          <div>
            <label className="block text-sm font-semibold text-slate-200 mb-2">Video Style</label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {styles.map((s) => (
                <button
                  key={s}
                  onClick={() => setStyle(s)}
                  className={`px-3 py-2 rounded-xl text-xs font-medium border text-left transition-all ${
                    style === s
                      ? 'bg-violet-600/20 border-violet-500 text-violet-300 shadow-sm shadow-violet-500/20'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Camera Motion & Lighting */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Camera Motion</label>
              <select
                value={cameraMotion}
                onChange={(e) => setCameraMotion(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-violet-500"
              >
                <option>Dynamic Tracking Shot</option>
                <option>Cinematic Zoom In</option>
                <option>Pan Left to Right</option>
                <option>Drone Aerial Flyover</option>
                <option>Macro Close-Up Orbit</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Lighting & Tone</label>
              <select
                value={lighting}
                onChange={(e) => setLighting(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-violet-500"
              >
                <option>Neon & Dramatic Rim Light</option>
                <option>Golden Hour Warm Sunlight</option>
                <option>Cyberpunk High Contrast</option>
                <option>Studio Softbox Commercial</option>
                <option>Moody Noir Shadows</option>
              </select>
            </div>
          </div>
        </div>

        {/* Sidebar Parameters */}
        <div className="space-y-5 bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <h3 className="font-bold text-white text-sm flex items-center gap-2">
            <Sliders className="w-4 h-4 text-violet-400" />
            <span>Output Settings</span>
          </h3>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">Aspect Ratio</label>
            <div className="grid grid-cols-2 gap-2">
              {aspectRatios.map((ar) => (
                <button
                  key={ar}
                  onClick={() => setAspectRatio(ar)}
                  className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all ${
                    aspectRatio === ar
                      ? 'bg-violet-600 border-violet-500 text-white'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  {ar}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">Resolution</label>
            <div className="grid grid-cols-3 gap-2">
              {resolutions.map((res) => (
                <button
                  key={res}
                  onClick={() => setResolution(res)}
                  className={`py-2 px-2 rounded-xl text-xs font-bold border transition-all ${
                    resolution === res
                      ? 'bg-violet-600 border-violet-500 text-white'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  {res}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">Duration: {duration}s</label>
            <input
              type="range"
              min="5"
              max="60"
              step="5"
              value={duration}
              onChange={(e) => setDuration(Number(e.target.value))}
              className="w-full accent-violet-500 bg-slate-950 rounded-lg cursor-pointer"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">Scenes Count: {scenesCount}</label>
            <input
              type="range"
              min="1"
              max="6"
              step="1"
              value={scenesCount}
              onChange={(e) => setScenesCount(Number(e.target.value))}
              className="w-full accent-violet-500 bg-slate-950 rounded-lg cursor-pointer"
            />
          </div>

          <button
            onClick={handleGenerate}
            disabled={isGenerating}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-bold text-sm shadow-lg shadow-indigo-500/25 flex items-center justify-center gap-2 transition-all disabled:opacity-50"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Generating AI Video...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                <span>Generate AI Video</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Generation Console Logs */}
      {isGenerating && (
        <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5 space-y-2 font-mono text-xs text-slate-300">
          <div className="flex items-center gap-2 text-violet-400 font-bold mb-3">
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>AI Provider Pipeline Executing...</span>
          </div>
          {generationLogs.map((log, idx) => (
            <div key={idx} className="flex items-center gap-2 text-slate-400">
              <span className="text-violet-500">›</span>
              <span>{log}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
