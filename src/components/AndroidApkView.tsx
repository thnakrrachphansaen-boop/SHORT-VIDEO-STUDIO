import React, { useState } from 'react';
import { Smartphone, Download, CheckCircle2, Terminal, Code, Cpu, ShieldCheck } from 'lucide-react';

export const AndroidApkView: React.FC = () => {
  const [packageName, setPackageName] = useState('com.shortvideostudio360.app');
  const [appName, setAppName] = useState('Short Video Studio 360');
  const [copied, setCopied] = useState(false);

  const buildCommands = `npm run build
npx cap init
npx cap add android
npx cap sync android
npx cap open android`;

  const handleCopyCommands = () => {
    navigator.clipboard.writeText(buildCommands);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-20 lg:pb-8">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">Capacitor Android APK</span>
        </div>
        <h2 className="text-2xl font-extrabold text-white tracking-tight">Android APK & Mobile App Packaging</h2>
        <p className="text-slate-400 text-xs sm:text-sm">Configure and compile SHORT VIDEO STUDIO 360 into a native Android APK using Capacitor and Android Studio.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Configuration */}
        <div className="space-y-4 bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <h3 className="font-bold text-white text-sm flex items-center gap-2">
            <Smartphone className="w-4 h-4 text-emerald-400" />
            <span>App Package Settings</span>
          </h3>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">App Name</label>
            <input
              type="text"
              value={appName}
              onChange={(e) => setAppName(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Android Package ID</label>
            <input
              type="text"
              value={packageName}
              onChange={(e) => setPackageName(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white font-mono focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-xs text-emerald-300 space-y-1">
            <div className="font-bold flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Mobile-First Optimized</span>
            </div>
            <p className="text-[11px] text-slate-300">Fully responsive touch gestures, bottom navigation bar, and hardware acceleration support for Android smartphones and tablets.</p>
          </div>
        </div>

        {/* Build Commands & Instructions */}
        <div className="space-y-4 bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-white text-sm flex items-center gap-2">
                <Terminal className="w-4 h-4 text-emerald-400" />
                <span>Android APK Build Commands</span>
              </h3>
              <button
                onClick={handleCopyCommands}
                className="px-3 py-1 bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-emerald-300 rounded-lg border border-slate-700 transition-all"
              >
                {copied ? 'Copied!' : 'Copy Commands'}
              </button>
            </div>

            <pre className="bg-slate-950 border border-slate-800 p-3 rounded-xl text-[11px] font-mono text-cyan-400 overflow-x-auto">
              {buildCommands}
            </pre>

            <ol className="text-xs text-slate-300 space-y-1 list-decimal list-inside pl-1">
              <li>Run `npm run build` to compile web assets.</li>
              <li>Initialize Capacitor with `npx cap init`.</li>
              <li>Add Android platform with `npx cap add android`.</li>
              <li>Open Android Studio with `npx cap open android` and build APK.</li>
            </ol>
          </div>

          <a
            href="https://capacitorjs.com/docs/android"
            target="_blank"
            rel="noreferrer"
            className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs text-center shadow-lg shadow-emerald-500/25 transition-all block mt-4"
          >
            Capacitor Android Docs →
          </a>
        </div>
      </div>
    </div>
  );
};
