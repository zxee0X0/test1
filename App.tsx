
import React, { useState, useCallback } from 'react';
import { Layout } from './components/Layout';
import { ResultCard } from './components/ResultCard';
import { transformSentence } from './geminiService';
import { TransformationResult, ViewMode } from './types';

// Icons using SVG strings for simplicity
const Icons = {
  Poetry: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>,
  Science: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="7" cy="7" r="3"/><circle cx="17" cy="17" r="3"/><path d="M10 7h4"/><path d="M10 17h4"/><path d="M7 10v4"/><path d="M17 10v4"/></svg>,
  Wisdom: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>,
  Futurism: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4.5c1.62-1.74 5-4 5-4"/><path d="M12 15v5s3.03-.55 4.5-2c1.74-1.62 4-5 4-5"/></svg>,
  Loading: <svg className="animate-spin" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
};

export default function App() {
  const [view, setView] = useState<ViewMode>('input');
  const [input, setInput] = useState('');
  const [results, setResults] = useState<TransformationResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || input.length < 3) return;

    setView('processing');
    setError(null);

    try {
      const data = await transformSentence(input);
      setResults(data);
      setView('result');
    } catch (err) {
      console.error(err);
      setError("The Alchemist is busy. Please try another thought.");
      setView('input');
    }
  };

  const reset = () => {
    setView('input');
    setInput('');
    setResults(null);
  };

  return (
    <Layout>
      <header className="text-center mb-12">
        <h1 className="text-5xl md:text-7xl font-bold font-serif mb-4 bg-gradient-to-r from-white via-slate-400 to-slate-600 bg-clip-text text-transparent">
          Sententia
        </h1>
        <p className="text-slate-400 text-lg md:text-xl font-light tracking-wide max-w-xl mx-auto">
          Whisper a single sentence to the Alchemist, and witness it transform into different essences of reality.
        </p>
      </header>

      {view === 'input' && (
        <form onSubmit={handleSubmit} className="w-full max-w-2xl space-y-6">
          <div className="relative group">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Enter your sentence here..."
              className="w-full px-8 py-6 bg-white/5 border border-white/10 rounded-full text-xl md:text-2xl font-serif text-white focus:outline-none focus:border-purple-500/50 focus:ring-4 focus:ring-purple-500/10 transition-all placeholder:text-slate-600"
              autoFocus
              maxLength={150}
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2">
              <button
                type="submit"
                disabled={input.length < 3}
                className="p-4 bg-white text-black rounded-full hover:bg-slate-200 disabled:bg-slate-800 disabled:text-slate-600 transition-colors shadow-xl"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
              </button>
            </div>
          </div>
          {error && (
            <p className="text-red-400 text-center text-sm font-medium animate-bounce">
              {error}
            </p>
          )}
          <p className="text-slate-600 text-xs text-center uppercase tracking-widest">
            {input.length} / 150 characters
          </p>
        </form>
      )}

      {view === 'processing' && (
        <div className="flex flex-col items-center justify-center space-y-8 py-20">
          <div className="relative">
            <div className="w-24 h-24 border-4 border-slate-800 border-t-white rounded-full animate-spin"></div>
            <div className="absolute inset-0 flex items-center justify-center text-white/20">
              {Icons.Poetry}
            </div>
          </div>
          <div className="text-center space-y-2">
            <p className="text-2xl font-serif italic text-slate-300">Distilling your thought...</p>
            <p className="text-slate-500 animate-pulse">Consulting the ancient scrolls of Gemini</p>
          </div>
        </div>
      )}

      {view === 'result' && results && (
        <div className="w-full animate-in fade-in slide-in-from-bottom-8 duration-700">
          <div className="mb-10 text-center">
            <div className="inline-block px-4 py-1 rounded-full border border-white/10 bg-white/5 text-slate-400 text-sm mb-4">
              Original Thought
            </div>
            <h2 className="text-2xl md:text-3xl font-serif text-white max-w-2xl mx-auto italic leading-relaxed">
              "{input}"
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-12">
            <ResultCard 
              title="Poetry" 
              content={results.poetry} 
              icon={Icons.Poetry} 
              color="text-pink-400" 
            />
            <ResultCard 
              title="Science" 
              content={results.science} 
              icon={Icons.Science} 
              color="text-blue-400" 
            />
            <ResultCard 
              title="Wisdom" 
              content={results.wisdom} 
              icon={Icons.Wisdom} 
              color="text-amber-400" 
            />
            <ResultCard 
              title="Futurism" 
              content={results.futurism} 
              icon={Icons.Futurism} 
              color="text-emerald-400" 
            />
          </div>

          <div className="flex justify-center">
            <button
              onClick={reset}
              className="px-8 py-4 rounded-full border border-white/20 bg-white/5 text-white hover:bg-white/10 transition-all font-medium flex items-center gap-2 group"
            >
              <svg className="group-hover:-rotate-45 transition-transform" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>
              Transmute Another Sentence
            </button>
          </div>
        </div>
      )}
    </Layout>
  );
}
