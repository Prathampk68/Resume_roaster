import { ArrowRight, Sparkles, Shield, UserCheck, Flame, Briefcase, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroProps {
  onUploadClick: () => void;
  mode: 'professional' | 'roast';
  setMode: (mode: 'professional' | 'roast') => void;
}

export default function Hero({ onUploadClick, mode, setMode }: HeroProps) {
  return (
    <div className="relative overflow-hidden bg-[#050508] pb-16 pt-24 sm:pb-24 sm:pt-32" id="hero-section">
      {/* Animated Background Gradients */}
      <div className="absolute inset-0 z-0">
        <div className="absolute -top-40 left-1/2 -z-10 h-[1000px] w-[1000px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.18),transparent_60%)] blur-3xl" />
        <div className="absolute -top-60 right-10 -z-10 h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle_at_center,rgba(217,70,239,0.12),transparent_60%)] blur-3xl" />
        <div className="absolute bottom-10 left-10 -z-10 h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle_at_center,rgba(79,70,229,0.15),transparent_60%)] blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        {/* Floating Sparkle Pill */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-6 inline-flex items-center space-x-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 backdrop-blur-md animate-pulse"
        >
          <Sparkles className="h-4 w-4 text-fuchsia-400" />
          <span className="text-xs font-semibold text-slate-200">
            Powered by Gemini 3.5 Flash & Senior Recruiter AI
          </span>
        </motion.div>

        {/* Dynamic Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl"
          id="hero-title"
        >
          Get Your Resume
          <span className="block mt-2 bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
            Roasted by Elite AI
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="mx-auto mt-6 max-w-2xl text-base text-slate-400 sm:text-xl"
          id="hero-subtitle"
        >
          Upload your resume and receive brutally honest feedback from an AI recruiter trained to think like hiring managers from Google, Amazon, Microsoft, Meta, and top startups.
        </motion.p>

        {/* Call to Actions */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <button
            onClick={onUploadClick}
            className="group relative flex w-full items-center justify-center gap-2 rounded-full bg-white text-black font-semibold px-8 py-4 text-base shadow-xl shadow-white/5 hover:bg-slate-200 focus:outline-none focus:ring-2 focus:ring-white transition-all duration-300 sm:w-auto"
            id="cta-hero-upload"
          >
            Upload Resume Now
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>

          <button
            onClick={() => setMode(mode === 'professional' ? 'roast' : 'professional')}
            className={`flex w-full items-center justify-center gap-2 rounded-full border px-8 py-4 text-base font-semibold transition-all duration-300 sm:w-auto ${
              mode === 'roast'
                ? 'border-orange-500/20 bg-orange-600/10 text-orange-400 hover:bg-orange-600/20'
                : 'border-white/10 bg-white/5 text-white hover:bg-white/10'
            }`}
            id="cta-hero-toggle-mode"
          >
            {mode === 'roast' ? (
              <>
                <Flame className="h-5 w-5 text-orange-400 animate-pulse" />
                Active: Brutal Roast 🔥
              </>
            ) : (
              <>
                <Sparkles className="h-5 w-5 text-indigo-400 animate-spin" />
                Switch to Savage Roast
              </>
            )}
          </button>
        </motion.div>

        {/* Floating mock-cards demo section */}
        <div className="mt-16 relative">
          <div className="absolute inset-x-0 bottom-0 top-1/2 bg-gradient-to-t from-[#050508] z-10" />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="mx-auto max-w-5xl rounded-3xl border border-white/10 bg-slate-900/40 p-4 sm:p-6 backdrop-blur-lg"
          >
            {/* Simple Floating metrics demonstration */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 text-left">
              <div className="rounded-2xl border border-white/10 bg-[#050508]/60 p-5 backdrop-blur">
                <div className="flex items-center space-x-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400">
                    <Briefcase className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-400">FAANG Approved</p>
                    <p className="text-lg font-bold text-white">94% Success Rate</p>
                  </div>
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-[#050508]/60 p-5 backdrop-blur">
                <div className="flex items-center space-x-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-fuchsia-500/10 text-fuchsia-400">
                    <UserCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-400">ATS Optimized</p>
                    <p className="text-lg font-bold text-white">Parser Proof</p>
                  </div>
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-[#050508]/60 p-5 backdrop-blur">
                <div className="flex items-center space-x-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500/10 text-orange-400">
                    <Flame className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-400">Savage Roast</p>
                    <p className="text-lg font-bold text-white">Highly Addictive</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap justify-center gap-x-12 gap-y-6 text-xs font-bold uppercase tracking-wider text-slate-500">
              <span>Used by candidates at:</span>
              <span className="hover:text-slate-300 transition-colors">Google</span>
              <span className="hover:text-slate-300 transition-colors">Meta</span>
              <span className="hover:text-slate-300 transition-colors">Amazon</span>
              <span className="hover:text-slate-300 transition-colors">Microsoft</span>
              <span className="hover:text-slate-300 transition-colors">Stripe</span>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
