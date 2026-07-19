import React from 'react';
import { Flame, Sparkles, History, Github, HelpCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { HistoryItem } from '../types';

interface NavbarProps {
  mode: 'professional' | 'roast';
  setMode: (mode: 'professional' | 'roast') => void;
  history: HistoryItem[];
  onSelectHistory: (id: string) => void;
  onNavigateHome: () => void;
}

export default function Navbar({
  mode,
  setMode,
  history,
  onSelectHistory,
  onNavigateHome,
}: NavbarProps) {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/5 bg-white/2 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <div 
          onClick={onNavigateHome}
          className="flex cursor-pointer items-center space-x-2 text-xl font-bold tracking-tight text-white"
          id="navbar-logo"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-indigo-600 to-fuchsia-500 shadow-md">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <span className="bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
            Resume <span className="font-extrabold text-violet-400">Roaster</span>
          </span>
        </div>

        {/* Action Controls */}
        <div className="flex items-center space-x-4">
          {/* Mode Selector Toggle */}
          <div className="relative flex items-center rounded-full bg-slate-900/60 p-1 border border-white/10">
            <button
              onClick={() => setMode('professional')}
              className={`relative z-10 px-4 py-1.5 text-xs font-semibold rounded-full transition-all duration-300 ${
                mode === 'professional'
                  ? 'text-white font-bold'
                  : 'text-slate-400 hover:text-white'
              }`}
              id="toggle-mode-prof"
            >
              {mode === 'professional' && (
                <motion.div
                  layoutId="active-mode-bg"
                  className="absolute inset-0 rounded-full bg-indigo-600 shadow"
                  transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-1">
                <Sparkles className="h-3 w-3" />
                Professional
              </span>
            </button>

            <button
              onClick={() => setMode('roast')}
              className={`relative z-10 px-4 py-1.5 text-xs font-semibold rounded-full transition-all duration-300 ${
                mode === 'roast'
                  ? 'text-amber-300 font-extrabold'
                  : 'text-slate-400 hover:text-amber-200'
              }`}
              id="toggle-mode-roast"
            >
              {mode === 'roast' && (
                <motion.div
                  layoutId="active-mode-bg"
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-orange-600 to-fuchsia-600 shadow-lg shadow-orange-900/30"
                  transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-1">
                <Flame className={`h-3 w-3 ${mode === 'roast' ? 'animate-pulse text-amber-300' : ''}`} />
                Brutal Roast 🔥
              </span>
            </button>
          </div>

          {/* History Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="flex h-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 px-3 text-sm text-slate-300 hover:bg-white/10 hover:text-white transition-all"
              id="btn-navbar-history"
            >
              <History className="mr-1.5 h-4 w-4" />
              <span className="hidden sm:inline">History</span>
              {history.length > 0 && (
                <span className="ml-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-gradient-to-r from-indigo-500 to-fuchsia-500 px-1 text-[10px] font-bold text-white">
                  {history.length}
                </span>
              )}
            </button>

            {isOpen && (
              <div 
                className="absolute right-0 mt-2 w-80 rounded-2xl border border-white/10 bg-slate-950 p-3 shadow-2xl ring-1 ring-black/50"
                id="navbar-history-dropdown"
              >
                <div className="mb-2 flex items-center justify-between border-b border-white/5 pb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Past Roasts & Reports</span>
                  <span className="text-[10px] text-slate-500">{history.length} saved</span>
                </div>
                {history.length === 0 ? (
                  <div className="py-8 text-center text-xs text-slate-500">
                    No evaluations loaded yet.
                  </div>
                ) : (
                  <div className="max-h-64 overflow-y-auto space-y-1 pr-1">
                    {history.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => {
                          onSelectHistory(item.id);
                          setIsOpen(false);
                        }}
                        className="w-full text-left rounded-xl p-2.5 hover:bg-white/5 transition-all flex items-center justify-between"
                      >
                        <div className="truncate max-w-[180px]">
                          <p className="text-sm font-semibold text-white truncate">
                            {item.candidateName || 'Unknown Candidate'}
                          </p>
                          <p className="text-[10px] text-slate-400 truncate">
                            {item.resumeFileName}
                          </p>
                        </div>
                        <div className="flex flex-col items-end">
                          <span className={`inline-flex items-center rounded-md px-1.5 py-0.5 text-xs font-bold ${
                            item.overallScore >= 80 
                              ? 'bg-emerald-500/10 text-emerald-400' 
                              : item.overallScore >= 60 
                                ? 'bg-amber-500/10 text-amber-400' 
                                : 'bg-rose-500/10 text-rose-400'
                          }`}>
                            {item.overallScore}% ({item.letterGrade})
                          </span>
                          <span className="text-[9px] text-slate-500 mt-0.5">
                            {item.mode === 'roast' ? '🔥 Roast' : '💼 Prof'}
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Premium CTA */}
          <button
            onClick={() => {
              const el = document.getElementById('pricing');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="hidden px-4 py-1.5 rounded-full bg-white text-black font-semibold text-xs hover:bg-slate-200 transition-colors shadow-lg shadow-white/5 md:block"
            id="navbar-upgrade-btn"
          >
            Upgrade Pro
          </button>
        </div>
      </div>
    </nav>
  );
}
