import React, { useState } from 'react';
import { Mic, Play, Sparkles, Volume2, CheckCircle2, Loader2, Download } from 'lucide-react';
import { Project, TimelineClip } from '../types';

interface VoiceStudioViewProps {
  activeProject: Project;
  onUpdateProject: (proj: Project) => void;
}

export const VoiceStudioView: React.FC<VoiceStudioViewProps> = ({
  activeProject,
  onUpdateProject
}) => {
  const [text, setText] = useState('ยินดีต้อนรับสู่ SHORT VIDEO STUDIO 360 แพลตฟอร์มสร้างวิดีโอสั้นด้วย AI ระดับมืออาชีพ');
  const [voiceModel, setVoiceModel] = useState('th-TH-Neural-Female-1');
  const [speakingRate, setSpeakingRate] = useState(1.0);
  const [pitch, setPitch] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);
  const [success, setSuccess] = useState(false);

  const voices = [
    { id: 'th-TH-Neural-Female-1', name: 'AI Nicha (Thai Female - Professional)', gender: 'Female' },
    { id: 'th-TH-Neural-Male-1', name: 'AI Arthit (Thai Male - Energetic)', gender: 'Male' },
    { id: 'en-US-Neural-Female-1', name: 'AI Jessica (English US - Commercial)', gender: 'Female' },
    { id: 'en-US-Neural-Male-1', name: 'AI Marcus (English US - Cinematic)', gender: 'Male' },
  ];

  const handleGenerateVoice = () => {
    if (!text.trim()) return;
    setIsGenerating(true);
    setSuccess(false);

    // Use Web Speech Synthesis API for real preview if supported
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = speakingRate;
      utterance.pitch = 1.0 + (pitch / 10);
      utterance.lang = voiceModel.startsWith('th') ? 'th-TH' : 'en-US';
      window.speechSynthesis.speak(utterance);
    }

    setTimeout(() => {
      setIsGenerating(false);
      setSuccess(true);

      const newVoiceClip: TimelineClip = {
        id: `voice_${Date.now()}`,
        trackId: 'voice',
        title: `Voiceover: ${text.slice(0, 20)}...`,
        startTime: 0,
        duration: Math.max(3, Math.round(text.length / 8)),
        sourceUrl: 'generated_voice_audio'
      };

      const updatedTracks = {
        ...activeProject.tracks,
        voice: [...(activeProject.tracks.voice || []), newVoiceClip]
      };

      onUpdateProject({
        ...activeProject,
        tracks: updatedTracks,
        updatedAt: Date.now()
      });
    }, 1500);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-20 lg:pb-8">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-rose-500/20 text-rose-300 border border-rose-500/30">AI Text to Speech</span>
        </div>
        <h2 className="text-2xl font-extrabold text-white tracking-tight">AI Voice Studio</h2>
        <p className="text-slate-400 text-xs sm:text-sm">Generate professional voiceover narration in Thai and English with studio-grade neural voices.</p>
      </div>

      {success && (
        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 flex items-center gap-2 text-sm">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <span>AI voiceover successfully generated and added to timeline Voice track!</span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-5 bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <div>
            <label className="block text-sm font-semibold text-slate-200 mb-2">Voiceover Script</label>
            <textarea
              rows={5}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Enter script for AI voiceover..."
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-rose-500 resize-none"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-200 mb-2">Select Neural Voice</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {voices.map((v) => (
                <button
                  key={v.id}
                  onClick={() => setVoiceModel(v.id)}
                  className={`p-3 rounded-xl text-left border transition-all flex items-center justify-between ${
                    voiceModel === v.id
                      ? 'bg-rose-600/20 border-rose-500 text-rose-300 shadow'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <div>
                    <div className="font-bold text-xs text-white">{v.name}</div>
                    <div className="text-[10px] text-slate-400">{v.gender}</div>
                  </div>
                  <Mic className="w-4 h-4 text-rose-400" />
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-5 bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="font-bold text-white text-sm">Voice Parameters</h3>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Speaking Rate: {speakingRate}x</label>
              <input
                type="range"
                min="0.75"
                max="1.5"
                step="0.05"
                value={speakingRate}
                onChange={(e) => setSpeakingRate(Number(e.target.value))}
                className="w-full accent-rose-500 bg-slate-950 rounded cursor-pointer"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Pitch: {pitch}</label>
              <input
                type="range"
                min="-5"
                max="5"
                step="1"
                value={pitch}
                onChange={(e) => setPitch(Number(e.target.value))}
                className="w-full accent-rose-500 bg-slate-950 rounded cursor-pointer"
              />
            </div>
          </div>

          <button
            onClick={handleGenerateVoice}
            disabled={isGenerating}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-500 hover:to-pink-500 text-white font-bold text-sm shadow-lg shadow-rose-500/25 flex items-center justify-center gap-2 transition-all disabled:opacity-50 mt-6"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Synthesizing Voice...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                <span>Generate Voiceover</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
