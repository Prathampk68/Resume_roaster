import React from 'react';
import {
  TrendingUp,
  Award,
  AlertTriangle,
  CheckCircle2,
  Sparkles,
  Flame,
  Search,
  BookOpen,
  Briefcase,
  Wrench,
  HelpCircle,
  Copy,
  Check,
  Download,
  RotateCcw,
  Layout,
  Languages,
  ArrowRight,
  RefreshCcw,
  BadgeAlert
} from 'lucide-react';
import { motion } from 'motion/react';
import { ResumeAnalysis } from '../types';

interface DashboardProps {
  analysis: ResumeAnalysis;
  onReset: () => void;
}

export default function Dashboard({ analysis, onReset }: DashboardProps) {
  const [activeTab, setActiveTab] = React.useState<
    'overview' | 'ats' | 'experience' | 'skills' | 'grammar' | 'formatting'
  >('overview');
  const [copiedIndex, setCopiedIndex] = React.useState<number | null>(null);
  const [copiedSummary, setCopiedSummary] = React.useState(false);
  const [searchTerm, setSearchTerm] = React.useState('');

  const isRoast = analysis.mode === 'roast';

  // Copy helper
  const copyToClipboard = (text: string, index: number | 'summary') => {
    navigator.clipboard.writeText(text);
    if (index === 'summary') {
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2000);
    } else {
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 2000);
    }
  };

  // Filtered resume content preview
  const lines = analysis.resumeText.split('\n');
  const filteredLines = lines.filter((line) =>
    line.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 bg-[#050508] text-white min-h-screen" id="dashboard-container">
      {/* Header Banner */}
      <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between border-b border-white/10 pb-6">
        <div>
          <div className="flex items-center space-x-3">
            <span className={`inline-flex items-center gap-1 rounded-xl px-3 py-1 text-xs font-black ${
              isRoast 
                ? 'bg-orange-500/10 text-orange-400 border border-orange-500/20' 
                : 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20'
            }`}>
              {isRoast ? <Flame className="h-3 w-3" /> : <Sparkles className="h-3 w-3 animate-spin" />}
              {isRoast ? 'Brutal Roast Mode 🔥' : 'Professional Evaluation Mode 💼'}
            </span>
            <span className="text-xs text-slate-400">Analyzed on {new Date(analysis.uploadedAt).toLocaleDateString()}</span>
          </div>
          <h1 className="mt-2 text-2xl font-black text-white sm:text-3xl">
            Analysis for <span className="bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">{analysis.candidateName}</span>
          </h1>
          <p className="text-sm text-slate-400 mt-1">Source: {analysis.resumeFileName}</p>
        </div>

        <div className="mt-4 flex flex-wrap gap-3 md:mt-0">
          <button
            onClick={onReset}
            className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2.5 text-xs font-bold text-slate-300 hover:bg-white/10 hover:text-white transition-all"
            id="btn-dash-reupload"
          >
            <RotateCcw className="h-4 w-4" />
            Scan Another
          </button>
          <button
            onClick={() => window.print()}
            className="flex items-center gap-2 rounded-full bg-white text-black px-5 py-2.5 text-xs font-bold hover:bg-slate-200 transition-all shadow-lg shadow-white/5"
            id="btn-dash-print"
          >
            <Download className="h-4 w-4" />
            Save Report
          </button>
        </div>
      </div>

      {/* Main Grid: Left Side Resume, Right Side Metrics Dashboard */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
        {/* Left Side (Resume Source Preview - Take 4 Columns) */}
        <div className="lg:col-span-4 rounded-2xl border border-white/10 bg-slate-900/40 p-5 backdrop-blur-md h-[720px] flex flex-col justify-between">
          <div className="flex flex-col h-full overflow-hidden">
            <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
              <span className="text-xs font-bold uppercase tracking-widest text-slate-500 flex items-center gap-2">
                <Briefcase className="h-4 w-4 text-indigo-400" />
                Resume Preview
              </span>
              <span className="px-2 py-1 bg-green-500/10 border border-green-500/20 rounded text-[10px] text-green-400">
                PDF Parsed
              </span>
            </div>

            {/* Search filter input */}
            <div className="relative mb-4">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
              <input
                type="text"
                placeholder="Search resume lines..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-[#050508]/60 py-2.5 pl-9 pr-4 text-xs text-slate-300 placeholder-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
            </div>

            {/* Scrolling code block */}
            <div className="flex-1 overflow-y-auto bg-[#050508]/60 rounded-xl p-4 border border-white/5 font-mono text-[11px] text-slate-400 leading-relaxed scrollbar-thin">
              {filteredLines.length === 0 ? (
                <div className="text-center text-slate-600 py-12">No match found</div>
              ) : (
                filteredLines.map((line, idx) => (
                  <p key={idx} className="hover:bg-white/5 rounded px-1 transition-all">
                    <span className="text-slate-600 select-none mr-2.5 inline-block w-6 text-right">
                      {idx + 1}
                    </span>
                    {line || ' '}
                  </p>
                ))
              )}
            </div>
          </div>
          <p className="text-[10px] text-slate-500 mt-4 leading-relaxed text-center">
            You can search, select text, or highlight keywords to check ATS compliance.
          </p>
        </div>

        {/* Right Side (Detailed Analysis - Take 8 Columns) */}
        <div className="lg:col-span-8 space-y-8">
          {/* Elite Metrics Header: Over scores & letter grade */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
            {/* Overall Score */}
            <div className="bg-slate-900/40 border border-white/10 p-5 rounded-2xl">
              <div className="text-xs text-slate-500 mb-1 uppercase tracking-wider">Overall Score</div>
              <div className="text-4xl font-black text-indigo-400">
                {analysis.overallScore}<span className="text-lg text-slate-600">/100</span>
              </div>
              <div className={`text-[10px] mt-2 font-medium ${analysis.overallScore >= 75 ? 'text-green-400' : 'text-red-400'}`}>
                {analysis.overallScore >= 75 ? 'Strong Hiring potential' : 'Needs immediate fixes'}
              </div>
            </div>

            {/* ATS Match Card */}
            <div className="bg-slate-900/40 border border-white/10 p-5 rounded-2xl">
              <div className="text-xs text-slate-500 mb-1 uppercase tracking-wider">ATS Match</div>
              <div className="text-4xl font-black text-emerald-400">{analysis.atsScore}%</div>
              <div className="text-[10px] mt-2 text-slate-400">Structure is robot-friendly</div>
            </div>

            {/* Letter Grade */}
            <div className="bg-slate-900/40 border border-white/10 p-5 rounded-2xl">
              <div className="text-xs text-slate-500 mb-1 uppercase tracking-wider">Grade</div>
              <div className="text-4xl font-black text-fuchsia-400">{analysis.letterGrade}</div>
              <div className="text-[10px] mt-2 text-slate-400">Based on recruiter metrics</div>
            </div>

            {/* Keywords */}
            <div className="bg-slate-900/40 border border-white/10 p-5 rounded-2xl">
              <div className="text-xs text-slate-500 mb-1 uppercase tracking-wider">Rating</div>
              <div className="text-4xl font-black text-amber-400">{analysis.recruiterRating}/10</div>
              <div className="text-[10px] mt-2 text-slate-400 truncate">Probability: {analysis.hiringProbability}%</div>
            </div>
          </div>

          {/* Quick Strengths, Weaknesses, and Priority Fixes */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-emerald-500/15 bg-emerald-500/5 p-5">
              <h3 className="text-sm font-bold text-emerald-400 flex items-center gap-2 mb-3">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                Resume Core Strengths
              </h3>
              <ul className="space-y-2 text-xs text-slate-300 leading-relaxed">
                {analysis.strengths.map((s, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-emerald-500 font-bold">•</span>
                    {s}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-orange-500/15 bg-orange-500/5 p-5">
              <h3 className="text-sm font-bold text-orange-400 flex items-center gap-2 mb-3">
                <AlertTriangle className="h-4 w-4 text-orange-400" />
                Notable Weaknesses
              </h3>
              <ul className="space-y-2 text-xs text-slate-300 leading-relaxed">
                {analysis.weaknesses.map((w, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-orange-500 font-bold">•</span>
                    {w}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Core Navigation Tabs */}
          <div className="bg-slate-900/40 rounded-3xl border border-white/10 flex flex-col overflow-hidden">
            {/* Tabs */}
            <div className="flex flex-wrap border-b border-white/10 bg-[#050508]/40">
              {[
                { id: 'overview', label: 'The Verdict', icon: BookOpen },
                { id: 'ats', label: 'ATS Checker', icon: TrendingUp },
                { id: 'experience', label: 'Bullet Points', icon: Briefcase },
                { id: 'skills', label: 'Skills Gap', icon: Wrench },
                { id: 'grammar', label: 'Grammar & Buzzwords', icon: Languages },
                { id: 'formatting', label: 'Formatting', icon: Layout },
              ].map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`flex items-center gap-1.5 px-5 py-4 text-xs font-semibold border-b-2 transition-all ${
                      isActive
                        ? 'border-indigo-500 text-white bg-white/5 font-bold'
                        : 'border-transparent text-slate-400 hover:text-slate-200'
                    }`}
                    id={`tab-btn-${tab.id}`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Tab Content area */}
            <div className="p-6 sm:p-8">
            {activeTab === 'overview' && (
              <motion.div
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
                id="tab-content-overview"
              >
                {/* Modern Summary Generated Tagline */}
                <div className="rounded-2xl border border-white/5 bg-slate-900/40 p-6">
                  <h4 className="text-sm font-bold text-violet-400 mb-2 uppercase tracking-wide">
                    Suggested Professional Elevator Tagline
                  </h4>
                  <p className="text-sm italic text-slate-200 leading-relaxed font-sans">
                    "{analysis.sectionsAnalysis.summarySuggestions}"
                  </p>
                  <button
                    onClick={() => copyToClipboard(analysis.sectionsAnalysis.summarySuggestions, 'summary')}
                    className="mt-3 flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-white transition-colors"
                  >
                    {copiedSummary ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                    {copiedSummary ? 'Copied!' : 'Copy Summary Tagline'}
                  </button>
                </div>

                {/* Commentary (Roast or Professional) */}
                <div className={`rounded-2xl border p-6 ${
                  isRoast 
                    ? 'border-amber-500/10 bg-amber-500/5 shadow-inner' 
                    : 'border-white/5 bg-slate-900/40'
                }`}>
                  <h4 className="text-sm font-bold text-amber-400 uppercase tracking-wide flex items-center gap-2 mb-3">
                    {isRoast ? <Flame className="h-4 w-4 animate-bounce" /> : <Sparkles className="h-4 w-4" />}
                    {isRoast ? 'Savage Recruiter Roast' : 'Executive Feedback Commentary'}
                  </h4>
                  <div className="space-y-4 text-xs text-slate-300 leading-relaxed font-sans">
                    {analysis.roastCommentary.split('\n\n').map((paragraph, pIdx) => (
                      <p key={pIdx}>{paragraph}</p>
                    ))}
                  </div>
                </div>

                {/* Final Decision Block */}
                <div className="rounded-2xl border border-white/5 bg-slate-900 p-5">
                  <h4 className="text-sm font-bold text-slate-300 uppercase tracking-wide mb-3">
                    Hiring Decision Check: Would Interview?
                  </h4>
                  <div className="flex items-center gap-4">
                    <span className={`inline-flex items-center justify-center rounded-2xl h-12 min-w-28 text-base font-black uppercase tracking-wider ${
                      analysis.hiringDecision === 'Yes'
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                        : analysis.hiringDecision === 'Maybe'
                          ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                          : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                    }`}>
                      {analysis.hiringDecision}
                    </span>
                    <p className="text-xs text-slate-300 leading-relaxed font-sans flex-1">
                      {analysis.hiringExplanation}
                    </p>
                  </div>
                </div>

                {/* Quick Priority Fixes */}
                <div className="rounded-2xl border border-rose-500/10 bg-rose-500/5 p-5">
                  <h4 className="text-sm font-bold text-rose-400 uppercase tracking-wide flex items-center gap-2 mb-3">
                    <BadgeAlert className="h-4 w-4" />
                    Priority Fixes (Must Do Immediately)
                  </h4>
                  <ul className="space-y-2 text-xs text-slate-300 leading-relaxed">
                    {analysis.priorityFixes.map((fix, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-rose-500 font-bold font-mono">#{idx+1}</span>
                        {fix}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )}

            {activeTab === 'ats' && (
              <motion.div
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
                id="tab-content-ats"
              >
                {/* Keywords Cloud Generator display */}
                <div className="rounded-2xl border border-white/5 bg-slate-900/40 p-6">
                  <h4 className="text-sm font-bold text-violet-400 mb-3 uppercase tracking-wide">
                    Suggested replacement industry keywords
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {analysis.ats.suggestedKeywords.map((keyword, kIdx) => (
                      <span
                        key={kIdx}
                        className="rounded-xl bg-violet-500/10 border border-violet-500/20 px-3 py-1.5 text-xs text-violet-300 font-semibold"
                      >
                        +{keyword}
                      </span>
                    ))}
                    {analysis.ats.missingKeywords.map((keyword, kIdx) => (
                      <span
                        key={kIdx}
                        className="rounded-xl bg-indigo-500/10 border border-indigo-500/20 px-3 py-1.5 text-xs text-indigo-300 font-semibold"
                      >
                        {keyword} (Missing)
                      </span>
                    ))}
                  </div>
                  <p className="text-[10px] text-slate-500 mt-4 leading-relaxed">
                    Including these high-frequency keywords strategically inside your experience blocks will help bypass initial electronic parsed search filters.
                  </p>
                </div>

                {/* Overused Keywords Pruning list */}
                <div className="rounded-2xl border border-white/5 bg-slate-900/40 p-6">
                  <h4 className="text-sm font-bold text-amber-400 mb-3 uppercase tracking-wide">
                    Overused/Buzzword Keywords to Avoid
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {analysis.ats.overusedKeywords.map((keyword, kIdx) => (
                      <span
                        key={kIdx}
                        className="rounded-xl bg-amber-500/10 border border-amber-500/20 px-3 py-1.5 text-xs text-amber-300 font-medium"
                      >
                        {keyword} (Overused)
                      </span>
                    ))}
                  </div>
                </div>

                {/* Detailed ATS suggestions */}
                <div className="rounded-2xl border border-white/5 bg-slate-900 p-5">
                  <h4 className="text-sm font-bold text-slate-300 uppercase tracking-wide mb-3">
                    ATS Optimization Recommendations
                  </h4>
                  <ul className="space-y-3.5 text-xs text-slate-300 leading-relaxed">
                    {analysis.ats.suggestions.map((s, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-violet-400 shrink-0 mt-0.5" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )}

            {activeTab === 'experience' && (
              <motion.div
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
                id="tab-content-experience"
              >
                <div className="rounded-2xl border border-white/5 bg-slate-900/40 p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-sm font-bold text-violet-400 uppercase tracking-wide">
                      Interactive Bullet Point Improver (XYZ Formula)
                    </h4>
                    <span className="text-[10px] bg-violet-500/10 text-violet-300 px-2 py-0.5 rounded-md font-semibold border border-violet-500/15">
                      XYZ Method
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed mb-6">
                    A great bullet point details what you achieved, how you measured it, and what actions you took. Here are recommended side-by-side improvements.
                  </p>

                  <div className="space-y-6">
                    {analysis.bulletPointImprovements.map((item, idx) => (
                      <div
                        key={idx}
                        className="rounded-2xl border border-white/5 bg-slate-950 p-4 space-y-4"
                      >
                        <div className="flex items-center justify-between text-[11px] font-bold text-slate-500 border-b border-white/5 pb-2">
                          <span className="uppercase">Statement #{idx + 1} ({item.section})</span>
                          <span className="text-violet-400">Impact: {item.impactScoreBefore}% → {item.impactScoreAfter}%</span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <p className="text-[10px] uppercase text-rose-400 font-bold mb-1">Original Weak Version</p>
                            <p className="text-xs text-slate-400 bg-rose-950/10 border border-rose-950/20 rounded-xl p-3 leading-relaxed">
                              "{item.original}"
                            </p>
                          </div>
                          <div>
                            <p className="text-[10px] uppercase text-emerald-400 font-bold mb-1">Rewritten Metric Version</p>
                            <p className="text-xs text-emerald-100 bg-emerald-950/10 border border-emerald-950/20 rounded-xl p-3 leading-relaxed font-medium">
                              "{item.improved}"
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-between bg-slate-900/40 rounded-xl p-3 text-[11px] text-slate-400 gap-3">
                          <span className="flex-1"><strong className="text-violet-300">Recruiter Reasoning:</strong> {item.reason}</span>
                          <button
                            onClick={() => copyToClipboard(item.improved, idx)}
                            className="flex items-center gap-1.5 rounded-lg border border-white/5 bg-slate-950 px-2.5 py-1.5 hover:bg-slate-900 hover:text-white transition-all text-[11px] font-bold shrink-0"
                          >
                            {copiedIndex === idx ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                            {copiedIndex === idx ? 'Copied' : 'Copy Rewrite'}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Section Specific Recommendations */}
                <div className="rounded-2xl border border-white/5 bg-slate-900 p-5">
                  <h4 className="text-sm font-bold text-slate-300 uppercase tracking-wide mb-3">
                    Work History Layout Tips
                  </h4>
                  <ul className="space-y-3 text-xs text-slate-300 leading-relaxed">
                    {analysis.sectionsAnalysis.experience.map((tip, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-violet-400 shrink-0 mt-0.5" />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )}

            {activeTab === 'skills' && (
              <motion.div
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
                id="tab-content-skills"
              >
                {/* Specific project-specific suggestions */}
                <div className="rounded-2xl border border-white/5 bg-slate-900/40 p-6">
                  <h4 className="text-sm font-bold text-violet-400 mb-3 uppercase tracking-wide">
                    Suggested Tech-Stack Categorizations
                  </h4>
                  <p className="text-xs text-slate-400 leading-relaxed mb-4">
                    Group technical skills into clear categories instead of presenting them as a single wall of text.
                  </p>
                  <ul className="space-y-3.5 text-xs text-slate-300 leading-relaxed">
                    {analysis.sectionsAnalysis.skills.map((s, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-violet-400 shrink-0 mt-0.5" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Project-specific title recommendations */}
                <div className="rounded-2xl border border-white/5 bg-slate-900 p-5">
                  <h4 className="text-sm font-bold text-slate-300 uppercase tracking-wide mb-3">
                    Project Section Recommendations
                  </h4>
                  <ul className="space-y-3 text-xs text-slate-300 leading-relaxed">
                    {analysis.sectionsAnalysis.projects.map((p, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-violet-400 shrink-0 mt-0.5" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )}

            {activeTab === 'grammar' && (
              <motion.div
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
                id="tab-content-grammar"
              >
                <div className="rounded-2xl border border-white/5 bg-slate-900/40 p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-sm font-bold text-violet-400 uppercase tracking-wide">
                      Grammar & Spelling Corrections
                    </h4>
                    <span className="text-[11px] font-bold text-slate-400">Score: {analysis.grammarAndVoice.score}/100</span>
                  </div>

                  {analysis.grammarAndVoice.mistakes.length === 0 ? (
                    <div className="text-center text-xs text-slate-500 py-6">
                      🎉 Perfect spelling and grammar score! No errors found.
                    </div>
                  ) : (
                    <div className="space-y-3.5">
                      {analysis.grammarAndVoice.mistakes.map((m, idx) => (
                        <div key={idx} className="rounded-xl bg-slate-950 p-3.5 border border-white/5 text-xs">
                          <p className="font-bold text-rose-400 flex items-center gap-1.5">
                            <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
                            Original: "{m.mistake}"
                          </p>
                          <p className="font-bold text-emerald-400 flex items-center gap-1.5 mt-1">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                            Correction: "{m.correction}"
                          </p>
                          <p className="text-slate-400 text-[11px] mt-2 italic">
                            Reason: {m.explanation}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Passive Voice check */}
                <div className="rounded-2xl border border-white/5 bg-slate-900/40 p-6">
                  <h4 className="text-sm font-bold text-violet-400 mb-4 uppercase tracking-wide">
                    Passive vs Active Voice conversions
                  </h4>
                  <div className="space-y-3">
                    {analysis.grammarAndVoice.passiveVoice.map((v, idx) => (
                      <div key={idx} className="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-xs text-slate-300">
                        <p className="rounded-xl bg-rose-950/10 border border-rose-950/20 p-3">
                          <strong className="text-rose-400 block text-[10px] uppercase font-bold mb-1">Passive</strong>
                          "{v.original}"
                        </p>
                        <p className="rounded-xl bg-emerald-950/10 border border-emerald-950/20 p-3 font-medium">
                          <strong className="text-emerald-400 block text-[10px] uppercase font-bold mb-1">Active (Better)</strong>
                          "{v.suggested}"
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Corporate buzzwords list */}
                <div className="rounded-2xl border border-white/5 bg-slate-900 p-5">
                  <h4 className="text-sm font-bold text-slate-300 uppercase tracking-wide mb-3">
                    Buzzword replacements
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {analysis.grammarAndVoice.buzzwords.map((item, idx) => (
                      <div key={idx} className="rounded-xl bg-slate-950 p-3 flex justify-between items-center text-xs">
                        <div>
                          <p className="text-rose-400 font-bold text-[10px] uppercase">Avoid</p>
                          <p className="text-white font-medium">{item.word}</p>
                        </div>
                        <ArrowRight className="h-3.5 w-3.5 text-slate-500" />
                        <div className="text-right">
                          <p className="text-emerald-400 font-bold text-[10px] uppercase">Use</p>
                          <p className="text-white font-medium">{item.replaceWith}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'formatting' && (
              <motion.div
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
                id="tab-content-formatting"
              >
                <div className="rounded-2xl border border-white/5 bg-slate-900/40 p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-sm font-bold text-violet-400 uppercase tracking-wide">
                      Typography & Order Review
                    </h4>
                    <span className="text-[11px] font-bold text-slate-400">Score: {analysis.formatting.score}/100</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed font-sans bg-slate-950 p-4 rounded-xl border border-white/5">
                    {analysis.formatting.feedback}
                  </p>
                </div>

                <div className="rounded-2xl border border-white/5 bg-slate-900 p-5">
                  <h4 className="text-sm font-bold text-slate-300 uppercase tracking-wide mb-3">
                    Formatting Suggestions
                  </h4>
                  <ul className="space-y-3 text-xs text-slate-300 leading-relaxed">
                    {analysis.formatting.suggestions.map((s, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-violet-400 shrink-0 mt-0.5" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
    </div>
  );
}
