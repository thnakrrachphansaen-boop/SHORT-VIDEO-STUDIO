import React, { useState } from 'react';
import { Download, Sparkles, CheckCircle2, Loader2, Film, RefreshCw, XCircle } from 'lucide-react';
import { Project, Resolution, AspectRatio, ExportJob } from '../types';
import { storageService } from '../services/storageService';

interface ExportCenterViewProps {
  activeProject: Project;
}

export const ExportCenterView: React.FC<ExportCenterViewProps> = ({ activeProject }) => {
  const [resolution, setResolution] = useState<Resolution>(activeProject.settings?.resolution || '1080p');
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>(activeProject.settings?.aspectRatio || '9:16');
  const [format, setFormat] = useState<'MP4' | 'WebM'>('MP4');
  const [isExporting, setIsExporting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [exportComplete, setExportComplete] = useState(false);

  const jobs = storageService.getExportJobs();

  const handleStartExport = () => {
    setIsExporting(true);
    setProgress(0);
    setExportComplete(false);

    const newJob: ExportJob = {
      id: `job_${Date.now()}`,
      projectId: activeProject.id,
      projectTitle: activeProject.title,
      status: 'processing',
      progress: 0,
      resolution,
      format,
      aspectRatio,
      createdAt: Date.now()
    };
    storageService.addExportJob(newJob);

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsExporting(false);
          setExportComplete(true);
          storageService.updateExportJob(newJob.id, {
            status: 'completed',
            progress: 100,
            downloadUrl: '#'
          });
          return 100;
        }
        const next = prev + 15;
        storageService.updateExportJob(newJob.id, { progress: Math.min(100, next) });
        return next;
      });
    }, 400);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-20 lg:pb-8">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">Video Render Engine</span>
        </div>
        <h2 className="text-2xl font-extrabold text-white tracking-tight">Export Center</h2>
        <p className="text-slate-400 text-xs sm:text-sm">Render and download your final video in MP4/WebM with 720p, 1080p, or 4K resolution.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Export Configuration */}
        <div className="space-y-4 bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <h3 className="font-bold text-white text-sm">Export Parameters</h3>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">Resolution</label>
            <div className="grid grid-cols-3 gap-2">
              {(['720p', '1080p', '4K'] as Resolution[]).map((res) => (
                <button
                  key={res}
                  onClick={() => setResolution(res)}
                  className={`py-2 px-2 rounded-xl text-xs font-bold border transition-all ${
                    resolution === res
                      ? 'bg-emerald-600 border-emerald-500 text-white'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  {res}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">Aspect Ratio</label>
            <div className="grid grid-cols-2 gap-2">
              {(['9:16', '16:9', '1:1', '4:5'] as AspectRatio[]).map((ar) => (
                <button
                  key={ar}
                  onClick={() => setAspectRatio(ar)}
                  className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all ${
                    aspectRatio === ar
                      ? 'bg-emerald-600 border-emerald-500 text-white'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  {ar}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">Container Format</label>
            <div className="grid grid-cols-2 gap-2">
              {(['MP4', 'WebM'] as ('MP4' | 'WebM')[]).map((fmt) => (
                <button
                  key={fmt}
                  onClick={() => setFormat(fmt)}
                  className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all ${
                    format === fmt
                      ? 'bg-emerald-600 border-emerald-500 text-white'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  {fmt} (H.264 / AAC)
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Render & Download Panel */}
        <div className="space-y-5 bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="font-bold text-white text-sm">Render Status</h3>
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">Project:</span>
                <span className="font-bold text-white truncate max-w-[200px]">{activeProject.title}</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">Settings:</span>
                <span className="font-mono text-emerald-400">{resolution} • {aspectRatio} • {format}</span>
              </div>

              {isExporting && (
                <div className="space-y-2 pt-2">
                  <div className="flex items-center justify-between text-xs text-slate-300">
                    <span className="flex items-center gap-1.5">
                      <Loader2 className="w-3.5 h-3.5 animate-spin text-emerald-400" />
                      <span>Rendering Video Frames...</span>
                    </span>
                    <span className="font-mono">{progress}%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 transition-all duration-300" style={{ width: `${progress}%` }}></div>
                  </div>
                </div>
              )}

              {exportComplete && (
                <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-emerald-300 flex items-center justify-between text-xs">
                  <span className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>Video Export Completed Successfully!</span>
                  </span>
                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      alert('Simulated Video Download started for ' + activeProject.title);
                    }}
                    className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg font-bold shadow"
                  >
                    Download File
                  </a>
                </div>
              )}
            </div>
          </div>

          <button
            onClick={handleStartExport}
            disabled={isExporting}
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-sm shadow-lg shadow-emerald-500/25 flex items-center justify-center gap-2 transition-all disabled:opacity-50"
          >
            {isExporting ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Rendering Video ({progress}%)...</span>
              </>
            ) : (
              <>
                <Download className="w-5 h-5" />
                <span>Start Video Export</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Export History */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3">
        <h3 className="font-bold text-white text-sm">Export History</h3>
        <div className="space-y-2">
          {jobs.map((job) => (
            <div key={job.id} className="bg-slate-950 border border-slate-800 rounded-xl p-3 flex items-center justify-between text-xs">
              <div className="flex items-center gap-3">
                <Film className="w-4 h-4 text-emerald-400" />
                <div>
                  <div className="font-bold text-white">{job.projectTitle}</div>
                  <div className="text-[10px] text-slate-500">{job.resolution} • {job.aspectRatio} • {job.format} • {new Date(job.createdAt).toLocaleTimeString()}</div>
                </div>
              </div>
              <div>
                {job.status === 'completed' && (
                  <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 font-semibold text-[10px]">Completed</span>
                )}
                {job.status === 'processing' && (
                  <span className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 font-semibold text-[10px]">Processing</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
