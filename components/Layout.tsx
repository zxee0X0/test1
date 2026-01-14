
import React from 'react';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen relative overflow-hidden bg-slate-950 flex flex-col items-center justify-center p-4 md:p-8">
      {/* Dynamic Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-900/20 blur-[120px] rounded-full animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-900/20 blur-[120px] rounded-full animate-pulse delay-700"></div>
        <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] bg-emerald-900/10 blur-[100px] rounded-full"></div>
      </div>
      
      <main className="relative z-10 w-full max-w-4xl flex flex-col items-center">
        {children}
      </main>

      <footer className="relative z-10 mt-12 text-slate-500 text-sm flex gap-4">
        <span>Powered by Gemini 3 Flash</span>
        <span>•</span>
        <span>Sententia Alchemist</span>
      </footer>
    </div>
  );
};
