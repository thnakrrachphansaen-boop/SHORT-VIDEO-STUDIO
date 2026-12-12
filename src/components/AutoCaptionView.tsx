import React, { useState } from 'react';
import { FileText, Sparkles, CheckCircle2, Download, Sliders, Type } from 'lucide-react';
import { Project, TimelineClip } from '../types';

interface AutoCaptionViewProps {
  activeProject: Project;
  onUpdateProject: (proj: Project) => void;
}

export const AutoCaptionView: React.FC<AutoCaptionViewProps> = ({
  activeProject,
  onUpdateProject
}) => {
  const [fontSize, setFontSize] = useState(26);
  const [fontColor, setFontColor] = useState('#ffffff');
  const [bgColor, setBgColor] = useState('rgba(0,0,0,0.6)');
  const [position, setPosition] = useState<'top' | 'middle' | 'bottom'>('bottom');
  const [animation, setAnimation] = useState<'none' | 'karaoke' | 'fade' | 'bounce'>('karaoke');
  const [success, setSuccess] = useState(false);

  const handleGenerateCaptions = () => {
    setSuccess(true);
    const newCaptionClip: TimelineClip = {
      id: `cap_${Date.now()}`,
      trackId: 'text',
      title: 'Auto Subtitles Karaoke',
      startTime: 0,
      duration: activeProject.duration || 15,
      content: '⚡ SHORT VIDEO STUDIO 360 - AI Auto Subtitles',
      textStyle: {
        font: 'Inter',
        size: fontSize,
        color: fontColor,
        backgroundColor: bgColor,
        position,
        animation
      }
    };

    const updatedTracks = {
      ...activeProject.tracks,
      text: [...(activeProject.tracks.text || []), newCaptionClip]
    };

    onUpdateProject({
      ...activeProject,
      tracks: updatedTracks,
      updatedAt: Date.now()
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-20 lg:pb-8">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-purple-500/20 text-purple-300 border border-purple-500/30">Speech to Subtitles</span>
        </div>
        <h2 className="text-2xl font-extrabold text-white tracking-tight">Auto Caption & Subtitle Studio</h2>
        <p className="text-slate-400 text-xs sm:text-sm">Automatically generate synchronized subtitles with karaoke highlights and customizable cinematic styles.</p>
      </div>

      {success && (
        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 flex items-center gap-2 text-sm">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <span>Auto captions successfully generated and added to Timeline Text track!</span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Subtitle Style Preview & Settings */}
        <div className="space-y-4 bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <h3 className="font-bold text-white text-sm">Subtitle Styling</h3>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Font Size: {fontSize}px</label>
            <input
              type="range"
              min="16"
              max="48"
              value={fontSize}
              onChange={(e) => setFontSize(Number(e.target.value))}
              className="w-full accent-purple-500 bg-slate-950 rounded cursor-pointer"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Text Color</label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={fontColor}
                  onChange={(e) => setFontColor(e.target.value)}
                  className="w-10 h-10 rounded-lg bg-slate-950 border border-slate-800 cursor-pointer"
                />
                <span className="text-xs text-slate-300 font-mono">{fontColor}</span>
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Display Position</label>
              <select
                value={position}
                onChange={(e) => setPosition(e.target.value as any)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-purple-500"
              >
                <option value="bottom">Bottom Screen</option>
                <option value="middle">Middle Center</option>
                <option value="top">Top Header</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Highlight Animation Style</label>
            <select
              value={animation}
              onChange={(e) => setAnimation(e.target.value as any)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-purple-500"
            >
              <option value="karaoke">Karaoke Word-by-Word Highlight</option>
              <option value="fade">Smooth Fade In</option>
              <option value="bounce">Dynamic Pop & Bounce</option>
              <option value="none">Static Subtitle</option>
            </select>
          </div>
        </div>

        {/* Live Preview Box */}
        <div className="space-y-4 bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-white text-sm mb-3">Live Subtitle Preview</h3>
            <div className="aspect-[9/16] max-h-[320px] bg-slate-950 rounded-xl border border-slate-800 relative flex items-center justify-center p-6 text-center overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
              <div 
                className="relative z-10 font-bold px-4 py-2 rounded-xl backdrop-blur-sm shadow-xl"
                style={{ 
                  fontSize: `${fontSize}px`, 
                  color: fontColor, 
                  backgroundColor: bgColor 
                }}
              >
                ⚡ SHORT VIDEO STUDIO 360
              </div>
            </div>
          </div>

          <button
            onClick={handleGenerateCaptions}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 text-white font-bold text-sm shadow-lg shadow-purple-500/25 flex items-center justify-center gap-2 transition-all mt-4"
          >
            <Sparkles className="w-5 h-5" />
            <span>Generate & Embed Auto Captions</span>
          </button>
        </div>
      </div>
    </div>
  );
};
