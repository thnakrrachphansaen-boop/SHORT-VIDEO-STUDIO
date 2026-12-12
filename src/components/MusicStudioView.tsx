import React, { useState } from 'react';
import { Music, Play, Plus, CheckCircle2, Volume2, Sliders } from 'lucide-react';
import { Project, TimelineClip } from '../types';

interface MusicStudioViewProps {
  activeProject: Project;
  onUpdateProject: (proj: Project) => void;
}

export const MusicStudioView: React.FC<MusicStudioViewProps> = ({
  activeProject,
  onUpdateProject
}) => {
  const [bgmVolume, setBgmVolume] = useState(0.8);
  const [ducking, setDucking] = useState(true);
  const [success, setSuccess] = useState(false);

  const tracksLibrary = [
    { id: 'm_1', title: 'Cyberpunk Electronic Beats', genre: 'Electronic / Upbeat', duration: '30s' },
    { id: 'm_2', title: 'Lofi Chillhop Acoustic', genre: 'Cozy / Relaxing', duration: '30s' },
    { id: 'm_3', title: 'Upbeat Corporate Commercial', genre: 'Inspiring / Modern', duration: '30s' },
    { id: 'm_4', title: 'Cinematic Epic Orchestral', genre: 'Dramatic / Cinematic', duration: '30s' },
  ];

  const handleAddMusic = (trackTitle: string) => {
    setSuccess(true);
    const newMusicClip: TimelineClip = {
      id: `music_${Date.now()}`,
      trackId: 'music',
      title: trackTitle,
      startTime: 0,
      duration: activeProject.duration || 15,
      volume: bgmVolume
    };

    const updatedTracks = {
      ...activeProject.tracks,
      music: [newMusicClip]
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
          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">Royalty-Free Audio</span>
        </div>
        <h2 className="text-2xl font-extrabold text-white tracking-tight">Music & Sound Studio</h2>
        <p className="text-slate-400 text-xs sm:text-sm">Add licensed background music, sound effects, volume ducking, and fade transitions.</p>
      </div>

      {success && (
        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 flex items-center gap-2 text-sm">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <span>Background music successfully added to Timeline Music track!</span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-3">
          <h3 className="font-bold text-white text-sm mb-2">Licensed Music Library</h3>
          <div className="space-y-3">
            {tracksLibrary.map((track) => (
              <div key={track.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex items-center justify-between hover:border-cyan-500/50 transition-all">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                    <Music className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm">{track.title}</h4>
                    <p className="text-xs text-slate-400">{track.genre} • {track.duration}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleAddMusic(track.title)}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs shadow-md shadow-cyan-500/20 transition-all"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add to Track</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-5 bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <h3 className="font-bold text-white text-sm flex items-center gap-2">
            <Sliders className="w-4 h-4 text-cyan-400" />
            <span>Audio Mixing</span>
          </h3>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">BGM Volume: {Math.round(bgmVolume * 100)}%</label>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={bgmVolume}
              onChange={(e) => setBgmVolume(Number(e.target.value))}
              className="w-full accent-cyan-500 bg-slate-950 rounded cursor-pointer"
            />
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-slate-800">
            <div>
              <div className="font-bold text-xs text-white">Audio Ducking</div>
              <div className="text-[10px] text-slate-400">Lower BGM automatically when voice speaks</div>
            </div>
            <input
              type="checkbox"
              checked={ducking}
              onChange={(e) => setDucking(e.target.checked)}
              className="w-4 h-4 accent-cyan-500 rounded cursor-pointer"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
