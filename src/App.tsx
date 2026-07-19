import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import HowItWorks from './components/HowItWorks';
import Features from './components/Features';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import ResumeUpload from './components/ResumeUpload';
import Dashboard from './components/Dashboard';
import { ResumeAnalysis, HistoryItem } from './types';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Flame, Coffee, Compass } from 'lucide-react';

export default function App() {
  const [mode, setMode] = React.useState<'professional' | 'roast'>('roast');
  const [analysis, setAnalysis] = React.useState<ResumeAnalysis | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);
  const [history, setHistory] = React.useState<HistoryItem[]>([]);
  const [tickerIndex, setTickerIndex] = React.useState(0);

  const uploadRef = React.useRef<HTMLDivElement>(null);

  // loading ticker phrases
  const tickerPhrases = [
    'Reticulating recruiter grids...',
    'Injecting high-grade caffeine into the AI Recruiter...',
    'Analyzing buzzword levels (synergy warning!)...',
    'Simulating automated applicant tracking scanner filters...',
    'Comparing your bullet metrics with FAANG candidate standards...',
    'Crafting the ultimate roasting lines...',
    'Calculating hiring probability quotient...',
  ];

  // Rotate loading messages
  React.useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isLoading) {
      interval = setInterval(() => {
        setTickerIndex((prev) => (prev + 1) % tickerPhrases.length);
      }, 3500);
    } else {
      setTickerIndex(0);
    }
    return () => clearInterval(interval);
  }, [isLoading]);

  // Load history from localStorage on mount
  React.useEffect(() => {
    const saved = localStorage.getItem('resume_roaster_history');
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {
        console.error('Error parsing local history:', e);
      }
    }
  }, []);

  // Smooth scroll helper
  const scrollToUpload = () => {
    uploadRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Select item from history
  const handleSelectHistory = (id: string) => {
    const fullAnalysisSaved = localStorage.getItem(`resume_roast_report_${id}`);
    if (fullAnalysisSaved) {
      try {
        const parsedReport = JSON.parse(fullAnalysisSaved);
        setAnalysis(parsedReport);
        setMode(parsedReport.mode || 'roast');
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } catch (err) {
        console.error('Error loading report from local history:', err);
      }
    }
  };

  // Navigate back home
  const handleNavigateHome = () => {
    setAnalysis(null);
  };

  // Main analyze start API router call
  const handleAnalyzeStart = async (text: string, fileName: string) => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          resumeText: text,
          resumeFileName: fileName,
          mode,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to complete resume analysis.');
      }

      const reportData: ResumeAnalysis = await response.json();
      
      // Inject UUID & timestamp
      const reportId = Math.random().toString(36).substring(2, 11);
      const timestamp = new Date().toISOString();
      const updatedReport: ResumeAnalysis = {
        ...reportData,
        id: reportId,
        uploadedAt: timestamp,
        resumeText: text,
        mode,
      };

      setAnalysis(updatedReport);

      // Save complete report in localStorage
      localStorage.setItem(`resume_roast_report_${reportId}`, JSON.stringify(updatedReport));

      // Append light history element
      const newHistoryItem: HistoryItem = {
        id: reportId,
        candidateName: updatedReport.candidateName,
        resumeFileName: updatedReport.resumeFileName,
        overallScore: updatedReport.overallScore,
        letterGrade: updatedReport.letterGrade,
        uploadedAt: timestamp,
        mode,
      };

      const updatedHistory = [newHistoryItem, ...history].slice(0, 20); // Keep max 20
      setHistory(updatedHistory);
      localStorage.setItem('resume_roaster_history', JSON.stringify(updatedHistory));

    } catch (err: any) {
      alert(err.message || 'An error occurred during resume evaluation. Please check your API credentials.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050508] font-sans text-slate-100 selection:bg-indigo-500/30 selection:text-white">
      {/* Dynamic Navbar */}
      <Navbar
        mode={mode}
        setMode={setMode}
        history={history}
        onSelectHistory={handleSelectHistory}
        onNavigateHome={handleNavigateHome}
      />

      {/* Loading Overlay view */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050508]/90 backdrop-blur-lg px-4"
          >
            <div className="relative mb-8">
              <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-indigo-600 via-fuchsia-500 to-indigo-500 opacity-75 blur animate-pulse" />
              <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-slate-900 border border-white/10">
                {mode === 'roast' ? (
                  <Flame className="h-10 w-10 text-orange-400 animate-bounce" />
                ) : (
                  <Sparkles className="h-10 w-10 text-indigo-400 animate-spin" />
                )}
              </div>
            </div>

            <motion.h2 
              key={tickerIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="text-lg font-black text-white text-center max-w-md h-8"
            >
              {tickerPhrases[tickerIndex]}
            </motion.h2>

            <p className="text-xs text-slate-500 mt-2">Evaluation is usually completed in 10-15 seconds.</p>

            {/* Custom loader bar */}
            <div className="mt-6 h-1 w-48 bg-slate-900 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-indigo-500 to-fuchsia-500 rounded-full animate-infinite-loading" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="pb-24">
        {analysis ? (
          /* Render full interactive results dashboard */
          <Dashboard
            analysis={analysis}
            onReset={handleNavigateHome}
          />
        ) : (
          /* Landing sections */
          <div>
            <Hero
              onUploadClick={scrollToUpload}
              mode={mode}
              setMode={setMode}
            />

            {/* Interactive Upload anchor */}
            <div ref={uploadRef} className="scroll-mt-20">
              <ResumeUpload
                onAnalyzeStart={handleAnalyzeStart}
                isLoading={isLoading}
                mode={mode}
                setMode={setMode}
              />
            </div>

            <HowItWorks />
            <Features />
            <Pricing />
            <FAQ />
          </div>
        )}
      </main>

      {/* Minimal Footer */}
      <footer className="border-t border-white/10 bg-[#050508] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center space-x-2">
            <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-gradient-to-tr from-indigo-600 to-fuchsia-500">
              <Sparkles className="h-3 w-3 text-white" />
            </div>
            <span className="font-bold text-slate-400">Resume Roaster • {new Date().getFullYear()}</span>
          </div>
          <p className="text-center sm:text-right leading-tight text-slate-600">
            Created for developer workflows. Evaluated in safety. Roast with caution. 🔥
          </p>
        </div>
      </footer>
    </div>
  );
}
