import React, { useState } from 'react';
import { Sparkles, Wand2, CheckCircle2, Copy, Flame, Film } from 'lucide-react';
import { Project, Scene } from '../types';

interface ViralHookViewProps {
  activeProject: Project;
  onUpdateProject: (proj: Project) => void;
  onNavigate: (view: any) => void;
}

export const ViralHookView: React.FC<ViralHookViewProps> = ({
  activeProject,
  onUpdateProject,
  onNavigate
}) => {
  const [topic, setTopic] = useState('เทคนิคประหยัดเงินเดือนละ 10,000 บาทสำหรับคนรุ่นใหม่');
  const [hookStyle, setHookStyle] = useState('ความอยากรู้อยากเห็น (Curiosity Gap)');
  const [generatedScript, setGeneratedScript] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const hookStyles = [
    'ความอยากรู้อยากเห็น (Curiosity Gap)',
    'กระตุ้นปัญหาและความเจ็บปวด (Pain Point)',
    'สถิติที่น่าตกใจ (Shocking Stat)',
    'คำถามชวนคิด (Provocative Question)'
  ];

  const handleGenerateHook = () => {
    const script = `🔥 [Hook 3 วินาทีแรก]: "ถ้าคุณยังทำสิ่งนี้อยู่ เงินเก็บคุณจะหมดบัญชีภายใน 1 ปี!"
🎬 [ฉากที่ 1]: ภาพโคลสอัปหน้าจอสมาร์ตโฟนแสดงยอดเงินลดลง พร้อมเสียงแจ้งเตือน
🎙️ [สคริปต์บรรยาย]: คนส่วนใหญ่ไม่รู้ว่าข้อผิดพลาดทางการเงินข้อนี้กำลังสูญเงินฟรีเดือนละหลายพันบาท
🎬 [ฉากที่ 2]: เผยเคล็ดลับ 3 ข้อในการจัดสรรงบการเงินแบบอัจฉริยะ
🎙️ [สคริปต์บรรยาย]: วันนี้เรามีทางแก้ที่จะช่วยให้คุณมีเงินเก็บเพิ่มขึ้นทันที 10,000 บาทต่อเดือน
🎬 [ฉากที่ 3]: ฉากสรุปและปุ่มติดตาม
🎙️ [สคริปต์บรรยาย]: กดติดตามช่องของเราไว้เพื่อไม่พลาดเทคนิคดีๆ แบบนี้ทุกวัน!`;

    setGeneratedScript(script);
  };

  const handleCopy = () => {
    if (generatedScript) {
      navigator.clipboard.writeText(generatedScript);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-20 lg:pb-8">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/30">TikTok & Reels Viral</span>
        </div>
        <h2 className="text-2xl font-extrabold text-white tracking-tight">AI Viral Hook & Script Generator</h2>
        <p className="text-slate-400 text-xs sm:text-sm">สร้างประโยคเปิดคลิป (Hook 3 วินาทีแรก) และสคริปต์วิดีโอสั้นให้ดึงดูดผู้ชมบน TikTok และ Reels สูงสุด</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4 bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">หัวข้อหรือไอเดียวิดีโอของคุณ</label>
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">สไตล์เปิดคลิป (Hook Style)</label>
            <select
              value={hookStyle}
              onChange={(e) => setHookStyle(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
            >
              {hookStyles.map((hs, i) => (
                <option key={i} value={hs}>{hs}</option>
              ))}
            </select>
          </div>

          <button
            onClick={handleGenerateHook}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-white font-bold text-sm shadow-lg shadow-amber-500/25 flex items-center justify-center gap-2 transition-all mt-4"
          >
            <Flame className="w-5 h-5" />
            <span>สร้าง Viral Hook & Script</span>
          </button>
        </div>

        <div className="space-y-4 bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-white text-sm">ผลลัพธ์สคริปต์ไวรัล</h3>
              {generatedScript && (
                <button
                  onClick={handleCopy}
                  className="px-3 py-1 bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-amber-300 rounded-lg flex items-center gap-1"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>{copied ? 'คัดลอกแล้ว' : 'คัดลอก'}</span>
                </button>
              )}
            </div>

            <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 h-64 overflow-y-auto text-xs font-mono text-slate-300 whitespace-pre-wrap leading-relaxed">
              {generatedScript || 'คลิกปุ่ม "สร้าง Viral Hook & Script" เพื่อให้ AI ออกแบบบทพูดและโครงเรื่องดึงดูดผู้ชม...'}
            </div>
          </div>

          <button
            onClick={() => onNavigate('editor')}
            className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs border border-slate-700 flex items-center justify-center gap-2"
          >
            <Film className="w-4 h-4 text-amber-400" />
            <span>นำไปใช้ในตัวตัดต่อวิดีโอ</span>
          </button>
        </div>
      </div>
    </div>
  );
};
