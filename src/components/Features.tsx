import { BarChart3, CheckCircle2, AlertTriangle, Languages, Layers, Sparkles, BookOpen, UserCheck, Layout, Award } from 'lucide-react';

export default function Features() {
  const features = [
    {
      title: 'ATS Score Scanner',
      description: 'Calculates structural ATS score based on keyword densities, contact completeness, and readability indicators.',
      icon: BarChart3,
      color: 'text-violet-400 bg-violet-500/10',
    },
    {
      title: 'Bullet Point XYZ Improver',
      description: 'Rewrites weak bullets into quantified statements using the famous Google XYZ formula: Accomplished [X] measured by [Y] by doing [Z].',
      icon: Sparkles,
      color: 'text-indigo-400 bg-indigo-500/10',
    },
    {
      title: 'Grammar & Voice Audit',
      description: 'Prunes passive voice, repetitive formatting, and detects overused buzzwords like "synergistic team player".',
      icon: Languages,
      color: 'text-pink-400 bg-pink-500/10',
    },
    {
      title: 'Recruiter Direct Score',
      description: 'Calculates hiring probability, overall letter grades, and returns detailed reviews representing elite recruiters.',
      icon: UserCheck,
      color: 'text-emerald-400 bg-emerald-500/10',
    },
    {
      title: 'Skills Gap Detector',
      description: 'Cross-checks listed technologies with targeted career tracks to recommend missing modern keywords.',
      icon: Layers,
      color: 'text-amber-400 bg-amber-500/10',
    },
    {
      title: 'Structure & Whitespace Review',
      description: 'Ensures optimal hierarchy, font selection density, and balanced section ordering to secure high readability.',
      icon: Layout,
      color: 'text-blue-400 bg-blue-500/10',
    },
  ];

  return (
    <section className="bg-[#050508] py-20 sm:py-28 border-t border-white/10" id="features">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-black tracking-tight text-white sm:text-4xl">
            SaaS Feature Suite
          </h2>
          <p className="mt-4 text-base text-slate-400">
            Packed with premium resume intelligence designed to crack the code of both automated filters and human eyes.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-white/10 bg-slate-900/40 p-6 backdrop-blur-md hover:border-white/25 hover:bg-slate-900/60 transition-all flex flex-col justify-between group"
            >
              <div>
                <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${feature.color} mb-6`}>
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-white group-hover:text-indigo-400 transition-colors">
                  {feature.title}
                </h3>
                <p className="mt-3 text-sm text-slate-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
              <div className="mt-6 flex items-center text-xs font-bold text-slate-500 group-hover:text-slate-300 cursor-pointer">
                Learn more
                <span className="ml-1 transition-transform group-hover:translate-x-1">→</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
