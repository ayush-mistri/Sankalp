'use client';

import React, { useEffect, useMemo, useState } from 'react';
import {
  CurrentAffairExamTarget,
  CurrentAffairItem,
  CurrentAffairStage,
  Language,
} from '@/types';
import {
  CURRENT_AFFAIRS,
  CURRENT_AFFAIRS_MONTHS,
  CURRENT_AFFAIRS_SOURCES,
} from '@/data/currentAffairs';
import {
  Award,
  BookOpen,
  Bookmark,
  BookmarkCheck,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Download,
  ExternalLink,
  FileText,
  Filter,
  Globe,
  HelpCircle,
  Landmark,
  Layers,
  Newspaper,
  PenTool,
  RotateCcw,
  Search,
  Sparkles,
  Tag,
} from 'lucide-react';

interface CurrentAffairsViewProps {
  language: Language;
  onGoToBooks?: () => void;
}

type NavTab =
  | 'daily'
  | 'gujarat'
  | 'national_international'
  | 'science_tech'
  | 'monthly'
  | 'quiz'
  | 'saved';

type NatIntlSubFilter = 'all' | 'national' | 'international';

const BOOKMARKS_STORAGE_KEY = 'sankalp_ca_bookmarks_v1';
const COMPLETED_STORAGE_KEY = 'sankalp_ca_completed_v1';

const CATEGORY_LABELS: Record<
  CurrentAffairItem['category'],
  { en: string; gu: string; badgeClass: string }
> = {
  gujarat: {
    en: 'Gujarat',
    gu: 'ગુજરાત',
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
  },
  national: {
    en: 'National',
    gu: 'રાષ્ટ્રીય',
    badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  },
  international: {
    en: 'International',
    gu: 'આંતરરાષ્ટ્રીય',
    badgeClass: 'bg-sky-50 text-sky-800 border-sky-200',
  },
  science_tech: {
    en: 'Science & Tech',
    gu: 'વિજ્ઞાન અને ટેકનોલોજી',
    badgeClass: 'bg-violet-50 text-violet-800 border-violet-200',
  },
};

export const CurrentAffairsView: React.FC<CurrentAffairsViewProps> = ({
  language,
  onGoToBooks,
}) => {
  const [activeNav, setActiveNav] = useState<NavTab>('daily');
  const [natIntlSub, setNatIntlSub] = useState<NatIntlSubFilter>('all');

  // Filters & Search
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [examFilter, setExamFilter] = useState<'all' | CurrentAffairExamTarget>('all');
  const [stageFilter, setStageFilter] = useState<'all' | CurrentAffairStage>('all');
  const [monthFilter, setMonthFilter] = useState<string>('all');

  // Local language toggle (synced with global language initially, user can toggle anytime)
  const [localLang, setLocalLang] = useState<Language>(language);
  useEffect(() => {
    setLocalLang(language);
  }, [language]);
  const isGu = localLang === 'gu';

  // Expanded articles (first article expanded by default for immediate reading)
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    [CURRENT_AFFAIRS[0]?.id || '']: true,
  });

  // Persisted Bookmarks & Completed Articles
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);
  const [completedIds, setCompletedIds] = useState<string[]>([]);

  useEffect(() => {
    try {
      const savedBookmarks = localStorage.getItem(BOOKMARKS_STORAGE_KEY);
      if (savedBookmarks) setBookmarkedIds(JSON.parse(savedBookmarks));
      const savedCompleted = localStorage.getItem(COMPLETED_STORAGE_KEY);
      if (savedCompleted) setCompletedIds(JSON.parse(savedCompleted));
    } catch {
      // ignore storage errors
    }
  }, []);

  const toggleBookmark = (id: string) => {
    setBookmarkedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        localStorage.setItem(BOOKMARKS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const toggleCompleted = (id: string) => {
    setCompletedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        localStorage.setItem(COMPLETED_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Inline MCQ selections (questionId -> optionId)
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, string>>({});

  // Monthly Magazine selected month
  const [selectedMagazineMonth, setSelectedMagazineMonth] = useState<string>(
    CURRENT_AFFAIRS_MONTHS[0].key
  );

  // Quiz Tab state
  const [quizScope, setQuizScope] = useState<'daily' | 'monthly'>('daily');
  const [quizMonth, setQuizMonth] = useState<string>(CURRENT_AFFAIRS_MONTHS[0].key);
  const [quizSelections, setQuizSelections] = useState<Record<string, string>>({});
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);

  // Filtered articles for study tabs
  const filteredArticles = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return CURRENT_AFFAIRS.filter((item) => {
      // Section filter
      if (activeNav === 'gujarat' && item.category !== 'gujarat') return false;
      if (activeNav === 'science_tech' && item.category !== 'science_tech') return false;
      if (activeNav === 'national_international') {
        if (natIntlSub === 'national' && item.category !== 'national') return false;
        if (natIntlSub === 'international' && item.category !== 'international') return false;
        if (
          natIntlSub === 'all' &&
          item.category !== 'national' &&
          item.category !== 'international'
        ) {
          return false;
        }
      }
      if (activeNav === 'saved' && !bookmarkedIds.includes(item.id)) return false;

      // Exam Target filter
      if (examFilter !== 'all') {
        if (examFilter === 'Both' && item.examTarget !== 'Both') return false;
        if (
          examFilter !== 'Both' &&
          item.examTarget !== examFilter &&
          item.examTarget !== 'Both'
        ) {
          return false;
        }
      }

      // Stage filter
      if (stageFilter !== 'all') {
        if (stageFilter === 'Both' && item.stage !== 'Both') return false;
        if (stageFilter !== 'Both' && item.stage !== stageFilter && item.stage !== 'Both') {
          return false;
        }
      }

      // Month filter
      if (monthFilter !== 'all' && item.monthKey !== monthFilter) return false;

      // Search query (headline, topic, date, explanation, facts)
      if (query) {
        const haystack = [
          item.headlineEn,
          item.headlineGu,
          item.topicTagEn,
          item.topicTagGu,
          item.date,
          item.isoDate,
          item.monthLabelEn,
          item.whatHappenedEn,
          item.whatHappenedGu,
          item.detailedExplanationEn,
          item.sourceName,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }

      return true;
    }).sort((a, b) => b.isoDate.localeCompare(a.isoDate));
  }, [
    activeNav,
    natIntlSub,
    bookmarkedIds,
    examFilter,
    stageFilter,
    monthFilter,
    searchQuery,
  ]);

  // Articles for Monthly Magazine tab
  const magazineArticles = useMemo(
    () =>
      CURRENT_AFFAIRS.filter((item) => item.monthKey === selectedMagazineMonth).sort((a, b) =>
        b.isoDate.localeCompare(a.isoDate)
      ),
    [selectedMagazineMonth]
  );

  const selectedMonthMeta = useMemo(
    () =>
      CURRENT_AFFAIRS_MONTHS.find((m) => m.key === selectedMagazineMonth) ||
      CURRENT_AFFAIRS_MONTHS[0],
    [selectedMagazineMonth]
  );

  // Quiz questions derived from articles
  const quizQuestions = useMemo(() => {
    const sourceArticles =
      quizScope === 'daily'
        ? CURRENT_AFFAIRS.slice(0, 4)
        : CURRENT_AFFAIRS.filter((a) => a.monthKey === quizMonth);
    const list = sourceArticles.length > 0 ? sourceArticles : CURRENT_AFFAIRS;
    return list.flatMap((article) =>
      article.prelimsMcqs.map((mcq) => ({
        ...mcq,
        articleHeadlineEn: article.headlineEn,
        articleHeadlineGu: article.headlineGu,
        gsPaper: article.gsPaper,
        date: article.date,
      }))
    );
  }, [quizScope, quizMonth]);

  const quizScore = useMemo(() => {
    let correct = 0;
    quizQuestions.forEach((q) => {
      const picked = quizSelections[q.id];
      if (picked && q.options.find((o) => o.id === picked)?.isCorrect) {
        correct++;
      }
    });
    return correct;
  }, [quizQuestions, quizSelections]);

  // Export clean text-based Monthly Current Affairs PDF (via print-ready HTML window)
  const handleDownloadMonthlyPdf = () => {
    const articlesToExport =
      magazineArticles.length > 0 ? magazineArticles : CURRENT_AFFAIRS;
    const monthTitle = isGu ? selectedMonthMeta.labelGu : selectedMonthMeta.labelEn;

    const htmlContent = `<!DOCTYPE html>
<html lang="${isGu ? 'gu' : 'en'}">
<head>
  <meta charset="utf-8" />
  <title>Sankalp Current Affairs - ${monthTitle}</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; color: #1c1917; max-width: 820px; margin: 28px auto; padding: 0 20px; line-height: 1.6; }
    h1 { color: #064e3b; border-bottom: 2px solid #064e3b; padding-bottom: 8px; font-size: 22px; }
    .meta { color: #57534e; font-size: 13px; margin-bottom: 24px; }
    .article { border: 1px solid #d6d3d1; border-radius: 10px; padding: 18px; margin-bottom: 20px; page-break-inside: avoid; }
    .tag { display: inline-block; background: #ecfdf5; color: #065f46; border: 1px solid #a7f3d0; padding: 2px 8px; border-radius: 6px; font-size: 11px; font-weight: 600; margin-right: 6px; }
    h2 { font-size: 17px; margin: 10px 0 8px; color: #0c0a09; }
    h3 { font-size: 13px; text-transform: uppercase; letter-spacing: 0.04em; color: #065f46; margin: 12px 0 4px; }
    p, li { font-size: 13px; margin: 4px 0; }
    ul { padding-left: 18px; margin: 4px 0; }
    .source { font-size: 11px; color: #57534e; border-top: 1px solid #e7e5e4; margin-top: 12px; padding-top: 8px; }
    @media print { body { margin: 12px; } }
  </style>
</head>
<body>
  <h1>Sankalp GPSC &amp; UPSC — ${isGu ? 'માસિક વર્તમાન પ્રવાહો' : 'Monthly Current Affairs Compilation'}: ${monthTitle}</h1>
  <div class="meta">${isGu ? 'પાઠ્યપુસ્તક-શૈલી અભ્યાસ સામગ્રી • પ્રિલિમ્સ અને મેઈન્સ' : 'Text-Based Exam Study Compilation • Prelims & Mains'} | ${articlesToExport.length} ${isGu ? 'લેખો' : 'Articles'}</div>
  ${articlesToExport
    .map(
      (a, idx) => `
    <div class="article">
      <div>
        <span class="tag">${a.gsPaper}</span>
        <span class="tag">${a.examTarget}</span>
        <span class="tag">${a.date}</span>
      </div>
      <h2>${idx + 1}. ${isGu ? a.headlineGu : a.headlineEn}</h2>
      <h3>${isGu ? '૧. શું બન્યું?' : '1. What Happened?'}</h3>
      <p>${isGu ? a.whatHappenedGu : a.whatHappenedEn}</p>
      <h3>${isGu ? '૨. સમાચારમાં કેમ?' : '2. Why Is It in the News?'}</h3>
      <p>${isGu ? a.whyInNewsGu : a.whyInNewsEn}</p>
      <h3>${isGu ? '૩. વિગતવાર સમજૂતી' : '3. Detailed Explanation'}</h3>
      <p>${isGu ? a.detailedExplanationGu : a.detailedExplanationEn}</p>
      <h3>${isGu ? '૪. મહત્વના તથ્યો' : '4. Important Facts'}</h3>
      <ul>${(isGu ? a.importantFactsGu : a.importantFactsEn).map((f) => `<li>${f}</li>`).join('')}</ul>
      <h3>${isGu ? '૫. સ્ટેટિક GK જોડાણ' : '5. Static GK Connection'}</h3>
      <p>${isGu ? a.staticGkConnectionGu : a.staticGkConnectionEn} (${isGu ? a.relatedBookNameGu : a.relatedBookNameEn})</p>
      <h3>${isGu ? '૬. GPSC અને UPSC મહત્વ' : '6. GPSC & UPSC Relevance'}</h3>
      <p><strong>GPSC:</strong> ${isGu ? a.gpscRelevanceGu : a.gpscRelevanceEn}</p>
      <p><strong>UPSC:</strong> ${isGu ? a.upscRelevanceGu : a.upscRelevanceEn}</p>
      <h3>${isGu ? '૭. મેઈન્સ પ્રેક્ટિસ પ્રશ્ન' : '7. Mains Practice Question'}</h3>
      <p>${isGu ? a.mainsQuestionGu : a.mainsQuestionEn}</p>
      <div class="source"><strong>${isGu ? 'સ્ત્રોત:' : 'Source:'}</strong> ${a.sourceName} (${a.sourceUrl}) | ${a.date}</div>
    </div>
  `
    )
    .join('')}
  <script>window.onload = function() { window.print(); };</script>
</body>
</html>`;

    const printWin = window.open('', '_blank', 'noopener,noreferrer');
    if (printWin) {
      printWin.document.open();
      printWin.document.write(htmlContent);
      printWin.document.close();
    }
  };

  const navItems: { id: NavTab; labelEn: string; labelGu: string; count?: number }[] = [
    { id: 'daily', labelEn: 'Daily Current Affairs', labelGu: 'દૈનિક વર્તમાન પ્રવાહો' },
    { id: 'gujarat', labelEn: 'Gujarat Current Affairs', labelGu: 'ગુજરાત વર્તમાન પ્રવાહો' },
    { id: 'national_international', labelEn: 'National & International', labelGu: 'રાષ્ટ્રીય અને આંતરરાષ્ટ્રીય' },
    { id: 'science_tech', labelEn: 'Science & Technology', labelGu: 'વિજ્ઞાન અને ટેકનોલોજી' },
    { id: 'monthly', labelEn: 'Monthly Magazine', labelGu: 'માસિક મેગેઝિન' },
    { id: 'quiz', labelEn: 'Daily & Monthly Quiz', labelGu: 'દૈનિક અને માસિક ક્વિઝ' },
    {
      id: 'saved',
      labelEn: 'Saved Articles',
      labelGu: 'સેવ કરેલા લેખો',
      count: bookmarkedIds.length,
    },
  ];

  return (
    <div className="w-full space-y-5 animate-in fade-in duration-300">
      {/* 1. Clean Text-Focused Header */}
      <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-br from-emerald-950 via-emerald-900 to-stone-900 text-white shadow-lg border border-emerald-800 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-semibold text-emerald-200">
            <Newspaper className="w-3.5 h-3.5 text-emerald-300" />
            <span>
              {isGu
                ? 'સંકલ્પ • GPSC અને UPSC સંપૂર્ણ વર્તમાન પ્રવાહો'
                : 'Sankalp • GPSC & UPSC Structured Current Affairs'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {/* Progress badge */}
            <span className="px-3 py-1 rounded-xl bg-white/10 border border-white/15 text-xs font-medium text-emerald-100">
              {isGu
                ? `પૂર્ણ: ${completedIds.length} / ${CURRENT_AFFAIRS.length}`
                : `Completed: ${completedIds.length} / ${CURRENT_AFFAIRS.length}`}
            </span>

            {/* Quick Language Switcher */}
            <div className="flex items-center bg-stone-900/60 p-0.5 rounded-xl border border-white/15 text-xs">
              <button
                type="button"
                onClick={() => setLocalLang('en')}
                className={`px-2.5 py-1 rounded-lg font-semibold transition-all ${
                  !isGu ? 'bg-white text-emerald-950' : 'text-emerald-100 hover:text-white'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLocalLang('gu')}
                className={`px-2.5 py-1 rounded-lg font-semibold transition-all ${
                  isGu ? 'bg-white text-emerald-950' : 'text-emerald-100 hover:text-white'
                }`}
              >
                ગુજ
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-1 max-w-4xl">
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight">
            {isGu
              ? 'દૈનિક, માસિક અને વાર્ષિક વર્તમાન પ્રવાહો — પરીક્ષાલક્ષી અભ્યાસ સામગ્રી'
              : 'Daily, Monthly & 12-Month Archive — Exam-Oriented Study Material'}
          </h1>
          <p className="text-emerald-100/90 text-xs sm:text-sm leading-relaxed">
            {isGu
              ? 'દરેક સમાચાર માત્ર હેડલાઇન નથી — તેમાં શું બન્યું, પૃષ્ઠભૂમિ, વિગતવાર સમજૂતી, મહત્વના તથ્યો, સ્ટેટિક GK, GPSC/UPSC મહત્વ, પ્રિલિમ્સ MCQs અને મેઈન્સ પ્રશ્નો સામેલ છે.'
              : 'Every news item is converted into structured study material: What happened, Context, Detailed Concept, Important Facts, Static Book Link, GPSC & UPSC Relevance, Prelims MCQs, and Mains Practice.'}
          </p>
        </div>
      </div>

      {/* 2. Primary Navigation Bar */}
      <nav
        aria-label="Current Affairs Navigation"
        className="flex items-center gap-2 overflow-x-auto pb-1 text-xs font-semibold"
      >
        {navItems.map((nav) => {
          const isActive = activeNav === nav.id;
          return (
            <button
              key={nav.id}
              type="button"
              onClick={() => setActiveNav(nav.id)}
              className={`px-3.5 py-2.5 rounded-xl border transition-all whitespace-nowrap flex items-center gap-1.5 ${
                isActive
                  ? 'bg-emerald-800 text-white border-emerald-800 shadow-sm'
                  : 'bg-white text-stone-700 border-stone-200 hover:border-emerald-300 hover:bg-stone-50'
              }`}
            >
              <span>{isGu ? nav.labelGu : nav.labelEn}</span>
              {typeof nav.count === 'number' && (
                <span
                  className={`px-1.5 py-0.5 rounded-md text-[10px] font-mono ${
                    isActive
                      ? 'bg-emerald-700 text-white'
                      : 'bg-stone-100 text-stone-700'
                  }`}
                >
                  {nav.count}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* 3. Search & Filter Bar (for article tabs) */}
      {activeNav !== 'monthly' && activeNav !== 'quiz' && (
        <div className="p-4 rounded-2xl bg-white border border-stone-200 shadow-xs space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            {/* Search by topic, date, keyword */}
            <div className="md:col-span-5 relative">
              <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  isGu
                    ? 'વિષય, તારીખ અથવા કીવર્ડ દ્વારા શોધો (દા.ત. RBI, GIFT, ISRO)...'
                    : 'Search by topic, date, or keyword (e.g. RBI, GIFT, ISRO)...'
                }
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-stone-200 bg-stone-50 text-xs text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white"
              />
            </div>

            {/* Filter: GPSC / UPSC / Both */}
            <div className="md:col-span-2">
              <select
                value={examFilter}
                onChange={(e) =>
                  setExamFilter(e.target.value as 'all' | CurrentAffairExamTarget)
                }
                aria-label="Filter by Exam"
                className="w-full px-3 py-2 rounded-xl border border-stone-200 bg-stone-50 text-xs font-medium text-stone-800 focus:outline-none focus:ring-2 focus:ring-emerald-600"
              >
                <option value="all">{isGu ? 'પરીક્ષા: બધા' : 'Exam: All'}</option>
                <option value="GPSC">GPSC</option>
                <option value="UPSC">UPSC</option>
                <option value="Both">{isGu ? 'બંને (GPSC + UPSC)' : 'Both (GPSC + UPSC)'}</option>
              </select>
            </div>

            {/* Filter: Prelims / Mains */}
            <div className="md:col-span-2">
              <select
                value={stageFilter}
                onChange={(e) =>
                  setStageFilter(e.target.value as 'all' | CurrentAffairStage)
                }
                aria-label="Filter by Stage"
                className="w-full px-3 py-2 rounded-xl border border-stone-200 bg-stone-50 text-xs font-medium text-stone-800 focus:outline-none focus:ring-2 focus:ring-emerald-600"
              >
                <option value="all">{isGu ? 'તબક્કો: બધા' : 'Stage: All'}</option>
                <option value="Prelims">{isGu ? 'પ્રિલિમ્સ (Prelims)' : 'Prelims'}</option>
                <option value="Mains">{isGu ? 'મેઈન્સ (Mains)' : 'Mains'}</option>
                <option value="Both">{isGu ? 'બંને' : 'Both'}</option>
              </select>
            </div>

            {/* Filter: 12-Month Archive */}
            <div className="md:col-span-3">
              <select
                value={monthFilter}
                onChange={(e) => setMonthFilter(e.target.value)}
                aria-label="Filter by Month"
                className="w-full px-3 py-2 rounded-xl border border-stone-200 bg-stone-50 text-xs font-medium text-stone-800 focus:outline-none focus:ring-2 focus:ring-emerald-600"
              >
                <option value="all">
                  {isGu ? 'મહિનો: છેલ્લા ૧૨ મહિના' : 'Month: All 12 Months'}
                </option>
                {CURRENT_AFFAIRS_MONTHS.map((m) => (
                  <option key={m.key} value={m.key}>
                    {isGu ? m.labelGu : m.labelEn}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Sub-filter for National & International tab */}
          {activeNav === 'national_international' && (
            <div className="flex items-center gap-2 pt-2 border-t border-stone-100 text-xs">
              <Filter className="w-3.5 h-3.5 text-stone-500" />
              <span className="text-stone-500 font-medium">
                {isGu ? 'વિભાગ:' : 'Scope:'}
              </span>
              {(
                [
                  { id: 'all', en: 'All (National & International)', gu: 'બધા (રાષ્ટ્રીય + આંતરરાષ્ટ્રીય)' },
                  { id: 'national', en: 'National Only', gu: 'માત્ર રાષ્ટ્રીય' },
                  { id: 'international', en: 'International Only', gu: 'માત્ર આંતરરાષ્ટ્રીય' },
                ] as const
              ).map((sub) => (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() => setNatIntlSub(sub.id)}
                  className={`px-3 py-1 rounded-lg font-semibold transition-all ${
                    natIntlSub === sub.id
                      ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                      : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                  }`}
                >
                  {isGu ? sub.gu : sub.en}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ===================================================================== */}
      {/* 4A. STUDY ARTICLES FEED (Daily, Gujarat, National/Intl, SciTech, Saved) */}
      {/* ===================================================================== */}
      {activeNav !== 'monthly' && activeNav !== 'quiz' && (
        <div className="space-y-4">
          {filteredArticles.length === 0 ? (
            <div className="p-10 text-center bg-white rounded-2xl border border-stone-200 space-y-2">
              <FileText className="w-10 h-10 text-stone-300 mx-auto" />
              <h3 className="text-sm font-bold text-stone-800">
                {activeNav === 'saved'
                  ? isGu
                    ? 'હજી સુધી કોઈ લેખ બુકમાર્ક કરેલ નથી'
                    : 'No Saved Articles Yet'
                  : isGu
                    ? 'પસંદ કરેલ ફિલ્ટર મુજબ કોઈ લેખ મળ્યો નથી'
                    : 'No Articles Match Your Filters'}
              </h3>
              <p className="text-xs text-stone-500">
                {activeNav === 'saved'
                  ? isGu
                    ? 'કોઈપણ લેખની જમણી બાજુએ આપેલા બુકમાર્ક બટન પર ક્લિક કરીને તેને અહીં સાચવો.'
                    : 'Click the Bookmark button on any Current Affairs article to save it here for quick revision.'
                  : isGu
                    ? 'કૃપા કરીને અન્ય મહિનો, પરીક્ષા અથવા શોધ શબ્દ બદલીને પ્રયાસ કરો.'
                    : 'Try clearing the search box or switching the month/exam filter.'}
              </p>
            </div>
          ) : (
            filteredArticles.map((article) => {
              const isExpanded = !!expandedIds[article.id];
              const isBookmarked = bookmarkedIds.includes(article.id);
              const isCompleted = completedIds.includes(article.id);
              const catInfo = CATEGORY_LABELS[article.category];

              return (
                <article
                  key={article.id}
                  className="bg-white rounded-2xl border border-stone-200 shadow-xs hover:border-emerald-300 transition-all overflow-hidden"
                >
                  {/* Card Summary Header */}
                  <div className="p-5 sm:p-6 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          className={`px-2.5 py-0.5 rounded-md border font-semibold ${catInfo.badgeClass}`}
                        >
                          {isGu ? catInfo.gu : catInfo.en}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-md bg-emerald-800 text-white font-semibold">
                          {article.gsPaper}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-md bg-stone-100 text-stone-700 border border-stone-200 font-medium">
                          {article.examTarget === 'Both'
                            ? 'GPSC & UPSC'
                            : article.examTarget}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-md bg-stone-50 text-stone-600 border border-stone-200 font-medium">
                          {article.stage === 'Both'
                            ? isGu
                              ? 'પ્રિલિમ્સ + મેઈન્સ'
                              : 'Prelims + Mains'
                            : article.stage}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 text-[11px] text-stone-500 font-mono">
                        <Calendar className="w-3.5 h-3.5 text-stone-400" />
                        <span>{article.date}</span>
                      </div>
                    </div>

                    {/* Topic / Headline */}
                    <div>
                      <div className="flex items-center gap-1.5 text-[11px] font-mono text-emerald-700 mb-1">
                        <Tag className="w-3 h-3" />
                        <span>{isGu ? article.topicTagGu : article.topicTagEn}</span>
                      </div>
                      <h2 className="text-base sm:text-lg font-bold text-stone-900 leading-snug">
                        {isGu ? article.headlineGu : article.headlineEn}
                      </h2>
                    </div>

                    {/* 1. What Happened? (Always visible preview) */}
                    <div className="p-3.5 rounded-xl bg-stone-50 border border-stone-200 text-xs sm:text-sm text-stone-700 leading-relaxed">
                      <strong className="text-emerald-900 font-semibold block mb-0.5">
                        {isGu ? '૧. શું બન્યું? (What happened?)' : '1. What happened?'}
                      </strong>
                      {isGu ? article.whatHappenedGu : article.whatHappenedEn}
                    </div>

                    {/* Action Bar: Read Full Study Material, Bookmark, Mark Completed */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => toggleExpand(article.id)}
                        className="px-4 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-white text-xs font-semibold transition-all flex items-center gap-1.5 shadow-xs"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>
                          {isExpanded
                            ? isGu
                              ? 'અભ્યાસ સામગ્રી સંકેલો'
                              : 'Hide Full Study Material'
                            : isGu
                              ? 'સંપૂર્ણ અભ્યાસ સામગ્રી અને પ્રશ્નો વાંચો'
                              : 'Read Full Study Material & Practice'}
                        </span>
                        {isExpanded ? (
                          <ChevronUp className="w-3.5 h-3.5" />
                        ) : (
                          <ChevronDown className="w-3.5 h-3.5" />
                        )}
                      </button>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => toggleBookmark(article.id)}
                          className={`px-3 py-2 rounded-xl border text-xs font-semibold transition-all flex items-center gap-1.5 ${
                            isBookmarked
                              ? 'bg-amber-50 border-amber-300 text-amber-800'
                              : 'bg-white border-stone-200 text-stone-700 hover:bg-stone-50'
                          }`}
                        >
                          {isBookmarked ? (
                            <BookmarkCheck className="w-3.5 h-3.5" />
                          ) : (
                            <Bookmark className="w-3.5 h-3.5" />
                          )}
                          <span>
                            {isGu
                              ? isBookmarked
                                ? 'સાચવેલ'
                                : 'સાચવો'
                              : isBookmarked
                                ? 'Saved'
                                : 'Save'}
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={() => toggleCompleted(article.id)}
                          className={`px-3 py-2 rounded-xl border text-xs font-semibold transition-all flex items-center gap-1.5 ${
                            isCompleted
                              ? 'bg-emerald-700 border-emerald-700 text-white'
                              : 'bg-white border-emerald-700 text-emerald-800 hover:bg-emerald-50'
                          }`}
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>
                            {isGu
                              ? isCompleted
                                ? 'પૂર્ણ થયું'
                                : 'પૂર્ણ માર્ક કરો'
                              : isCompleted
                                ? 'Completed'
                                : 'Mark Completed'}
                          </span>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Expanded Full 10-Part Structured Study Material */}
                  {isExpanded && (
                    <div className="border-t border-stone-200 bg-stone-50/50 p-5 sm:p-6 space-y-4">
                      {/* 2. Why is it in the news? */}
                      <div className="p-4 rounded-xl bg-white border border-stone-200 space-y-1">
                        <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-900">
                          {isGu
                            ? '૨. સમાચારમાં કેમ છે? (પૃષ્ઠભૂમિ અને સંદર્ભ)'
                            : '2. Why Is It in the News? (Background & Context)'}
                        </h3>
                        <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                          {isGu ? article.whyInNewsGu : article.whyInNewsEn}
                        </p>
                      </div>

                      {/* 3. Detailed Explanation */}
                      <div className="p-4 rounded-xl bg-white border border-stone-200 space-y-1">
                        <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-900">
                          {isGu
                            ? '૩. વિગતવાર સમજૂતી (મુખ્ય ખ્યાલ)'
                            : '3. Detailed Explanation (Concept Behind the News)'}
                        </h3>
                        <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                          {isGu
                            ? article.detailedExplanationGu
                            : article.detailedExplanationEn}
                        </p>
                      </div>

                      {/* 4. Important Facts */}
                      <div className="p-4 rounded-xl bg-white border border-stone-200 space-y-2">
                        <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-900">
                          {isGu
                            ? '૪. મહત્વના તથ્યો (તારીખો, આંકડાઓ, સંસ્થાઓ અને જોગવાઈઓ)'
                            : '4. Important Facts (Dates, Figures, Institutions & Provisions)'}
                        </h3>
                        <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-stone-700">
                          {(isGu ? article.importantFactsGu : article.importantFactsEn).map(
                            (fact, idx) => (
                              <li key={idx}>{fact}</li>
                            )
                          )}
                        </ul>
                      </div>

                      {/* 5. Static GK Connection + Connect to Existing Books */}
                      <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="space-y-1">
                          <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-950 flex items-center gap-1.5">
                            <Layers className="w-3.5 h-3.5 text-emerald-700" />
                            <span>
                              {isGu
                                ? '૫. સ્ટેટિક GK જોડાણ (અભ્યાસક્રમ અને પુસ્તક)'
                                : '5. Static GK Connection (Syllabus & Book Link)'}
                            </span>
                          </h3>
                          <p className="text-xs text-stone-700 leading-relaxed">
                            {isGu
                              ? article.staticGkConnectionGu
                              : article.staticGkConnectionEn}
                          </p>
                          <p className="text-[11px] font-semibold text-emerald-800">
                            {isGu ? article.relatedBookNameGu : article.relatedBookNameEn}
                          </p>
                        </div>

                        {onGoToBooks && (
                          <button
                            type="button"
                            onClick={onGoToBooks}
                            className="px-3.5 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-white text-xs font-semibold transition-all shrink-0 flex items-center gap-1.5"
                          >
                            <BookOpen className="w-3.5 h-3.5" />
                            <span>
                              {isGu ? 'સ્ટેટિક પુસ્તક ખોલો' : 'Open Static Books'}
                            </span>
                          </button>
                        )}
                      </div>

                      {/* 6 & 7. GPSC Relevance + UPSC Relevance */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div className="p-4 rounded-xl bg-white border border-stone-200 space-y-1">
                          <h3 className="text-xs font-bold uppercase tracking-wider text-amber-800 flex items-center gap-1.5">
                            <Landmark className="w-3.5 h-3.5" />
                            <span>{isGu ? '૬. GPSC પરીક્ષા મહત્વ' : '6. GPSC Relevance'}</span>
                          </h3>
                          <p className="text-xs text-stone-700 leading-relaxed">
                            {isGu ? article.gpscRelevanceGu : article.gpscRelevanceEn}
                          </p>
                        </div>

                        <div className="p-4 rounded-xl bg-white border border-stone-200 space-y-1">
                          <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-900 flex items-center gap-1.5">
                            <Globe className="w-3.5 h-3.5" />
                            <span>{isGu ? '૭. UPSC પરીક્ષા મહત્વ' : '7. UPSC Relevance'}</span>
                          </h3>
                          <p className="text-xs text-stone-700 leading-relaxed">
                            {isGu ? article.upscRelevanceGu : article.upscRelevanceEn}
                          </p>
                        </div>
                      </div>

                      {/* 8. Prelims Practice MCQ (Interactive) */}
                      {article.prelimsMcqs.map((mcq) => {
                        const selectedOptId = mcqAnswers[mcq.id];
                        const isAnswered = !!selectedOptId;
                        return (
                          <div
                            key={mcq.id}
                            className="p-4 rounded-xl bg-white border border-stone-200 space-y-3"
                          >
                            <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-900 flex items-center gap-1.5">
                              <Sparkles className="w-3.5 h-3.5 text-emerald-700" />
                              <span>
                                {isGu
                                  ? '૮. પ્રિલિમ્સ પ્રેક્ટિસ પ્રશ્ન (MCQ)'
                                  : '8. Prelims Practice (MCQ)'}
                              </span>
                            </h3>
                            <p className="text-xs sm:text-sm font-semibold text-stone-900 whitespace-pre-line leading-relaxed">
                              {isGu ? mcq.questionGu : mcq.questionEn}
                            </p>
                            <div className="space-y-2">
                              {mcq.options.map((opt, idx) => {
                                const letter = String.fromCharCode(65 + idx);
                                const isPicked = selectedOptId === opt.id;
                                let style =
                                  'border-stone-200 bg-stone-50 text-stone-800 hover:border-emerald-400';
                                if (isAnswered) {
                                  if (opt.isCorrect) {
                                    style =
                                      'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold';
                                  } else if (isPicked && !opt.isCorrect) {
                                    style =
                                      'border-rose-400 bg-rose-50 text-rose-900';
                                  }
                                }
                                return (
                                  <button
                                    key={opt.id}
                                    type="button"
                                    onClick={() =>
                                      setMcqAnswers((prev) => ({
                                        ...prev,
                                        [mcq.id]: opt.id,
                                      }))
                                    }
                                    className={`w-full text-left p-3 rounded-xl border text-xs transition-all flex items-start gap-2.5 ${style}`}
                                  >
                                    <span className="font-bold font-mono">{letter}.</span>
                                    <span>{isGu ? opt.textGu : opt.textEn}</span>
                                  </button>
                                );
                              })}
                            </div>
                            {isAnswered && (
                              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-950 leading-relaxed">
                                <strong>
                                  {isGu ? 'સમજૂતી: ' : 'Explanation: '}
                                </strong>
                                {isGu ? mcq.explanationGu : mcq.explanationEn}
                              </div>
                            )}
                          </div>
                        );
                      })}

                      {/* 9. Mains Practice Question */}
                      <div className="p-4 rounded-xl bg-white border border-stone-200 space-y-1.5">
                        <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-900 flex items-center gap-1.5">
                          <PenTool className="w-3.5 h-3.5 text-emerald-700" />
                          <span>
                            {isGu
                              ? '૯. મેઈન્સ ઉત્તરલેખન પ્રશ્ન (Mains Practice)'
                              : '9. Mains Practice (Descriptive Question)'}
                          </span>
                        </h3>
                        <p className="text-xs sm:text-sm font-medium text-stone-900 italic leading-relaxed">
                          {isGu ? article.mainsQuestionGu : article.mainsQuestionEn}
                        </p>
                        {(article.mainsHintsEn || article.mainsHintsGu) && (
                          <p className="text-[11px] text-stone-600 pt-1">
                            <strong>{isGu ? 'મુખ્ય મુદ્દા: ' : 'Answer Structure: '}</strong>
                            {isGu ? article.mainsHintsGu : article.mainsHintsEn}
                          </p>
                        )}
                      </div>

                      {/* 10. Source & Publication Date */}
                      <div className="pt-2 border-t border-stone-200 flex flex-wrap items-center justify-between gap-2 text-xs text-stone-600">
                        <div>
                          <strong>
                            {isGu ? '૧૦. સત્તાવાર સ્ત્રોત અને તારીખ: ' : '10. Source & Date: '}
                          </strong>
                          <span>{article.sourceName}</span> ·{' '}
                          <span className="font-mono">{article.date}</span>
                        </div>
                        <a
                          href={article.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-emerald-800 font-semibold hover:underline"
                        >
                          <span>{isGu ? 'સ્ત્રોત વેબસાઇટ' : 'Visit Source'}</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                  )}
                </article>
              );
            })
          )}
        </div>
      )}

      {/* ===================================================================== */}
      {/* 4B. MONTHLY MAGAZINE TAB (12-Month Archive + PDF Download) */}
      {/* ===================================================================== */}
      {activeNav === 'monthly' && (
        <div className="space-y-4">
          <div className="p-5 sm:p-6 rounded-2xl bg-white border border-stone-200 shadow-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-base sm:text-lg font-bold text-stone-900">
                  {isGu
                    ? 'માસિક વર્તમાન પ્રવાહો મેગેઝિન (૧૨ મહિનાનો સંગ્રહ)'
                    : 'Monthly Current Affairs Magazine (12-Month Archive)'}
                </h2>
                <p className="text-xs text-stone-500 mt-0.5">
                  {isGu
                    ? 'ડિસેમ્બર ૨૦૨૬ થી જાન્યુઆરી ૨૦૨૬ સુધીની મહિનાવાર સંકલિત અભ્યાસ સામગ્રી વાંચો અથવા PDF તરીકે ડાઉનલોડ કરો.'
                    : 'Access compiled month-wise study material across 12 months and export clean text-based PDFs for offline revision.'}
                </p>
              </div>

              <button
                type="button"
                onClick={handleDownloadMonthlyPdf}
                className="px-4 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-white text-xs font-semibold transition-all flex items-center gap-2 shadow-xs"
              >
                <Download className="w-4 h-4" />
                <span>
                  {isGu
                    ? `${selectedMonthMeta.labelGu} PDF ડાઉનલોડ`
                    : `Download ${selectedMonthMeta.labelEn} PDF`}
                </span>
              </button>
            </div>

            {/* 12-Month Selector Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5">
              {CURRENT_AFFAIRS_MONTHS.map((m) => {
                const count = CURRENT_AFFAIRS.filter((a) => a.monthKey === m.key).length;
                const active = selectedMagazineMonth === m.key;
                return (
                  <button
                    key={m.key}
                    type="button"
                    onClick={() => setSelectedMagazineMonth(m.key)}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      active
                        ? 'bg-emerald-800 text-white border-emerald-800 shadow-sm'
                        : 'bg-stone-50 text-stone-800 border-stone-200 hover:border-emerald-300 hover:bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-xs font-bold">
                        {isGu ? m.labelGu : m.labelEn}
                      </span>
                      <span
                        className={`px-1.5 py-0.5 rounded text-[10px] font-mono ${
                          active
                            ? 'bg-emerald-700 text-white'
                            : 'bg-stone-200 text-stone-700'
                        }`}
                      >
                        {count}
                      </span>
                    </div>
                    <p
                      className={`text-[11px] mt-1 line-clamp-1 ${
                        active ? 'text-emerald-100' : 'text-stone-500'
                      }`}
                    >
                      {isGu ? m.themeGu : m.themeEn}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Compiled Articles for Selected Month */}
          <div className="p-5 sm:p-6 rounded-2xl bg-white border border-stone-200 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-stone-100 pb-3">
              <h3 className="text-sm sm:text-base font-bold text-stone-900">
                {isGu
                  ? `${selectedMonthMeta.labelGu} — સંકલિત અભ્યાસ નોંધો (${magazineArticles.length} લેખો)`
                  : `${selectedMonthMeta.labelEn} — Compiled Study Notes (${magazineArticles.length} Articles)`}
              </h3>
              <span className="text-xs font-mono text-stone-500">
                {selectedMonthMeta.key}
              </span>
            </div>

            {magazineArticles.length === 0 ? (
              <p className="text-xs text-stone-500 py-6 text-center">
                {isGu
                  ? 'આ મહિના માટેના લેખો ટૂંક સમયમાં અપડેટ કરવામાં આવશે. અન્ય મહિનો પસંદ કરો અથવા સંપૂર્ણ સંકલન PDF ડાઉનલોડ કરો.'
                  : 'Detailed articles for this month are scheduled in the monthly archive pipeline. Select another active month or export the full compilation PDF.'}
              </p>
            ) : (
              <div className="space-y-4">
                {magazineArticles.map((art, index) => (
                  <div
                    key={art.id}
                    className="p-4 rounded-xl bg-stone-50 border border-stone-200 space-y-2"
                  >
                    <div className="flex flex-wrap items-center gap-2 text-[11px]">
                      <span className="font-mono font-bold text-emerald-800">
                        #{index + 1}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-900 font-semibold">
                        {art.gsPaper}
                      </span>
                      <span className="text-stone-500 font-mono">{art.date}</span>
                    </div>
                    <h4 className="text-sm font-bold text-stone-900">
                      {isGu ? art.headlineGu : art.headlineEn}
                    </h4>
                    <p className="text-xs text-stone-700 leading-relaxed">
                      {isGu ? art.detailedExplanationGu : art.detailedExplanationEn}
                    </p>
                    <div className="text-xs text-stone-600 pt-1">
                      <strong>{isGu ? 'GPSC / UPSC: ' : 'Exam Focus: '}</strong>
                      {isGu ? art.gpscRelevanceGu : art.gpscRelevanceEn}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* 4C. DAILY & MONTHLY QUIZ TAB */}
      {/* ===================================================================== */}
      {activeNav === 'quiz' && (
        <div className="p-5 sm:p-6 rounded-2xl bg-white border border-stone-200 shadow-xs space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-100 pb-4">
            <div>
              <h2 className="text-base sm:text-lg font-bold text-stone-900 flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-emerald-800" />
                <span>
                  {isGu
                    ? 'દૈનિક અને માસિક વર્તમાન પ્રવાહો ક્વિઝ'
                    : 'Daily & Monthly Current Affairs Revision Quiz'}
                </span>
              </h2>
              <p className="text-xs text-stone-500 mt-0.5">
                {isGu
                  ? 'GPSC અને UPSC પ્રિલિમ્સ પેટર્ન મુજબના MCQs ઉકેલીને તમારી તૈયારી ચકાસો.'
                  : 'Test your retention with GPSC & UPSC Prelims-pattern MCQs and instant explanations.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs">
              <button
                type="button"
                onClick={() => {
                  setQuizScope('daily');
                  setQuizSelections({});
                  setQuizSubmitted(false);
                }}
                className={`px-3.5 py-2 rounded-xl font-semibold border transition-all ${
                  quizScope === 'daily'
                    ? 'bg-emerald-800 text-white border-emerald-800'
                    : 'bg-stone-50 text-stone-700 border-stone-200'
                }`}
              >
                {isGu ? 'દૈનિક MCQ પ્રેક્ટિસ' : 'Daily MCQ Practice'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setQuizScope('monthly');
                  setQuizSelections({});
                  setQuizSubmitted(false);
                }}
                className={`px-3.5 py-2 rounded-xl font-semibold border transition-all ${
                  quizScope === 'monthly'
                    ? 'bg-emerald-800 text-white border-emerald-800'
                    : 'bg-stone-50 text-stone-700 border-stone-200'
                }`}
              >
                {isGu ? 'માસિક રિવિઝન ટેસ્ટ' : 'Monthly Revision Test'}
              </button>

              {quizScope === 'monthly' && (
                <select
                  value={quizMonth}
                  onChange={(e) => {
                    setQuizMonth(e.target.value);
                    setQuizSelections({});
                    setQuizSubmitted(false);
                  }}
                  aria-label="Quiz Month"
                  className="px-3 py-2 rounded-xl border border-stone-200 bg-stone-50 text-xs font-medium text-stone-800"
                >
                  {CURRENT_AFFAIRS_MONTHS.map((m) => (
                    <option key={m.key} value={m.key}>
                      {isGu ? m.labelGu : m.labelEn}
                    </option>
                  ))}
                </select>
              )}
            </div>
          </div>

          {/* Score Banner when submitted */}
          {quizSubmitted && (
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-sm font-bold text-emerald-950">
                <Award className="w-5 h-5 text-emerald-700" />
                <span>
                  {isGu
                    ? `તમારો સ્કોર: ${quizScore} / ${quizQuestions.length}`
                    : `Your Score: ${quizScore} / ${quizQuestions.length}`}
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setQuizSelections({});
                  setQuizSubmitted(false);
                }}
                className="px-3.5 py-1.5 rounded-xl bg-white border border-emerald-300 text-emerald-900 text-xs font-semibold flex items-center gap-1.5 hover:bg-emerald-100"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{isGu ? 'ફરીથી ટેસ્ટ આપો' : 'Retake Quiz'}</span>
              </button>
            </div>
          )}

          {/* Quiz Questions List */}
          <div className="space-y-4">
            {quizQuestions.map((q, idx) => {
              const selected = quizSelections[q.id];
              return (
                <div
                  key={q.id}
                  className="p-4 sm:p-5 rounded-xl bg-stone-50 border border-stone-200 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                    <span className="px-2.5 py-0.5 rounded bg-emerald-800 text-white font-mono font-bold">
                      Q.{idx + 1}
                    </span>
                    <span className="text-stone-500">
                      {q.gsPaper} · {q.date}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm font-semibold text-stone-900 whitespace-pre-line leading-relaxed">
                    {isGu ? q.questionGu : q.questionEn}
                  </p>
                  <div className="space-y-2">
                    {q.options.map((opt, optIdx) => {
                      const letter = String.fromCharCode(65 + optIdx);
                      const isPicked = selected === opt.id;
                      let optStyle =
                        'border-stone-200 bg-white text-stone-800 hover:border-emerald-400';
                      if (quizSubmitted) {
                        if (opt.isCorrect) {
                          optStyle =
                            'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold';
                        } else if (isPicked && !opt.isCorrect) {
                          optStyle = 'border-rose-400 bg-rose-50 text-rose-900';
                        }
                      } else if (isPicked) {
                        optStyle =
                          'border-emerald-700 bg-emerald-50 text-emerald-950 font-semibold ring-1 ring-emerald-600';
                      }
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          disabled={quizSubmitted}
                          onClick={() =>
                            setQuizSelections((prev) => ({
                              ...prev,
                              [q.id]: opt.id,
                            }))
                          }
                          className={`w-full text-left p-3 rounded-xl border text-xs transition-all flex items-start gap-2.5 ${optStyle}`}
                        >
                          <span className="font-mono font-bold">{letter}.</span>
                          <span>{isGu ? opt.textGu : opt.textEn}</span>
                        </button>
                      );
                    })}
                  </div>
                  {quizSubmitted && (
                    <div className="p-3 rounded-xl bg-white border border-emerald-200 text-xs text-stone-700 leading-relaxed">
                      <strong className="text-emerald-900">
                        {isGu ? 'સમજૂતી: ' : 'Explanation: '}
                      </strong>
                      {isGu ? q.explanationGu : q.explanationEn}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {!quizSubmitted && quizQuestions.length > 0 && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setQuizSubmitted(true)}
                className="px-5 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-white text-xs sm:text-sm font-semibold shadow-xs transition-all"
              >
                {isGu ? 'જવાબો ચકાસો (Submit Quiz)' : 'Submit & Check Answers'}
              </button>
            </div>
          )}
        </div>
      )}

      {/* ===================================================================== */}
      {/* 5. RELIABLE OFFICIAL SOURCES DIRECTORY */}
      {/* ===================================================================== */}
      <section className="p-5 sm:p-6 rounded-2xl bg-white border border-stone-200 shadow-xs space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-bold text-stone-900">
            {isGu
              ? 'વિશ્વસનીય સત્તાવાર સ્ત્રોતો (Official Sources)'
              : 'Verified Official Sources Used for Study Material'}
          </h3>
          <span className="text-[11px] text-stone-500">
            {isGu
              ? 'તથ્યો સાથે સંતુલિત અને પરીક્ષાલક્ષી વિશ્લેષણ'
              : 'Factual reporting paired with balanced exam context'}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {CURRENT_AFFAIRS_SOURCES.map((src) => (
            <a
              key={src.id}
              href={src.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl bg-stone-50 hover:bg-emerald-50/60 border border-stone-200 hover:border-emerald-300 transition-all flex flex-col justify-between gap-1.5"
            >
              <div className="flex items-center justify-between gap-1 text-xs font-bold text-emerald-900">
                <span className="truncate">{src.name}</span>
                <ExternalLink className="w-3 h-3 shrink-0" />
              </div>
              <p className="text-[11px] text-stone-600 leading-snug">
                {isGu ? src.purposeGu : src.purposeEn}
              </p>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
};
