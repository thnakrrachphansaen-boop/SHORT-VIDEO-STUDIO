import React from 'react';
import { Sparkles, ArrowRight, Play, Film } from 'lucide-react';
import { AdTemplate, Project, ViewMode } from '../types';
import { adTemplates } from '../services/templatesData';

interface TemplateStudioViewProps {
  onSelectTemplate: (template: AdTemplate) => void;
  onNavigate: (view: ViewMode) => void;
}

export const TemplateStudioView: React.FC<TemplateStudioViewProps> = ({
  onSelectTemplate,
  onNavigate
}) => {
  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-20 lg:pb-8">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">Commercial Suites</span>
        </div>
        <h2 className="text-2xl font-extrabold text-white tracking-tight">Advertisement Template Studio</h2>
        <p className="text-slate-400 text-xs sm:text-sm">Choose from high-converting commercial templates for product promos, cafes, fashion lookbooks, and fitness.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {adTemplates.map((tpl) => (
          <div key={tpl.id} className="group bg-slate-900 border border-slate-800 hover:border-indigo-500/50 rounded-2xl overflow-hidden flex flex-col justify-between shadow-lg transition-all">
            <div>
              <div className="aspect-video relative overflow-hidden bg-slate-950">
                <img src={tpl.thumbnail} alt={tpl.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
                <div className="absolute top-3 left-3 px-3 py-1 rounded-lg bg-indigo-600/90 text-[11px] font-bold text-white shadow">
                  {tpl.category}
                </div>
                <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-black/70 backdrop-blur-md text-[11px] font-semibold text-white">
                  {tpl.scenesCount} Scenes
                </div>
              </div>

              <div className="p-5 space-y-2">
                <h3 className="text-lg font-bold text-white group-hover:text-indigo-300 transition-colors">{tpl.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{tpl.description}</p>
              </div>
            </div>

            <div className="px-5 py-4 bg-slate-950/80 border-t border-slate-800 flex items-center justify-between">
              <span className="text-xs text-slate-400 font-mono">Style: {tpl.defaultStyle}</span>
              <button
                onClick={() => {
                  onSelectTemplate(tpl);
                  onNavigate('editor');
                }}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-bold text-xs shadow-md shadow-indigo-500/25 transition-all transform active:scale-95"
              >
                <span>Use Template</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
