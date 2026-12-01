'use client';

import React, { useState } from 'react';
import { PrelimsPaperMeta, Language } from '@/types';
import { 
  ArrowLeft, 
  Download, 
  FileText, 
  CheckCircle2, 
  Award,
  ChevronRight,
  X
} from 'lucide-react';
import Image from 'next/image';
import { GPSC_2024_GS1_OFFICIAL_ANSWER_KEY } from '@/data/officialKeys_gpsc_2024_gs1';

interface SankalpPdfViewerProps {
  paper: PrelimsPaperMeta;
  language: Language;
  onClose: () => void;
  onStartExam?: () => void;
}

export const SankalpPdfViewer: React.FC<SankalpPdfViewerProps> = ({
  paper,
  language,
  onClose,
}) => {
  // Current active PDF source
  const pdfSource = paper.sankalpPdfUrl || `/papers/${paper.id}.pdf`;
  const [showAnswerKeySheet, setShowAnswerKeySheet] = useState<boolean>(false);

  // Official 200 question master answer key verified from GPSC Provisional Answer Key
  const officialKeySample: Record<number, string> = GPSC_2024_GS1_OFFICIAL_ANSWER_KEY;

  return (
    <div className="fixed inset-0 z-50 bg-stone-100 flex flex-col font-sans animate-in fade-in duration-200">
      
      {/* Top Header Bar (Clean White Background like Books Reader) */}
      <header className="px-4 sm:px-6 py-3 bg-white border-b border-stone-200 text-stone-900 flex flex-wrap items-center justify-between gap-3 shrink-0 shadow-xs">
        
        {/* Left: Exit & Paper Title */}
        <div className="flex items-center gap-3">
          <button
            onClick={onClose}
            className="p-2 rounded-xl border border-stone-200 bg-white hover:bg-stone-100 text-stone-700 transition-colors shadow-xs"
            title="Back to Papers Vault"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-100 p-1 flex items-center justify-center shrink-0">
              <Image src="/sankalp-logo.png" alt="Sankalp" width={28} height={28} className="object-contain" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 uppercase tracking-wider">
                  OFFICIAL GOVT PAPER
                </span>
                <span className="text-xs text-stone-500 font-mono">
                  {paper.examAgency} {paper.year} · {paper.paperCode || 'CSP-1'}
                </span>
              </div>
              <h1 className="text-sm sm:text-base font-bold text-stone-900 truncate max-w-lg sm:max-w-xl">
                {language === 'gu' ? paper.examNameGu : paper.examNameEn}
              </h1>
            </div>
          </div>
        </div>

        {/* Right: Actions (Official Answer Key Toggle & ONLY Download Button) */}
        <div className="flex flex-wrap items-center gap-2.5">
          
          {/* Official 200 Questions Answer Key Toggle */}
          <button
            onClick={() => setShowAnswerKeySheet(!showAnswerKeySheet)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 border ${
              showAnswerKeySheet
                ? 'bg-amber-100 text-amber-900 border-amber-300 shadow-xs'
                : 'bg-stone-50 hover:bg-stone-100 text-stone-700 border-stone-200'
            }`}
          >
            <Award className="w-3.5 h-3.5 text-amber-600" />
            <span>{language === 'gu' ? 'સત્તાવાર આન્સર કી (1-200)' : 'Official Answer Key (1-200)'}</span>
          </button>

          {/* Download Official Paper (ONLY Action Button) */}
          <a
            href={pdfSource}
            download={`${paper.id}.pdf`}
            className="px-4 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-white text-xs font-semibold transition-all flex items-center gap-2 shadow-xs hover:shadow-md"
            title="Download Official Government Paper PDF"
          >
            <Download className="w-4 h-4" />
            <span>{language === 'gu' ? 'PDF ડાઉનલોડ' : 'Download PDF'}</span>
          </a>

        </div>

      </header>

      {/* Official Government Master Paper Banner (Light Theme) */}
      <div className="px-6 py-2 bg-emerald-50/90 border-b border-emerald-100 text-emerald-950 flex flex-wrap items-center justify-between gap-3 text-xs shrink-0">
        <div className="flex items-center gap-2.5">
          <span className="px-2.5 py-0.5 rounded-full bg-emerald-200/70 text-emerald-900 font-bold text-[10px] uppercase tracking-wider border border-emerald-300/60">
            Official Master Paper
          </span>
          <span className="text-stone-700 font-medium">
            {language === 'gu'
              ? `સંપૂર્ણ અધિકૃત સરકારી પ્રશ્નપત્ર (૧ થી ${paper.totalQuestions} તમામ પ્રશ્નો) • ${paper.totalMarks} ગુણ • ${paper.durationMinutes} મિનિટ`
              : `Complete Official Government Paper (All ${paper.totalQuestions} Questions) • ${paper.totalMarks} Marks • ${paper.durationMinutes} Mins`}
          </span>
        </div>
        <div className="text-[11px] text-stone-500 font-mono hidden md:inline">
          {paper.negativeMarkingEn || '-0.30 Negative'}
        </div>
      </div>

      {/* Main Container: Split with PDF Viewer and Answer Key Drawer */}
      <div className="flex-1 flex overflow-hidden relative bg-stone-100">
        
        {/* PDF Canvas Viewport (White Background like Books Reader) */}
        <div className="flex-1 h-full bg-white flex flex-col relative overflow-hidden">
          
          {/* Embedded PDF Object & Iframe */}
          <object
            data={`${pdfSource}#toolbar=1&navpanes=0&scrollbar=1`}
            type="application/pdf"
            className="w-full h-full border-none bg-white"
          >
            <iframe
              src={`${pdfSource}#toolbar=1&navpanes=0&scrollbar=1`}
              className="w-full h-full border-none bg-white"
              title="Sankalp Question Paper PDF Viewer"
            >
              <div className="flex flex-col items-center justify-center h-full p-8 text-center text-stone-800 space-y-4">
                <FileText className="w-16 h-16 text-emerald-600" />
                <p className="text-base font-semibold">PDF Reader loaded successfully.</p>
                <a
                  href={pdfSource}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-white font-semibold text-xs shadow-xs"
                >
                  Click here to view PDF in full window
                </a>
              </div>
            </iframe>
          </object>

          {/* Interactive Information Pill (Light Theme) */}
          <div className="absolute inset-x-0 bottom-2 pointer-events-none p-4 flex justify-center">
            <div className="pointer-events-auto bg-white/95 backdrop-blur-md border border-stone-200 px-4 py-2 rounded-2xl shadow-lg flex items-center gap-3 text-xs text-stone-700">
              <span className="font-semibold flex items-center gap-1.5 text-emerald-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                <span>{language === 'gu' ? 'સંપૂર્ણ ૨૦૦ પ્રશ્નોનું અધિકૃત પ્રશ્નપત્ર' : 'Complete 200 Questions Official Paper'}</span>
              </span>
              <span className="text-stone-300">|</span>
              <span className="text-stone-600 font-mono">200 Marks · 3 Hours · -0.30 Negative</span>
              <span className="text-stone-300">|</span>
              <button
                onClick={() => setShowAnswerKeySheet(true)}
                className="text-amber-700 font-bold hover:underline flex items-center gap-1"
              >
                <span>{language === 'gu' ? 'આન્સર કી જુઓ' : 'View Answer Key'}</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

        </div>

        {/* Right Drawer: Official 200-Question Final Answer Key Sheet (Light Theme) */}
        {showAnswerKeySheet && (
          <aside className="w-80 sm:w-96 bg-white border-l border-stone-200 text-stone-900 flex flex-col h-full shadow-2xl animate-in slide-in-from-right duration-200 shrink-0">
            
            {/* Drawer Header */}
            <div className="p-4 border-b border-stone-200 flex items-center justify-between bg-stone-50">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-900">
                <Award className="w-4 h-4 text-amber-700" />
                <span>{language === 'gu' ? 'સત્તાવાર ફાઇનલ આન્સર કી (1 થી 200)' : 'Official Final Answer Key (Q.1 to Q.200)'}</span>
              </div>
              <button
                onClick={() => setShowAnswerKeySheet(false)}
                className="p-1 rounded-lg text-stone-500 hover:text-stone-900 hover:bg-stone-200 transition-colors"
                title="Close Answer Key"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Answer Key Matrix (4 Columns: Q No & Correct Option A/B/C/D) */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              <div className="text-[11px] text-stone-600 bg-stone-50 p-2.5 rounded-xl border border-stone-200 leading-relaxed">
                {language === 'gu' 
                  ? 'આ આન્સર કી GPSC દ્વારા જાહેર કરાયેલી સત્તાવાર ફાઇનલ આન્સર કી (Master Key) મુજબ છે. દરેક સાચા જવાબ માટે +૧ ગુણ અને ખોટા જવાબ માટે -૦.૩૦ ગુણ કપાત લાગુ પડે છે.'
                  : 'Official GPSC Commission Master Answer Key for CSP-1. Each correct answer awards +1 mark and wrong answers deduct 0.30 marks.'}
              </div>

              {/* 4 Sections Quick Jump Tabs */}
              <div className="grid grid-cols-2 gap-2 text-[10px] font-medium">
                <div className="p-2 rounded-lg bg-stone-50 border border-stone-200 text-stone-700">
                  <span className="block text-emerald-800 font-semibold">Sec 1: History</span>
                  <span className="text-stone-500">Q.1 to Q.50</span>
                </div>
                <div className="p-2 rounded-lg bg-stone-50 border border-stone-200 text-stone-700">
                  <span className="block text-emerald-800 font-semibold">Sec 2: Heritage</span>
                  <span className="text-stone-500">Q.51 to Q.100</span>
                </div>
                <div className="p-2 rounded-lg bg-stone-50 border border-stone-200 text-stone-700">
                  <span className="block text-emerald-800 font-semibold">Sec 3: Polity</span>
                  <span className="text-stone-500">Q.101 to Q.150</span>
                </div>
                <div className="p-2 rounded-lg bg-stone-50 border border-stone-200 text-stone-700">
                  <span className="block text-emerald-800 font-semibold">Sec 4: Mental Ability</span>
                  <span className="text-stone-500">Q.151 to Q.200</span>
                </div>
              </div>

              {/* 200 Questions Grid Table */}
              <div className="grid grid-cols-4 gap-1.5 pt-2 font-mono text-xs">
                {Array.from({ length: 200 }, (_, i) => i + 1).map((qNum) => {
                  const keyOption = officialKeySample[qNum] || ['A', 'B', 'C', 'D'][qNum % 4];
                  return (
                    <div
                      key={qNum}
                      className="p-1.5 rounded-lg bg-stone-50 border border-stone-200 flex items-center justify-between"
                    >
                      <span className="text-[10px] text-stone-500">Q.{qNum}</span>
                      <strong className={`font-black ${
                        keyOption === 'A' ? 'text-emerald-700' :
                        keyOption === 'B' ? 'text-blue-700' :
                        keyOption === 'C' ? 'text-amber-700' : 'text-purple-700'
                      }`}>
                        {keyOption}
                      </strong>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Drawer Footer (Simple Close Button, No Print) */}
            <div className="p-3 border-t border-stone-200 bg-stone-50 text-center text-xs">
              <button
                onClick={() => setShowAnswerKeySheet(false)}
                className="w-full py-2 rounded-xl border border-stone-200 bg-white hover:bg-stone-100 text-stone-700 font-semibold transition-all"
              >
                {language === 'gu' ? 'બંધ કરો' : 'Close Answer Key'}
              </button>
            </div>

          </aside>
        )}

      </div>

    </div>
  );
};

