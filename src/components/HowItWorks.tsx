import { FileUp, Eye, Flame, FileCheck } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      id: '01',
      title: 'Upload Resume',
      description: 'Drag & drop your PDF resume or copy-paste plain text directly into our secure scanner.',
      icon: FileUp,
      color: 'text-violet-400 bg-violet-500/10 border-violet-500/20',
    },
    {
      id: '02',
      title: 'Choose Your Flavor',
      description: 'Select "Professional Feedback" for crisp constructive advice, or toggle "Brutal Roast 🔥" for hilarious, savage critique.',
      icon: Flame,
      color: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
    },
    {
      id: '03',
      title: 'Get Deep AI Analysis',
      description: 'Gemini instantly computes ATS compliance, grammar scores, skills gap, and recruiter letter grades.',
      icon: Eye,
      color: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
    },
    {
      id: '04',
      title: 'Upgrade and Land Interviews',
      description: 'Use the interactive Bullet Point Improver to swap out weak statements for Google-XYZ-style metrics.',
      icon: FileCheck,
      color: 'text-pink-400 bg-pink-500/10 border-pink-500/20',
    },
  ];

  return (
    <section className="bg-[#050508] py-20 sm:py-28 border-t border-white/10" id="how-it-works">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-black tracking-tight text-white sm:text-4xl">
            How It Works
          </h2>
          <p className="mt-4 text-base text-slate-400">
            Four simple steps to transform your resume from a boring draft into a high-powered interview magnet.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <div
              key={step.id}
              className="relative rounded-2xl border border-white/10 bg-slate-900/40 p-6 backdrop-blur-md hover:border-white/25 transition-all group"
            >
              <div className="flex items-center justify-between">
                <span className="text-3xl font-black text-slate-800 group-hover:text-slate-600 transition-colors">
                  {step.id}
                </span>
                <div className={`flex h-12 w-12 items-center justify-center rounded-xl border ${step.color}`}>
                  <step.icon className="h-6 w-6" />
                </div>
              </div>
              <h3 className="mt-6 text-lg font-bold text-white">
                {step.title}
              </h3>
              <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
