'use client';

import React, { useState, useEffect } from 'react';
import { Language, PYQQuestion, ExamAgency, PrelimsPaperMeta, PaperStage } from '@/types';
import { PYQ_QUESTIONS } from '@/data/pyqQuestions';
import { PRELIMS_PAPERS_ARCHIVE } from '@/data/prelimsPapersArchive';
import { getPaperQuestions } from '@/data/papers';
import { SankalpPaperReader } from './SankalpPaperReader';
import {
  ArrowLeft,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  Download,
  ExternalLink,
  FileText,
  Filter,
  Layers,
  PenTool,
  Search,
  Sparkles,
  Star,
  Target,
  TrendingUp,
  X
} from 'lucide-react';

interface PracticeViewProps {
  language: Language;
  onBackToRoadmap: () => void;
  onReadConcept: (topicId: string) => void;
  initialPaperId?: string | null;
  onClearInitialPaper?: () => void;
}

export const PracticeView: React.FC<PracticeViewProps> = ({
  language,
  onBackToRoadmap,
  onReadConcept,
  initialPaperId,
  onClearInitialPaper,
}) => {
  // Active Authentic Government Question Paper Reader state (Full 200 Questions, White Book Theme)
  const [activeReadingPaper, setActiveReadingPaper] = useState<PrelimsPaperMeta | null>(null);

  // Primary Exam Agency Tab: 'GPSC' vs 'UPSC'
  const [selectedAgency, setSelectedAgency] = useState<ExamAgency>('GPSC');

  // Stage Filter: 'all' | 'Prelims' | 'Mains'
  const [selectedStage, setSelectedStage] = useState<'all' | PaperStage>('all');

  // Year Filter: 'all' | 2024 | 2023 ...
  const [selectedYear, setSelectedYear] = useState<number | 'all'>('all');

  // Bookmarked papers
  const [bookmarkedPaperIds, setBookmarkedPaperIds] = useState<string[]>([]);
  const [onlyBookmarked, setOnlyBookmarked] = useState<boolean>(false);

  useEffect(() => {
    try {
      const savedB = localStorage.getItem('sankalp_bookmarked_papers');
      if (savedB) setBookmarkedPaperIds(JSON.parse(savedB));
    } catch {}
  }, []);

  const handleToggleBookmark = (paperId: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setBookmarkedPaperIds((prev) => {
      const next = prev.includes(paperId) ? prev.filter((id) => id !== paperId) : [...prev, paperId];
      try {
        localStorage.setItem('sankalp_bookmarked_papers', JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  // Handle external navigation request (e.g. from Live Exam Tracker)
  useEffect(() => {
    if (initialPaperId) {
      const found = PRELIMS_PAPERS_ARCHIVE.find((p) => p.id === initialPaperId);
      if (found) {
        setActiveReadingPaper(found);
      }
      if (onClearInitialPaper) {
        onClearInitialPaper();
      }
    }
  }, [initialPaperId, onClearInitialPaper]);

  // Available years for current agency
  const agencyPapers = PRELIMS_PAPERS_ARCHIVE.filter((p) => p.examAgency === selectedAgency);
  const availableYears = Array.from(new Set(agencyPapers.map((p) => p.year))).sort((a, b) => b - a);

  // Filtered papers list
  const filteredPapers = agencyPapers.filter((paper) => {
    const matchesStage = selectedStage === 'all' || (paper.stage ? paper.stage === selectedStage : selectedStage === 'Prelims');
    const matchesYear = selectedYear === 'all' || paper.year === selectedYear;
    const matchesBookmark = !onlyBookmarked || bookmarkedPaperIds.includes(paper.id);
    return matchesStage && matchesYear && matchesBookmark;
  });

  // =========================================================================
  // AUTHENTIC GOVERNMENT QUESTION PAPER READER (WHITE THEME LIKE BOOKS)
  // =========================================================================
  if (activeReadingPaper) {
    const paperQuestions = getPaperQuestions(activeReadingPaper.id);
    const resolvedQuestions = paperQuestions.length > 0
      ? paperQuestions
      : PYQ_QUESTIONS.filter(
          (q) => q.examYear === activeReadingPaper.year && (q.examAgency ? q.examAgency === activeReadingPaper.examAgency : true)
        );

    return (
      <SankalpPaperReader
        paper={activeReadingPaper}
        questions={resolvedQuestions}
        language={language}
        onClose={() => setActiveReadingPaper(null)}
        onReadConcept={onReadConcept}
      />
    );
  }

  // =========================================================================
  // 4. MAIN SIMPLIFIED PAPERS CATALOG (GPSC vs UPSC TABS)
  // =========================================================================
  return (
    <div className="w-full space-y-6 animate-in fade-in duration-300">
      
      {/* Hero Header */}
      <div className="relative overflow-hidden p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-emerald-950 via-emerald-900 to-stone-950 text-white shadow-xl space-y-4 border border-emerald-800">
        <div className="absolute -right-10 -bottom-10 w-80 h-80 bg-emerald-400/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-semibold text-emerald-200">
            <Target className="w-3.5 h-3.5 text-emerald-300" />
            <span>{language === 'gu' ? 'અધિકૃત પાછલા વર્ષોના પ્રશ્નપત્રો' : 'Official Previous Year Papers Vault'}</span>
          </div>

          <button
            onClick={onBackToRoadmap}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold text-emerald-100 hover:text-white transition-all border border-white/15"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{language === 'gu' ? 'હોમ પર પાછા જાઓ' : 'Back to Home'}</span>
          </button>
        </div>

        <div className="space-y-1.5 max-w-3xl">
          <h1 className="text-xl sm:text-3xl font-black tracking-tight text-white">
            {language === 'gu' 
              ? 'GPSC અને UPSC અગાઉના વર્ષોના પ્રશ્નપત્રો (PYQ)' 
              : 'GPSC & UPSC Previous Year Question Papers (PYQ)'}
          </h1>
          <p className="text-emerald-100/90 text-xs sm:text-sm leading-relaxed">
            {language === 'gu'
              ? 'GPSC વર્ગ ૧/૨ અને UPSC સિવિલ સર્વિસીસના અધિકૃત પ્રશ્નપત્રો, ફાઇનલ આન્સર કી અને સંકલ્પ વિગતવાર સમજૂતી સાથે વાંચો અથવા જાતે ઉકેલો.'
              : 'Solve and study authentic official papers with verified final keys, bilingual options, and detailed conceptual explanations.'}
          </p>
        </div>

        {/* PRIMARY EXAM SWITCHER: GPSC vs UPSC */}
        <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-white/15">
          <button
            onClick={() => {
              setSelectedAgency('GPSC');
              setSelectedYear('all');
            }}
            className={`px-6 py-3 rounded-2xl text-xs sm:text-sm font-bold flex items-center gap-2.5 transition-all ${
              selectedAgency === 'GPSC'
                ? 'bg-white text-emerald-950 shadow-lg scale-102 ring-2 ring-emerald-300'
                : 'bg-emerald-950/60 text-emerald-100 hover:bg-emerald-950/90 border border-white/15'
            }`}
          >
            <span className="text-base sm:text-lg">🏛️</span>
            <span>{language === 'gu' ? 'GPSC પેપર્સ (ગુજરાત વહીવટી સેવા)' : 'GPSC Papers (Gujarat Civil Services)'}</span>
            <span className={`px-2 py-0.5 rounded-full text-[10px] ${
              selectedAgency === 'GPSC' ? 'bg-emerald-100 text-emerald-900 font-mono' : 'bg-white/10 text-emerald-200'
            }`}>
              {PRELIMS_PAPERS_ARCHIVE.filter((p) => p.examAgency === 'GPSC').length}
            </span>
          </button>

          <button
            onClick={() => {
              setSelectedAgency('UPSC');
              setSelectedYear('all');
            }}
            className={`px-6 py-3 rounded-2xl text-xs sm:text-sm font-bold flex items-center gap-2.5 transition-all ${
              selectedAgency === 'UPSC'
                ? 'bg-white text-emerald-950 shadow-lg scale-102 ring-2 ring-emerald-300'
                : 'bg-emerald-950/60 text-emerald-100 hover:bg-emerald-950/90 border border-white/15'
            }`}
          >
            <span className="text-base sm:text-lg">🇮🇳</span>
            <span>{language === 'gu' ? 'UPSC પેપર્સ (સંઘ લોક સેવા આયોગ)' : 'UPSC Papers (Civil Services IAS/IPS)'}</span>
            <span className={`px-2 py-0.5 rounded-full text-[10px] ${
              selectedAgency === 'UPSC' ? 'bg-emerald-100 text-emerald-900 font-mono' : 'bg-white/10 text-emerald-200'
            }`}>
              {PRELIMS_PAPERS_ARCHIVE.filter((p) => p.examAgency === 'UPSC').length}
            </span>
          </button>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* SIMPLE FILTER BAR: Stage (Prelims/Mains), Years, Bookmarks */}
      {/* ========================================================================= */}
      <div className="p-4 sm:p-5 rounded-3xl bg-white border border-stone-200 shadow-sm flex flex-wrap items-center justify-between gap-4">
        
        {/* Stage Tabs (Prelims vs Mains) */}
        <div className="flex items-center gap-1.5 p-1 bg-stone-100 rounded-2xl border border-stone-200">
          {[
            { id: 'all' as const, en: 'All Papers', gu: 'તમામ પેપર્સ' },
            { id: 'Prelims' as const, en: 'Prelims (પ્રિલિમ્સ)', gu: 'પ્રિલિમ્સ (Prelims)' },
            { id: 'Mains' as const, en: 'Mains (મેઈન્સ)', gu: 'મેઈન્સ (Mains)' },
          ].map((st) => (
            <button
              key={st.id}
              onClick={() => setSelectedStage(st.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                selectedStage === st.id
                  ? 'bg-white text-emerald-900 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              {language === 'gu' ? st.gu : st.en}
            </button>
          ))}
        </div>

        {/* Year Pills & Bookmark Toggle */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-stone-500 mr-1">
            {language === 'gu' ? 'વર્ષ:' : 'Year:'}
          </span>

          <button
            onClick={() => setSelectedYear('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              selectedYear === 'all'
                ? 'bg-emerald-800 text-white shadow-xs'
                : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
            }`}
          >
            {language === 'gu' ? 'બધા' : 'All'}
          </button>

          {availableYears.map((yr) => (
            <button
              key={yr}
              onClick={() => setSelectedYear(yr)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold font-mono transition-all ${
                selectedYear === yr
                  ? 'bg-emerald-800 text-white shadow-xs'
                  : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
              }`}
            >
              {yr}
            </button>
          ))}

          {/* Bookmarks Toggle */}
          <button
            onClick={() => setOnlyBookmarked(!onlyBookmarked)}
            className={`ml-2 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${
              onlyBookmarked
                ? 'bg-amber-400 text-stone-950 shadow-xs'
                : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
            }`}
          >
            <Star className={`w-3.5 h-3.5 ${onlyBookmarked ? 'fill-current' : 'text-amber-500'}`} />
            <span>{language === 'gu' ? `સેવ કરેલા (${bookmarkedPaperIds.length})` : `Saved (${bookmarkedPaperIds.length})`}</span>
          </button>
        </div>

      </div>

      {/* ========================================================================= */}
      {/* PAPERS CARD GRID: Clean, Responsive Presentation */}
      {/* ========================================================================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredPapers.map((paper) => {
          const isBookmarked = bookmarkedPaperIds.includes(paper.id);

          return (
            <article
              key={paper.id}
              className="group bg-white rounded-3xl border border-stone-200 hover:border-emerald-400 hover:shadow-lg transition-all p-6 sm:p-7 flex flex-col justify-between space-y-5"
            >
              {/* Top Row: Year, Stage, Key Verified Badge & Bookmark */}
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-emerald-800 text-white text-xs font-bold font-mono shadow-xs">
                      {paper.year}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-md bg-stone-100 text-stone-700 text-xs font-medium border border-stone-200">
                      {paper.stage || 'Prelims'}
                    </span>
                    {paper.advertisementNo && (
                      <span className="text-[11px] font-mono text-stone-500 bg-stone-50 px-2 py-0.5 rounded-md border border-stone-200">
                        {paper.advertisementNo}
                      </span>
                    )}
                    <span className="text-[11px] font-medium text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-md border border-emerald-200">
                      🇮🇳 ગુજરાતી • 🇬🇧 English
                    </span>
                  </div>

                  <button
                    onClick={(e) => handleToggleBookmark(paper.id, e)}
                    className="p-1.5 rounded-xl hover:bg-stone-100 transition-all text-stone-400 hover:text-amber-500"
                    title="Bookmark Paper"
                  >
                    <Star className={`w-4 h-4 ${isBookmarked ? 'fill-amber-400 text-amber-500' : ''}`} />
                  </button>
                </div>

                {/* Paper Title (Bilingual) */}
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-stone-900 group-hover:text-emerald-950 transition-colors leading-snug">
                    {language === 'gu' ? paper.examNameGu : paper.examNameEn}
                  </h2>
                  <p className="text-xs text-stone-600 mt-1">
                    {language === 'gu' ? paper.paperTypeGu : paper.paperTypeEn}
                  </p>
                </div>

                {/* Key Metrics: Questions, Marks, Duration, Negative */}
                <div className="grid grid-cols-4 gap-2 p-3 rounded-2xl bg-stone-50 border border-stone-200 text-center">
                  <div>
                    <span className="text-[10px] text-stone-400 uppercase font-medium block">
                      {language === 'gu' ? 'પ્રશ્નો' : 'Questions'}
                    </span>
                    <strong className="text-xs sm:text-sm font-mono text-stone-800 font-bold">
                      {paper.totalQuestions}
                    </strong>
                  </div>
                  <div>
                    <span className="text-[10px] text-stone-400 uppercase font-medium block">
                      {language === 'gu' ? 'કુલ ગુણ' : 'Marks'}
                    </span>
                    <strong className="text-xs sm:text-sm font-mono text-stone-800 font-bold">
                      {paper.totalMarks}
                    </strong>
                  </div>
                  <div>
                    <span className="text-[10px] text-stone-400 uppercase font-medium block">
                      {language === 'gu' ? 'સમય' : 'Time'}
                    </span>
                    <strong className="text-xs sm:text-sm font-mono text-stone-800 font-bold">
                      {paper.durationMinutes}m
                    </strong>
                  </div>
                  <div>
                    <span className="text-[10px] text-stone-400 uppercase font-medium block">
                      {language === 'gu' ? 'નેગેટિવ' : 'Negative'}
                    </span>
                    <strong className="text-xs sm:text-sm font-mono text-rose-600 font-bold">
                      {paper.examAgency === 'UPSC' ? '-0.66' : '-0.30'}
                    </strong>
                  </div>
                </div>

                {/* Subject Distribution Badges */}
                {paper.subjectBreakdown && paper.subjectBreakdown.length > 0 && (
                  <div className="space-y-1.5 pt-1">
                    <span className="text-[11px] font-medium text-stone-500">
                      {language === 'gu' ? 'વિષયવાર ગુણભાર:' : 'Subject Breakdown:'}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {paper.subjectBreakdown.map((s, sidx) => (
                        <span
                          key={sidx}
                          className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg text-[11px] bg-stone-100 text-stone-700 border border-stone-200"
                        >
                          <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: s.color }} />
                          <span>{language === 'gu' ? s.subjectGu : s.subjectEn}</span>
                          <strong className="font-mono text-stone-900 font-bold ml-0.5">({s.questionCount})</strong>
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom Actions: Open Paper (Primary) & Direct Download */}
              <div className="pt-4 border-t border-stone-100 flex flex-wrap items-center justify-between gap-3">
                
                {/* PRIMARY ACTION: Open Official Government 200-Question Paper */}
                <button
                  onClick={() => setActiveReadingPaper(paper)}
                  className="flex-1 sm:flex-initial px-5 py-2.5 rounded-2xl bg-emerald-800 hover:bg-emerald-700 text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-xs transition-all hover:scale-101"
                >
                  <FileText className="w-4 h-4" />
                  <span>{language === 'gu' ? `અધિકૃત સરકારી પ્રશ્નપત્ર (${paper.totalQuestions} પ્રશ્નો)` : `Official Govt Paper (${paper.totalQuestions} Qs)`}</span>
                </button>

                {/* Direct Download Button */}
                <a
                  href={paper.sankalpPdfUrl || `/papers/${paper.id}.pdf`}
                  download={`${paper.id}.pdf`}
                  className="p-2 sm:px-4 sm:py-2.5 rounded-2xl bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-semibold flex items-center gap-2 transition-all border border-stone-200"
                  title="Download Official Paper PDF"
                >
                  <Download className="w-4 h-4 text-emerald-800" />
                  <span>{language === 'gu' ? 'PDF ડાઉનલોડ' : 'Download PDF'}</span>
                </a>

              </div>
            </article>
          );
        })}
      </div>

      {filteredPapers.length === 0 && (
        <div className="p-12 text-center bg-white rounded-3xl border border-stone-200 space-y-3">
          <FileText className="w-12 h-12 text-stone-300 mx-auto" />
          <h3 className="text-base font-bold text-stone-800">
            {language === 'gu' ? 'પસંદ કરેલ ફિલ્ટરમાં કોઈ પેપર મળ્યું નથી' : 'No Papers Found'}
          </h3>
          <p className="text-xs text-stone-500">
            {language === 'gu' ? 'કૃપા કરીને અન્ય વર્ષ અથવા પરીક્ષા પસંદ કરો.' : 'Please choose another year or exam filter.'}
          </p>
        </div>
      )}

    </div>
  );
};
