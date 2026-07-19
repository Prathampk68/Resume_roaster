import React from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

export default function FAQ() {
  const faqs = [
    {
      q: 'Will you sell my resume details or keep my data?',
      a: 'Absolutely not. Your privacy is paramount. We parse your PDF directly in your browser, and only securely stream the parsed plain text to the Gemini API on our backend. No data is stored permanently unless you decide to keep it in your local browser storage history.',
    },
    {
      q: 'What is the "Brutal Roast" mode 🔥?',
      a: 'It’s a fun, engaging way to look at your resume mistakes. Traditional reviews can be dull. Toggling Brutal Roast tells our AI Recruiter to be sarcastic, funny, and direct. It exposes cliché phrases, simple school projects, or formatting disasters with rich humor, making the feedback far more memorable.',
    },
    {
      q: 'Is the ATS score realistic?',
      a: 'Yes. Our algorithm mimics the scoring methodologies of modern Applicant Tracking Systems (like Greenhouse, Workday, and Lever). We check for keyword match ratios, bullet point metric density, section header parsing, standard PDF fonts, and readable structures.',
    },
    {
      q: 'Can I re-download the improved bullets?',
      a: 'Yes, inside the Analysis Dashboard you can view side-by-side comparisons of your weak vs. improved bullets, copy them instantly with a single click, and even generate complete cover letters or updated summary taglines.',
    },
  ];

  const [openIdx, setOpenIdx] = React.useState<number | null>(null);

  return (
    <section className="bg-[#050508] py-20 sm:py-28 border-t border-white/10" id="faq">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-black tracking-tight text-white sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-base text-slate-400">
            Everything you need to know about the AI-powered recruiter.
          </p>
        </div>

        <div className="mt-12 space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl border border-white/10 bg-slate-900/40 backdrop-blur-md overflow-hidden hover:border-white/20 transition-all"
              >
                <button
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between px-6 py-5 text-left text-white hover:bg-white/5 transition-all"
                >
                  <span className="font-semibold text-base flex items-center gap-3">
                    <HelpCircle className="h-5 w-5 text-indigo-400 shrink-0" />
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 text-slate-400 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-indigo-400' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-slate-300 text-sm leading-relaxed border-t border-white/10 pt-4 bg-[#050508]/40">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
