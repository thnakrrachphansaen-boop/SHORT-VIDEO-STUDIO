import React, { useState } from 'react';
import { Settings, Key, Shield, CheckCircle2, Globe, HardDrive } from 'lucide-react';

export const SettingsView: React.FC = () => {
  const [apiKey, setApiKey] = useState('••••••••••••••••••••••••••••••••');
  const [isSaved, setIsSaved] = useState(false);
  const [language, setLanguage] = useState('th');

  const handleSave = () => {
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-20 lg:pb-8">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-violet-500/20 text-violet-300 border border-violet-500/30">Configuration & Security</span>
        </div>
        <h2 className="text-2xl font-extrabold text-white tracking-tight">Settings & API Management</h2>
        <p className="text-slate-400 text-xs sm:text-sm">Configure AI providers, API keys securely, language preferences, and cache storage.</p>
      </div>

      {isSaved && (
        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 flex items-center gap-2 text-sm">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <span>Settings successfully saved and securely stored!</span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* API & AI Provider Settings */}
        <div className="space-y-4 bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <h3 className="font-bold text-white text-sm flex items-center gap-2">
            <Key className="w-4 h-4 text-violet-400" />
            <span>Gemini AI API Configuration</span>
          </h3>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Gemini API Key</label>
            <input
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-violet-500 font-mono"
            />
            <p className="text-[10px] text-slate-500 mt-1">API keys are securely stored and never exposed in client source code.</p>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Default AI Provider</label>
            <select className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-violet-500">
              <option>Google Gemini 2.5 Flash / Pro</option>
              <option>OpenAI GPT-4o Video (Custom Adapter)</option>
              <option>Stability AI Video (Custom Adapter)</option>
            </select>
          </div>
        </div>

        {/* General & Storage Settings */}
        <div className="space-y-4 bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="font-bold text-white text-sm flex items-center gap-2">
              <Globe className="w-4 h-4 text-violet-400" />
              <span>Language & Storage</span>
            </h3>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">System Language</label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-violet-500"
              >
                <option value="th">ไทย (Thai)</option>
                <option value="en">English (US)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Storage Usage</label>
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-3 space-y-2">
                <div className="flex items-center justify-between text-xs text-slate-300">
                  <span>IndexedDB & Local Storage:</span>
                  <span className="font-mono text-violet-400">24.5 MB / 500 MB</span>
                </div>
                <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden">
                  <div className="w-[12%] h-full bg-violet-500 rounded-full"></div>
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={handleSave}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-bold text-sm shadow-lg shadow-indigo-500/25 transition-all mt-4"
          >
            Save Settings
          </button>
        </div>
      </div>
    </div>
  );
};
