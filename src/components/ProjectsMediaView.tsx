import React, { useState } from 'react';
import { FolderKanban, Plus, Trash2, Film, Clock, Search, Play, Image as ImageIcon } from 'lucide-react';
import { Project, MediaItem, ViewMode } from '../types';
import { storageService } from '../services/storageService';

interface ProjectsMediaViewProps {
  projects: Project[];
  activeProject: Project;
  onSelectProject: (proj: Project) => void;
  onCreateProject: () => void;
  onNavigate: (view: ViewMode) => void;
}

export const ProjectsMediaView: React.FC<ProjectsMediaViewProps> = ({
  projects,
  activeProject,
  onSelectProject,
  onCreateProject,
  onNavigate
}) => {
  const [activeTab, setActiveTab] = useState<'projects' | 'media'>('projects');
  const [searchQuery, setSearchQuery] = useState('');
  const mediaLibrary = storageService.getMediaLibrary();

  const filteredProjects = projects.filter(p => p.title.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-20 lg:pb-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-violet-500/20 text-violet-300 border border-violet-500/30">Local Storage & Cloud Sync</span>
          </div>
          <h2 className="text-2xl font-extrabold text-white tracking-tight">My Projects & Media Library</h2>
          <p className="text-slate-400 text-xs sm:text-sm">Manage your video projects, scenes, and media assets with auto-save persistence.</p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onCreateProject}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-bold text-xs shadow-md shadow-indigo-500/25"
          >
            <Plus className="w-4 h-4" />
            <span>New Project</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
        <button
          onClick={() => setActiveTab('projects')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'projects'
              ? 'bg-violet-600/20 border border-violet-500/50 text-violet-300'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          Projects ({projects.length})
        </button>
        <button
          onClick={() => setActiveTab('media')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'media'
              ? 'bg-violet-600/20 border border-violet-500/50 text-violet-300'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          Media Library ({mediaLibrary.length})
        </button>
      </div>

      {activeTab === 'projects' && (
        <div className="space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
            <input
              type="text"
              placeholder="Search projects..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white focus:outline-none focus:border-violet-500"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredProjects.map((proj) => {
              const isSelected = activeProject.id === proj.id;
              return (
                <div
                  key={proj.id}
                  className={`group bg-slate-900 border rounded-2xl p-4 flex gap-4 items-center transition-all ${
                    isSelected ? 'border-violet-500 shadow-md shadow-violet-500/10' : 'border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div
                    onClick={() => {
                      onSelectProject(proj);
                      onNavigate('editor');
                    }}
                    className="w-24 h-24 rounded-xl overflow-hidden bg-slate-950 shrink-0 relative cursor-pointer"
                  >
                    {proj.thumbnail ? (
                      <img src={proj.thumbnail} alt={proj.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-600">
                        <Film className="w-8 h-8" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Play className="w-7 h-7 text-white fill-white" />
                    </div>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-violet-500/20 text-violet-300 uppercase">
                        {proj.settings?.aspectRatio || '9:16'}
                      </span>
                      <span className="text-xs text-slate-400 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {proj.duration}s
                      </span>
                    </div>
                    <h4
                      onClick={() => {
                        onSelectProject(proj);
                        onNavigate('editor');
                      }}
                      className="font-bold text-white text-sm truncate mb-1 cursor-pointer hover:text-violet-300"
                    >
                      {proj.title}
                    </h4>
                    <p className="text-xs text-slate-400 line-clamp-1 mb-2">{proj.description}</p>
                    <div className="flex items-center justify-between text-[11px] text-slate-500">
                      <span>{proj.scenes?.length || 0} Scenes</span>
                      <button
                        onClick={() => {
                          onSelectProject(proj);
                          onNavigate('editor');
                        }}
                        className="text-violet-400 font-semibold hover:underline"
                      >
                        Open Editor →
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {activeTab === 'media' && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {mediaLibrary.map((item) => (
            <div key={item.id} className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden p-3 space-y-2">
              <div className="aspect-square rounded-xl overflow-hidden bg-slate-950 relative">
                <img src={item.url} alt={item.name} className="w-full h-full object-cover" />
                <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/70 text-[10px] font-bold text-white uppercase">
                  {item.type}
                </div>
              </div>
              <h4 className="font-bold text-white text-xs truncate">{item.name}</h4>
              <p className="text-[10px] text-slate-500">Added {new Date(item.createdAt).toLocaleDateString()}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
