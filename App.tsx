import React, { useRef, useState } from 'react';
import { Download, Wallet, CalendarClock, AlertTriangle, Layers, ArrowRight, CheckCircle2 } from 'lucide-react';
import { InfoCard } from './components/InfoCard';
import { SectionData } from './types';

declare global {
  interface Window {
    html2canvas: any;
  }
}

const App: React.FC = () => {
  const posterRef = useRef<HTMLDivElement>(null);
  const [isExporting, setIsExporting] = useState(false);
  const [salesperson, setSalesperson] = useState('');
  const [phone, setPhone] = useState('');

  const sections: SectionData[] = [
    {
      id: 'features',
      title: '產品特色與亮點',
      subtitle: '為什麼選擇美股定期定額？',
      icon: CalendarClock,
      colorTheme: 'teal',
      points: [
        { label: '靈活投資日期', text: '每月 5、15、25日 (共三日) 申購，打造專屬節奏。' },
        { label: '小資族也能存', text: '支援零碎股，最小單位 0.00001 股，高價股輕鬆入手。' },
        { label: '全數位化體驗', text: '金證點APP一指約定、變更、終止 (無人工受理)。' }
      ]
    },
    {
      id: 'fees',
      title: '門檻與費用',
      subtitle: '輕鬆入手，負擔無壓力',
      icon: Wallet,
      colorTheme: 'emerald',
      points: [
        { label: '超低門檻', text: '每次申購最低50美元 (上限10萬美元)。', highlight: true },
        { label: '手續費率', text: '依本公司定期定額牌告手續費收取。' },
        { label: '資格要求', text: '開立合庫證券複委託帳戶+線上簽署定期定額契約即可申購。' }
      ]
    },
    {
      id: 'rules',
      title: '扣款與交易規則',
      subtitle: '確保交易成功的關鍵',
      icon: AlertTriangle,
      colorTheme: 'rose',
      points: [
        { label: '扣款時間', text: '約定當日下午 3:00 前需存入款項。', highlight: true },
        { label: '生效與變更', text: '首次約定、變更與終止，需「前一日 23:59 前」完成。' },
        { label: '自動終止機制', text: '3次連續扣款失敗，系統將自動終止契約。' }
      ]
    },
    {
      id: 'management',
      title: '庫存與賣出',
      subtitle: '資產管理一目瞭然',
      icon: Layers,
      colorTheme: 'blue',
      points: [
        { label: '獨立庫存', text: '定期定額與一般複委託庫存分開，同日賣出分別計費。' },
        { label: '如何賣出', text: '透過「金庫E證券APP」賣出，操作同整股賣出。' },
        { label: '成交查詢', text: '次一營業日 13:00 後可查 APP，並寄送報告書。' }
      ]
    }
  ];

  const handleDownload = async () => {
    if (!posterRef.current || !window.html2canvas) return;

    setIsExporting(true);
    try {
      // Temporarily switch inputs to text for cleaner capture if needed, 
      // but html2canvas handles input values well usually.
      const canvas = await window.html2canvas(posterRef.current, {
        scale: 2, // Higher resolution
        useCORS: true,
        backgroundColor: '#f0fdf4', // Match body bg
      });
      
      const link = document.createElement('a');
      link.download = '合庫證券_美股定期定額全攻略.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
    } catch (error) {
      console.error('Export failed:', error);
      alert('下載失敗，請稍後再試。');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="min-h-screen py-8 px-4 flex flex-col items-center justify-center relative bg-slate-100">
      
      {/* Action Bar */}
      <div className="fixed top-4 right-4 z-50 flex gap-2">
         <button 
          onClick={handleDownload}
          disabled={isExporting}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-full shadow-lg flex items-center gap-2 font-bold text-lg transition-all active:scale-95 disabled:opacity-50"
        >
          {isExporting ? '處理中...' : (
            <>
              <Download size={22} />
              下載攻略圖
            </>
          )}
        </button>
      </div>

      {/* Main Poster Container */}
      <div 
        ref={posterRef} 
        className="w-full max-w-5xl bg-white shadow-2xl rounded-3xl overflow-hidden border border-slate-200"
      >
        {/* Header Section */}
        <header className="bg-gradient-to-br from-emerald-600 to-teal-800 text-white p-10 md:p-14 relative overflow-hidden">
          {/* Abstract Background Patterns */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-white opacity-5 rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-yellow-400 opacity-10 rounded-full translate-y-1/3 -translate-x-1/4 blur-2xl"></div>

          <div className="relative z-10 flex flex-col md:flex-row items-start justify-between gap-8">
            <div className="flex-1">
              {/* Logo Area */}
              <div className="mb-6">
                <div className="flex items-center gap-3 mb-1">
                  {/* CSS approximation of TCB Coin Logo */}
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border-4 border-yellow-400 flex items-center justify-center relative shrink-0">
                     <div className="w-5 h-5 md:w-6 md:h-6 border-4 border-yellow-400 rounded-sm"></div>
                  </div>
                  <h2 className="text-3xl md:text-5xl font-serif font-black tracking-wide text-white drop-shadow-sm">
                    合作金庫證券
                  </h2>
                </div>
                <p className="text-xs md:text-sm font-sans tracking-[0.2em] text-emerald-100 ml-[3.5rem] md:ml-[4rem]">
                  TAIWAN COOPERATIVE SECURITIES
                </p>
              </div>

              <h1 className="text-5xl md:text-6xl font-black mb-6 leading-tight tracking-tight mt-6">
                美股定期定額 <br/>
                <span className="text-yellow-300">全攻略指南</span>
              </h1>
              <p className="text-emerald-50 text-xl md:text-2xl font-medium max-w-2xl leading-relaxed">
                小額也能成為國際級股東！<br/>
                簡單 3 步驟，開啟您的美股致富旅程。
              </p>
            </div>
            
            {/* Steps Visual - Pushed down further */}
            <div className="hidden md:flex flex-col gap-6 items-center bg-white/10 p-6 rounded-2xl backdrop-blur-sm border border-white/20 mt-32 self-end shadow-xl">
               <div className="flex items-center gap-4">
                  <div className="text-center">
                    <div className="w-10 h-10 rounded-full bg-white text-emerald-700 font-black text-xl flex items-center justify-center mx-auto mb-2 shadow-md">1</div>
                    <span className="text-sm font-bold tracking-wider">開戶</span>
                  </div>
                  <ArrowRight size={20} className="text-white/70" />
                  <div className="text-center">
                    <div className="w-10 h-10 rounded-full bg-white text-emerald-700 font-black text-xl flex items-center justify-center mx-auto mb-2 shadow-md">2</div>
                    <span className="text-sm font-bold tracking-wider">約定</span>
                  </div>
                  <ArrowRight size={20} className="text-white/70" />
                  <div className="text-center">
                    <div className="w-10 h-10 rounded-full bg-yellow-400 text-emerald-900 font-black text-xl flex items-center justify-center mx-auto mb-2 shadow-md animate-pulse">3</div>
                    <span className="text-sm font-bold text-yellow-300 tracking-wider">成交</span>
                  </div>
               </div>
            </div>
          </div>
        </header>

        {/* Grid Content */}
        <main className="p-8 md:p-10 bg-slate-50">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            {sections.map((section) => (
              <InfoCard key={section.id} data={section} />
            ))}
          </div>

          {/* Footer Section */}
          <div className="bg-slate-900 rounded-3xl p-8 md:p-10 text-white relative overflow-hidden shadow-2xl">
             {/* Decorative */}
             <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600 rounded-full blur-3xl opacity-20 translate-x-1/3 -translate-y-1/3"></div>
            
            <div className="relative z-10 flex flex-col md:flex-row justify-between items-end gap-8">
              
              {/* Left Side: CTA & QR */}
              <div className="flex items-center gap-8 w-full md:w-auto">
                <div className="bg-white p-3 rounded-2xl shadow-lg flex-shrink-0">
                   <img 
                     src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://www.tcb-sec.com.tw&color=000000&bgcolor=FFFFFF" 
                     alt="QR Code" 
                     className="w-24 h-24 md:w-32 md:h-32 object-contain"
                   />
                </div>
                <div>
                  <h4 className="text-3xl font-bold text-white mb-3">立即行動</h4>
                  <p className="text-slate-300 text-lg leading-relaxed">
                    下載「合庫金證點APP」<br/>
                    開始定期定額
                  </p>
                </div>
              </div>
              
              {/* Right Side: Tags & Contact Info */}
              <div className="flex flex-col items-end gap-6 w-full md:w-auto">
                {/* Feature Tags */}
                <div className="flex flex-wrap justify-end gap-3 text-sm md:text-base font-medium">
                  <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-xl border border-white/10">
                      <CheckCircle2 size={18} className="text-emerald-400"/>
                      低門檻
                  </div>
                  <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-xl border border-white/10">
                      <CheckCircle2 size={18} className="text-emerald-400"/>
                      零碎股
                  </div>
                  <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-xl border border-white/10">
                      <CheckCircle2 size={18} className="text-emerald-400"/>
                      全數位
                  </div>
                </div>

                {/* Contact Fields */}
                <div className="flex flex-col sm:flex-row gap-6 text-lg w-full md:w-auto justify-end mt-2">
                  <label className="flex items-center gap-3">
                    <span className="font-bold text-emerald-400 whitespace-nowrap">營業員:</span>
                    <input 
                      type="text" 
                      value={salesperson}
                      onChange={(e) => setSalesperson(e.target.value)}
                      placeholder="陳小明"
                      className="bg-transparent border-b-2 border-white/30 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-400 w-32 text-center pb-1 transition-colors"
                    />
                  </label>
                  <label className="flex items-center gap-3">
                    <span className="font-bold text-emerald-400 whitespace-nowrap">電話:</span>
                    <input 
                      type="text" 
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="0912-345-678"
                      className="bg-transparent border-b-2 border-white/30 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-400 w-48 text-center pb-1 transition-colors"
                    />
                  </label>
                </div>
              </div>

            </div>
          </div>
          
        </main>
      </div>
      
      <p className="mt-6 text-slate-500 text-base font-medium animate-bounce">
        Tip: 填寫下方營業員資訊後，點擊右上角按鈕下載！
      </p>

    </div>
  );
};

export default App;