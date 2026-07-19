import React from 'react';
import { UploadCloud, FileText, ClipboardCopy, X, Sparkles, Flame, CheckCircle, AlertCircle } from 'lucide-react';
import { extractTextFromPdf } from '../utils/pdfParser';

interface ResumeUploadProps {
  onAnalyzeStart: (text: string, fileName: string) => void;
  isLoading: boolean;
  mode: 'professional' | 'roast';
  setMode: (mode: 'professional' | 'roast') => void;
}

export default function ResumeUpload({
  onAnalyzeStart,
  isLoading,
  mode,
  setMode,
}: ResumeUploadProps) {
  const [isDragActive, setIsDragActive] = React.useState(false);
  const [file, setFile] = React.useState<File | null>(null);
  const [pastedText, setPastedText] = React.useState('');
  const [inputMethod, setInputMethod] = React.useState<'file' | 'paste'>('file');
  const [parseProgress, setParseProgress] = React.useState(0);
  const [parseStatus, setParseStatus] = React.useState('');
  const [errorMsg, setErrorMsg] = React.useState('');

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setIsDragActive(true);
    } else if (e.type === 'dragleave') {
      setIsDragActive(false);
    }
  };

  const processFile = async (selectedFile: File) => {
    if (selectedFile.type !== 'application/pdf') {
      setErrorMsg('Only PDF resumes are supported.');
      return;
    }
    setErrorMsg('');
    setFile(selectedFile);
    setParseStatus('Ready to analyze');
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      await processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      await processFile(e.target.files[0]);
    }
  };

  const triggerAnalysis = async () => {
    if (inputMethod === 'file') {
      if (!file) {
        setErrorMsg('Please upload a PDF resume first.');
        return;
      }
      try {
        setParseProgress(5);
        setParseStatus('Reading PDF file structure...');
        setErrorMsg('');

        const arrayBuffer = await file.arrayBuffer();
        const extractedText = await extractTextFromPdf(arrayBuffer, (percent) => {
          setParseProgress(20 + percent * 0.5); // Scaled
        });

        setParseProgress(80);
        setParseStatus('Sending text to AI Recruiter...');
        onAnalyzeStart(extractedText, file.name);
      } catch (err: any) {
        setParseProgress(0);
        setParseStatus('');
        setErrorMsg(err.message || 'Failed to extract text from your PDF.');
      }
    } else {
      if (!pastedText.trim()) {
        setErrorMsg('Please paste your resume text first.');
        return;
      }
      if (pastedText.length < 150) {
        setErrorMsg('Your resume text seems too short to analyze.');
        return;
      }
      setErrorMsg('');
      onAnalyzeStart(pastedText, 'Pasted Resume Text');
    }
  };

  const clearSelection = () => {
    setFile(null);
    setParseProgress(0);
    setParseStatus('');
    setErrorMsg('');
  };

  return (
    <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8" id="upload-panel">
      <div className="rounded-3xl border border-white/10 bg-slate-900/40 p-6 sm:p-10 backdrop-blur-xl shadow-2xl">
        {/* Toggle between upload PDF or paste text */}
        <div className="mb-8 flex justify-center space-x-1 rounded-full bg-[#050508]/80 p-1 border border-white/10 max-w-sm mx-auto">
          <button
            onClick={() => { setInputMethod('file'); setErrorMsg(''); }}
            className={`flex-1 rounded-full py-2 text-xs font-bold transition-all flex items-center justify-center gap-2 ${
              inputMethod === 'file'
                ? 'bg-gradient-to-r from-indigo-600 to-fuchsia-500 text-white shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <FileText className="h-4 w-4" />
            Upload PDF
          </button>
          <button
            onClick={() => { setInputMethod('paste'); setErrorMsg(''); }}
            className={`flex-1 rounded-full py-2 text-xs font-bold transition-all flex items-center justify-center gap-2 ${
              inputMethod === 'paste'
                ? 'bg-gradient-to-r from-indigo-600 to-fuchsia-500 text-white shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <ClipboardCopy className="h-4 w-4" />
            Copy Paste Text
          </button>
        </div>

        {/* Dynamic Uploader container */}
        {inputMethod === 'file' ? (
          <div>
            {!file ? (
              <div
                onDragEnter={handleDrag}
                onDragOver={handleDrag}
                onDragLeave={handleDrag}
                onDrop={handleDrop}
                className={`group relative flex flex-col items-center justify-center rounded-2xl border-2 border-dashed p-10 text-center transition-all cursor-pointer ${
                  isDragActive
                    ? 'border-indigo-500 bg-indigo-500/10'
                    : 'border-white/10 hover:border-white/20 bg-[#050508]/40'
                }`}
                id="drop-zone"
              >
                <input
                  type="file"
                  id="file-upload-input"
                  accept=".pdf"
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  onChange={handleFileChange}
                />
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/2 border border-white/5 group-hover:scale-110 transition-transform">
                  <UploadCloud className="h-8 w-8 text-indigo-400" />
                </div>
                <h3 className="mt-6 text-lg font-bold text-white">
                  Drag and drop your PDF resume here
                </h3>
                <p className="mt-2 text-sm text-slate-400 max-w-sm mx-auto">
                  Support standard single or multi-page resumes. Standard PDF text layer is parsed directly.
                </p>
                <span className="mt-6 inline-flex items-center rounded-full bg-indigo-500/10 px-4 py-1.5 text-xs font-bold text-indigo-300 border border-indigo-500/10">
                  Click to Browse Files
                </span>
              </div>
            ) : (
              <div className="rounded-2xl border border-white/10 bg-[#050508]/60 p-6 flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400">
                    <FileText className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white truncate max-w-[200px] sm:max-w-md">
                      {file.name}
                    </h4>
                    <p className="text-xs text-slate-400">
                      {(file.size / 1024 / 1024).toFixed(2)} MB • {parseStatus}
                    </p>
                  </div>
                </div>
                <button
                  onClick={clearSelection}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        ) : (
          <div>
            <textarea
              value={pastedText}
              onChange={(e) => setPastedText(e.target.value)}
              placeholder="Paste your raw resume text content here... (e.g. contact info, work history, skills, project links)"
              className="w-full h-64 rounded-2xl border border-white/10 bg-[#050508]/60 p-5 text-sm text-slate-200 placeholder-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-all font-mono leading-relaxed"
            />
          </div>
        )}

        {/* Error Feedback */}
        {errorMsg && (
          <div className="mt-6 flex items-center gap-3 rounded-2xl border border-rose-500/20 bg-rose-500/5 p-4 text-xs font-medium text-rose-400 animate-shake">
            <AlertCircle className="h-5 w-5 shrink-0" />
            {errorMsg}
          </div>
        )}

        {/* Progress Bar Loader */}
        {parseProgress > 0 && parseProgress < 85 && (
          <div className="mt-6">
            <div className="flex justify-between text-xs text-slate-400 mb-2">
              <span className="font-semibold">{parseStatus}</span>
              <span>{Math.round(parseProgress)}%</span>
            </div>
            <div className="h-1.5 w-full bg-[#050508] rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-indigo-500 to-fuchsia-500 transition-all duration-300"
                style={{ width: `${parseProgress}%` }}
              />
            </div>
          </div>
        )}

        {/* Mode & Roast Trigger Actions */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between border-t border-white/5 pt-6 gap-4">
          <div className="flex items-center space-x-3">
            <span className="text-xs font-bold text-slate-400">Tone Select:</span>
            <div className="inline-flex rounded-full bg-[#050508] p-1 border border-white/10">
              <button
                onClick={() => setMode('professional')}
                className={`rounded-full px-4 py-1.5 text-xs font-bold transition-all flex items-center gap-1 ${
                  mode === 'professional' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-950/40' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                💼 Professional
              </button>
              <button
                onClick={() => setMode('roast')}
                className={`rounded-full px-4 py-1.5 text-xs font-bold transition-all flex items-center gap-1 ${
                  mode === 'roast' ? 'bg-gradient-to-r from-orange-600 to-fuchsia-600 text-white shadow-lg shadow-orange-950/40' : 'text-slate-400 hover:text-orange-300'
                }`}
              >
                🔥 Brutal Roast
              </button>
            </div>
          </div>

          <button
            onClick={triggerAnalysis}
            disabled={isLoading}
            className={`w-full sm:w-auto relative inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-sm font-bold text-white transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-slate-950 ${
              isLoading
                ? 'bg-slate-800 text-slate-400 cursor-not-allowed border border-white/10'
                : mode === 'roast'
                  ? 'bg-gradient-to-r from-orange-600 to-fuchsia-600 hover:from-orange-500 hover:to-fuchsia-500 shadow-lg shadow-orange-500/20'
                  : 'bg-gradient-to-r from-indigo-600 to-fuchsia-500 hover:from-indigo-500 hover:to-fuchsia-400 shadow-lg shadow-indigo-500/20'
            }`}
            id="btn-trigger-roast"
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin h-4 w-4 text-slate-400" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Evaluating...
              </span>
            ) : mode === 'roast' ? (
              <>
                <Flame className="h-4 w-4 animate-bounce text-amber-200" />
                Savage Roast My Resume 🔥
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4 animate-pulse" />
                Analyze with Recruiter AI
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
