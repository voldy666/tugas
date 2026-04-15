
import React, { useState, useEffect } from 'react';
import { Zap } from 'lucide-react';

const LoadingScreen: React.FC<{ onFinished: () => void }> = ({ onFinished }) => {
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState('Menginisialisasi Sistem ALVVRYTECH...');
  const [fadeOut, setFadeOut] = useState(false);
  const logoUrl = "https://i.pinimg.com/736x/3c/07/40/3c0740017fa1c2ca4b529179ef1ffb08.jpg";

  const statuses = [
    'Menghubungkan ke Inti ALVVRY...',
    'Memuat Inventaris Kartu Grafis...',
    'Sinkronisasi Kompatibilitas Hardware...',
    'Mengoptimalkan Performa Visual...',
    'Sistem Siap.'
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((oldProgress) => {
        if (oldProgress === 100) {
          clearInterval(timer);
          setTimeout(() => setFadeOut(true), 500);
          setTimeout(onFinished, 1000);
          return 100;
        }
        const diff = Math.random() * 15;
        return Math.min(oldProgress + diff, 100);
      });
    }, 200);

    const statusTimer = setInterval(() => {
      setStatusText(statuses[Math.floor(Math.random() * statuses.length)]);
    }, 800);

    return () => {
      clearInterval(timer);
      clearInterval(statusTimer);
    };
  }, []);

  return (
    <div className={`fixed inset-0 z-[999] bg-slate-950 flex flex-col items-center justify-center transition-opacity duration-700 overflow-hidden ${fadeOut ? 'opacity-0' : 'opacity-100'}`}>
      
      {/* Wave Animation Background */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
        <div className="absolute bottom-0 left-0 w-[200%] h-48 bg-cyan-500/10 blur-2xl animate-[wave_10s_linear_infinite] rounded-[40%] translate-x-[-25%]"></div>
        <div className="absolute bottom-0 left-0 w-[200%] h-64 bg-cyan-600/5 blur-3xl animate-[wave_15s_linear_infinite] rounded-[45%] translate-x-[-25%] [animation-delay:-5s]"></div>
        <div className="absolute top-0 left-0 w-[200%] h-48 bg-blue-500/5 blur-2xl animate-[wave_12s_linear_infinite_reverse] rounded-[40%] translate-x-[-25%]"></div>
      </div>

      {/* Global Glow */}
      <div className="absolute w-[600px] h-[600px] bg-cyan-500/10 blur-[150px] rounded-full animate-pulse z-0"></div>
      
      <div className="relative z-10 flex flex-col items-center">
        {/* Central Logo with Enhanced Glow */}
        <div className="relative mb-8 group">
          <div className="absolute inset-0 bg-cyan-400 blur-2xl opacity-30 animate-pulse scale-110"></div>
          <div className="relative bg-slate-900/80 backdrop-blur-sm border border-cyan-500/30 p-2 rounded-3xl shadow-2xl shadow-cyan-500/20 transform hover:scale-105 transition-transform duration-500">
            <img 
              src={logoUrl} 
              alt="AlvvryTech Logo" 
              className="w-24 h-24 object-cover rounded-2xl border border-cyan-500/50"
            />
            <Zap className="absolute -bottom-2 -right-2 w-8 h-8 text-cyan-400 animate-pulse bg-slate-900 rounded-full p-1 border border-cyan-500/30" />
          </div>
        </div>

        {/* Branding */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-black tracking-tighter text-white mb-2 drop-shadow-[0_0_15px_rgba(34,211,238,0.5)]">
            ALVVRY<span className="text-cyan-400">TECH</span>
          </h1>
          <div className="flex items-center gap-1.5 justify-center">
             <div className="w-2 h-2 bg-cyan-500 rounded-full animate-bounce [animation-duration:1s]"></div>
             <div className="w-2 h-2 bg-cyan-500 rounded-full animate-bounce [animation-delay:0.2s] [animation-duration:1s]"></div>
             <div className="w-2 h-2 bg-cyan-500 rounded-full animate-bounce [animation-delay:0.4s] [animation-duration:1s]"></div>
          </div>
        </div>

        {/* Progress Section */}
        <div className="w-72 space-y-4">
          <div className="flex justify-between text-[11px] uppercase tracking-widest font-bold text-slate-400">
            <span className="animate-pulse">{statusText}</span>
            <span className="text-cyan-400 font-mono">{Math.round(progress)}%</span>
          </div>
          <div className="h-2 w-full bg-slate-900/80 rounded-full overflow-hidden border border-slate-800 backdrop-blur-sm">
            <div 
              className="h-full bg-gradient-to-r from-cyan-600 via-cyan-400 to-blue-500 transition-all duration-300 ease-out shadow-[0_0_15px_rgba(34,211,238,0.8)] relative"
              style={{ width: `${progress}%` }}
            >
              {/* Shine effect on progress bar */}
              <div className="absolute inset-0 bg-white/20 animate-[shine_2s_infinite]"></div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 text-slate-500 text-[10px] font-medium tracking-[0.3em] uppercase opacity-70">
        Elite Hardware Ecosystem • Powered by ALVVRY AI
      </div>

      <style>{`
        @keyframes wave {
          0% { transform: translateX(-25%) rotate(0deg); }
          50% { transform: translateX(-20%) rotate(180deg); }
          100% { transform: translateX(-25%) rotate(360deg); }
        }
        @keyframes shine {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
};

export default LoadingScreen;
