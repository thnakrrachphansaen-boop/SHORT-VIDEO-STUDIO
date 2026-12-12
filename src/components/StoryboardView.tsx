import React, { useState } from 'react';
import { Layers, Plus, Trash2, Edit3, ArrowUp, ArrowDown, Sparkles, CheckCircle2, Film } from 'lucide-react';
import { Project, Scene } from '../types';

interface StoryboardViewProps {
  activeProject: Project;
  onUpdateProject: (proj: Project) => void;
  onNavigate: (view: any) => void;
}

export const StoryboardView: React.FC<StoryboardViewProps> = ({
  activeProject,
  onUpdateProject,
  onNavigate
}) => {
  const [scenes, setScenes] = useState<Scene[]>(activeProject.scenes || []);
  const [editingSceneId, setEditingSceneId] = useState<string | null>(null);

  const handleUpdateScene = (id: string, updates: Partial<Scene>) => {
    const updated = scenes.map(s => s.id === id ? { ...s, ...updates } : s);
    setScenes(updated);
    onUpdateProject({ ...activeProject, scenes: updated, updatedAt: Date.now() });
  };

  const handleAddScene = () => {
    const newScene: Scene = {
      id: `sc_${Date.now()}`,
      title: `Scene ${scenes.length + 1}`,
      narration: 'New scene narration and voiceover.',
      visualPrompt: 'Cinematic wide shot, professional 4k lighting',
      duration: 5,
      imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80'
    };
    const updated = [...scenes, newScene];
    setScenes(updated);
    onUpdateProject({ ...activeProject, scenes: updated, duration: updated.reduce((acc, s) => acc + s.duration, 0) });
  };

  const handleDeleteScene = (id: string) => {
    if (scenes.length <= 1) return;
    const updated = scenes.filter(s => s.id !== id);
    setScenes(updated);
    onUpdateProject({ ...activeProject, scenes: updated, duration: updated.reduce((acc, s) => acc + s.duration, 0) });
  };

  const handleMoveScene = (index: number, direction: 'up' | 'down') => {
    if ((direction === 'up' && index === 0) || (direction === 'down' && index === scenes.length - 1)) return;
    const targetIdx = direction === 'up' ? index - 1 : index + 1;
    const updated = [...scenes];
    const temp = updated[index];
    updated[index] = updated[targetIdx];
    updated[targetIdx] = temp;
    setScenes(updated);
    onUpdateProject({ ...activeProject, scenes: updated });
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-20 lg:pb-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">Multi-Scene Director</span>
          </div>
          <h2 className="text-2xl font-extrabold text-white tracking-tight">AI Storyboard Planner</h2>
          <p className="text-slate-400 text-xs sm:text-sm">Manage character and style consistency across continuous scenes with unified AI scripts.</p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleAddScene}
            className="flex items-center gap-2 px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-medium text-xs border border-slate-700 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Add Scene</span>
          </button>
          <button
            onClick={() => onNavigate('editor')}
            className="flex items-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-semibold text-xs shadow-lg shadow-emerald-500/20 transition-all"
          >
            <Film className="w-4 h-4" />
            <span>Open in Timeline Editor →</span>
          </button>
        </div>
      </div>

      {/* Storyboard Scenes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {scenes.map((scene, idx) => (
          <div key={scene.id} className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden flex flex-col justify-between shadow-md">
            <div>
              <div className="aspect-video relative bg-slate-950 overflow-hidden">
                {scene.imageUrl ? (
                  <img src={scene.imageUrl} alt={scene.title} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-slate-600 font-mono text-xs">No Image</div>
                )}
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-black/70 backdrop-blur-md text-[11px] font-bold text-white border border-white/10">
                  Scene {idx + 1}
                </div>
                <div className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-emerald-500/80 backdrop-blur-md text-[11px] font-bold text-white">
                  {scene.duration}s
                </div>
              </div>

              <div className="p-4 space-y-3">
                <input
                  type="text"
                  value={scene.title}
                  onChange={(e) => handleUpdateScene(scene.id, { title: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs font-bold text-white focus:outline-none focus:border-emerald-500"
                />

                <div>
                  <span className="block text-[10px] font-semibold text-slate-400 uppercase mb-1">Voiceover Narration</span>
                  <textarea
                    rows={2}
                    value={scene.narration}
                    onChange={(e) => handleUpdateScene(scene.id, { narration: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs text-slate-300 focus:outline-none focus:border-emerald-500 resize-none"
                  />
                </div>

                <div>
                  <span className="block text-[10px] font-semibold text-slate-400 uppercase mb-1">AI Visual Prompt</span>
                  <input
                    type="text"
                    value={scene.visualPrompt}
                    onChange={(e) => handleUpdateScene(scene.id, { visualPrompt: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-[11px] text-slate-300 focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>
            </div>

            <div className="px-4 py-3 bg-slate-950/60 border-t border-slate-800 flex items-center justify-between text-xs">
              <div className="flex items-center gap-1">
                <button
                  onClick={() => handleMoveScene(idx, 'up')}
                  disabled={idx === 0}
                  className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 disabled:opacity-40"
                  title="Move Up"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => handleMoveScene(idx, 'down')}
                  disabled={idx === scenes.length - 1}
                  className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 disabled:opacity-40"
                  title="Move Down"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-[11px] text-slate-400">Duration:</span>
                <input
                  type="number"
                  min="2"
                  max="30"
                  value={scene.duration}
                  onChange={(e) => handleUpdateScene(scene.id, { duration: Number(e.target.value) })}
                  className="w-12 bg-slate-900 border border-slate-800 rounded px-1.5 py-0.5 text-center text-white text-xs"
                />
                <button
                  onClick={() => handleDeleteScene(scene.id)}
                  disabled={scenes.length <= 1}
                  className="p-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 disabled:opacity-40"
                  title="Delete Scene"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
