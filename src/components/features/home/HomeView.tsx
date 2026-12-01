'use client';

import React from 'react';
import Image from 'next/image';
import { ActiveTab, Language } from '@/types';
import { 
  ArrowRight, 
  Award, 
  Compass, 
  FileText, 
  GraduationCap, 
  Library, 
  Newspaper, 
  Radio, 
  Sparkles, 
  Target, 
  Zap,
  CheckCircle2
} from 'lucide-react';
import { LiveExamTracker } from '@/components/features/tracker';

interface HomeViewProps {
  language: Language;
  onNavigateTab: (tab: ActiveTab) => void;
  onOpenOrientation: () => void;
  onOpenPaper?: (paperId: string) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  language,
  onNavigateTab,
  onOpenOrientation,
  onOpenPaper,
}) => {
  return (
    <div className="w-full space-y-6 animate-in fade-in duration-300">
      
      {/* Hero Welcome Banner (Compact Height, Deepened Emerald-Teal Gradient) */}
      <div className="p-5 sm:p-6 lg:p-7 rounded-3xl bg-gradient-to-r from-emerald-900 via-[#0c382b] to-teal-900 text-white shadow-xl relative overflow-hidden space-y-4 border border-emerald-600/40">
        
        {/* Ambient Glow */}
        <div className="absolute -right-10 -bottom-10 w-96 h-96 bg-emerald-400/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -left-10 -top-10 w-80 h-80 bg-teal-400/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          
          <div className="space-y-3 max-w-2xl">
            {/* eyebrow chip with subtle gradient */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-white/20 via-emerald-300/15 to-white/10 backdrop-blur-md border border-white/25 text-white text-xs font-semibold tracking-wide shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-emerald-200" />
              <span>{language === 'gu' ? 'ગુજરાતનું સર્વશ્રેષ્ઠ ફ્રી લર્નિંગ પ્લેટફોર્મ' : 'Next-Generation GPSC & UPSC Learning Platform'}</span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-[1.18] text-white">
              {language === 'gu' ? (
                <>સંકલ્પ: <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-100 via-teal-100 to-white">અધિકારી બનવાની</span> તમારી સુવર્ણ યાત્રા</>
              ) : (
                <>Sankalp: Your Guided Gateway to <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-100 via-teal-100 to-white">Civil Services</span></>
              )}
            </h1>

            <p className="text-emerald-100 text-xs sm:text-sm leading-relaxed max-w-xl font-normal">
              {language === 'gu'
                ? 'GPSC વર્ગ ૧-૨ અને UPSC CSE માટે ૧૦૦% નિઃશુલ્ક સત્તાવાર પુસ્તકો, ૨૦૨૬-૨૭ ની નવીનતમ પદ્ધતિ મુજબ સિલેબસ, પાછલા વર્ષોના પેપર્સ અને ટોપિક સમરી નોટ્સ.'
                : 'Empowering civil services aspirants with 100% free official government PDFs, the updated 2026–27 GPSC exam scheme, year-wise PYQ bank, and 5-minute revision notes.'}
            </p>

            {/* Quick Action Buttons */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                onClick={() => onNavigateTab('syllabus')}
                className="px-4 py-2.5 rounded-xl bg-white hover:bg-emerald-50 text-emerald-950 font-bold text-xs sm:text-sm active:scale-[0.98] transition-all shadow-md flex items-center gap-1.5 border border-white/60"
              >
                <span>{language === 'gu' ? 'નવો સિલેબસ જુઓ' : 'Explore 2026-27 Syllabus'}</span>
                <ArrowRight className="w-4 h-4 text-emerald-800" />
              </button>

              <button
                onClick={() => onNavigateTab('books')}
                className="px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-xs sm:text-sm active:scale-[0.98] transition-all flex items-center gap-1.5 backdrop-blur-md"
              >
                <Library className="w-4 h-4 text-emerald-200" />
                <span>{language === 'gu' ? 'ફ્રી સરકારી પુસ્તકો' : 'Free Government Books'}</span>
              </button>

              <button
                onClick={onOpenOrientation}
                className="px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-xs sm:text-sm active:scale-[0.98] transition-all flex items-center gap-1.5 backdrop-blur-md"
              >
                <Compass className="w-4 h-4 text-emerald-200" />
                <span>{language === 'gu' ? 'ક્યાંથી શરૂ કરવું?' : 'Beginner Diagnostic'}</span>
              </button>
            </div>
          </div>

          {/* Right Visual Showcase (Compact Arched Image Pattern) */}
          <div className="relative mx-auto w-full max-w-[310px] shrink-0 py-1 lg:mx-0">
            <div
              aria-hidden="true"
              className="absolute inset-x-4 inset-y-4 rotate-3 rounded-t-[7.5rem] rounded-b-[1.75rem] bg-emerald-300/40"
            />
            <div
              aria-hidden="true"
              className="absolute -left-1 top-12 h-12 w-12 rounded-full border border-white/30"
            />

            <div className="relative h-[210px] sm:h-[240px] lg:h-[260px] w-full overflow-hidden rounded-t-[7.5rem] rounded-b-[1.75rem] border-[4px] border-white/90 shadow-xl">
              <Image
                src="/images/books/books-2.jpg"
                alt={language === 'gu' ? 'પુસ્તકોથી ભરેલું શાંત પુસ્તકાલય' : 'A quiet library filled with books'}
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 310px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/85 via-emerald-950/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4 text-white sm:p-5">
                <p className="text-[9px] font-medium uppercase tracking-[0.18em] text-emerald-100">
                  {language === 'gu' ? 'તમારી તૈયારીનું સ્થાન' : 'Your place to prepare'}
                </p>
                <p className="mt-0.5 text-base font-semibold leading-tight sm:text-lg">
                  {language === 'gu' ? 'દરરોજ એક પગલું આગળ' : 'One focused step at a time'}
                </p>
              </div>
            </div>

            <div className="absolute right-0 top-5 rounded-xl border border-white/80 bg-white/95 px-3 py-2 text-stone-800 shadow-lg backdrop-blur-md sm:-right-2">
              <p className="text-[8px] font-medium uppercase tracking-[0.16em] text-emerald-700">
                {language === 'gu' ? 'તમારું લક્ષ્ય' : 'Your goal'}
              </p>
              <p className="mt-0.5 text-xs font-semibold">
                GPSC <span className="text-emerald-600">·</span> UPSC
              </p>
              <p className="text-[9px] text-stone-500">2026–27</p>
            </div>
          </div>

        </div>

        {/* Key Highlights Strip */}
        <div className="pt-3 border-t border-white/15 grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 relative z-10 text-xs text-emerald-100">
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
            <span className="font-medium text-[11px] sm:text-xs">{language === 'gu' ? '૧૦૦% નિઃશુલ્ક સરકારી PDFs' : '100% Free Official PDFs'}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
            <span className="font-medium text-[11px] sm:text-xs">{language === 'gu' ? '૨૦૨૬-૨૭ ની નવીનતમ પદ્ધતિ' : 'Updated 2026–27 Scheme'}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
            <span className="font-medium text-[11px] sm:text-xs">{language === 'gu' ? 'પાછલા વર્ષોના પેપર્સ (PYQs)' : 'Year-Wise Solved PYQs'}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
            <span className="font-medium text-[11px] sm:text-xs">{language === 'gu' ? '૫-મિનિટ ક્વિક રિવિઝન નોટ્સ' : '5-Min High-Yield Summaries'}</span>
          </div>
        </div>

      </div>



      {/* 4 General High-Level Pillars (Overview Only) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        
        <div className="p-6 rounded-3xl bg-white border border-stone-200 shadow-md space-y-2">
          <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-800 flex items-center justify-center">
            <Award className="w-5 h-5" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-stone-900">1,400</div>
          <div className="text-sm font-semibold text-stone-800">
            {language === 'gu' ? 'કુલ મેરિટ ગુણ (૨૦૨૬-૨૭)' : 'Total Merit Selection Marks'}
          </div>
          <p className="text-xs text-stone-500 leading-relaxed">
            {language === 'gu' ? '૨૦૦ પ્રિલિમ્સ + ૧,૨૫૦ મેઈન્સ + ૧૫૦ ઇન્ટરવ્યુ' : '200 Prelims + 1,250 Mains Merit + 150 Interview'}
          </p>
        </div>

        <div className="p-6 rounded-3xl bg-white border border-stone-200 shadow-md space-y-2">
          <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-800 flex items-center justify-center">
            <Library className="w-5 h-5" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-stone-900">100%</div>
          <div className="text-sm font-semibold text-stone-800">
            {language === 'gu' ? 'નિઃશુલ્ક સત્તાવાર PDF' : 'Free Government Publications'}
          </div>
          <p className="text-xs text-stone-500 leading-relaxed">
            {language === 'gu' ? 'GCERT, NCERT, બંધારણ, બજેટ અને ARC-2' : 'GCERT, NCERT, Bare Constitution, Budget & 2nd ARC'}
          </p>
        </div>

        <div className="p-6 rounded-3xl bg-white border border-stone-200 shadow-md space-y-2">
          <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-800 flex items-center justify-center">
            <Target className="w-5 h-5" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-stone-900">5+ Years</div>
          <div className="text-sm font-semibold text-stone-800">
            {language === 'gu' ? 'વર્ષવાર પાછલા પ્રશ્નો (PYQ)' : 'Year-Wise Past Papers'}
          </div>
          <p className="text-xs text-stone-500 leading-relaxed">
            {language === 'gu' ? '૨૦૧૯ થી ૨૦૨૪ પ્રિલિમ્સ & મેઈન્સ' : '2019-2024 Prelims & Mains with Model Outlines'}
          </p>
        </div>

        <div className="p-6 rounded-3xl bg-white border border-stone-200 shadow-md space-y-2">
          <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-800 flex items-center justify-center">
            <FileText className="w-5 h-5" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-stone-900">5 Min</div>
          <div className="text-sm font-semibold text-stone-800">
            {language === 'gu' ? 'ટોપિક સમરી નોટ્સ' : 'High-Yield Topic Summaries'}
          </div>
          <p className="text-xs text-stone-500 leading-relaxed">
            {language === 'gu' ? 'મુખ્ય કલમો, પ્રિલિમ્સ ટ્રેપ્સ અને મેઈન્સ કીવર્ડ્સ' : 'Articles, Examiner Traps & Mains Writing Keywords'}
          </p>
        </div>

      </div>

      {/* Live Examination Radar on Home Page */}
      <section className="space-y-4 pt-2">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-stone-900 tracking-tight flex items-center gap-2.5">
              <span className="relative flex h-3.5 w-3.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-rose-600"></span>
              </span>
              <span>{language === 'gu' ? 'લાઇવ એક્ઝામ રડાર અને કાઉન્ટડાઉન' : 'Live Exam Radar & Countdown'}</span>
            </h2>
            <p className="text-xs sm:text-sm text-stone-500 mt-1">
              {language === 'gu'
                ? 'GPSC અને UPSC ની લક્ષિત પરીક્ષા તારીખો, સત્તાવાર સૂચનાઓ અને સેકન્ડ-બાય-સેકન્ડ રીઅલ-ટાઇમ કાઉન્ટડાઉન.'
                : 'Real-time countdown for GPSC & UPSC milestones, official commission alerts, and recent papers.'}
            </p>
          </div>
        </div>

        <LiveExamTracker language={language} onOpenPaper={onOpenPaper} />
      </section>

      {/* Dedicated Section Cards */}
      <div className="space-y-4">
        <div className="space-y-0.5">
          <h2 className="text-xl sm:text-2xl font-bold text-stone-900 tracking-tight">
            {language === 'gu' ? 'સંકલ્પ મુખ્ય વિભાગો' : 'Sankalp Specialized Learning Hubs'}
          </h2>
          <p className="text-sm text-stone-500">
            {language === 'gu' ? 'દરેક ટેબમાં સંપૂર્ણ વિગતવાર માહિતી અલગથી ઉપલબ્ધ છે' : 'Dedicated portals designed for targeted, distraction-free preparation'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* Section 1: Syllabus */}
          <div
            onClick={() => onNavigateTab('syllabus')}
            className="p-6 rounded-3xl bg-white border border-stone-200 shadow-md hover:-translate-y-0.5 hover:border-emerald-400 hover:bg-emerald-50/70 hover:shadow-md active:scale-[0.99] transition-all cursor-pointer group flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald-800 flex items-center justify-center group-hover:bg-emerald-700 group-hover:text-white transition-colors">
                <GraduationCap className="w-5 h-5" />
              </div>
              <h3 className="text-base font-semibold text-stone-900 group-hover:text-emerald-900 transition-colors">
                {language === 'gu' ? 'અધિકૃત સિલેબસ ૨૦૨૬-૨૭' : 'Official Syllabus 2026–27'}
              </h3>
              <p className="text-sm text-stone-500 leading-relaxed">
                {language === 'gu' 
                  ? 'નવીનતમ ૨૦૨૬-૨૭ યોજના: ૧ પ્રિલિમ્સ પેપર (૨૦૦ ગુણ), ૭ મેઈન્સ પેપર્સ (૧,૨૫૦ મેરિટ) અને ૬-મહિનાનો સ્ટડી પ્લાન.'
                  : 'Official 2026-27 exam scheme: Single Prelims Paper (200 marks), 7 Mains Papers (1,250 merit), and structured 6-month roadmap.'}
              </p>
            </div>
            <div className="pt-3 border-t border-emerald-200/70 flex items-center justify-between text-sm font-semibold text-emerald-800 group-hover:translate-x-1 transition-transform">
              <span>{language === 'gu' ? 'સિલેબસ જુઓ →' : 'View Full Syllabus →'}</span>
            </div>
          </div>

          {/* Section 2: Books */}
          <div
            onClick={() => onNavigateTab('books')}
            className="p-6 rounded-3xl bg-white border border-stone-200 shadow-md hover:-translate-y-0.5 hover:border-emerald-400 hover:bg-emerald-50/70 hover:shadow-md active:scale-[0.99] transition-all cursor-pointer group flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald-800 flex items-center justify-center group-hover:bg-emerald-700 group-hover:text-white transition-colors">
                <Library className="w-5 h-5" />
              </div>
              <h3 className="text-base font-semibold text-stone-900 group-hover:text-emerald-900 transition-colors">
                {language === 'gu' ? '૧૦૦% ફ્રી પુસ્તકાલય & બુકલિસ્ટ' : '100% Free Book Vault & List'}
              </h3>
              <p className="text-sm text-stone-500 leading-relaxed">
                {language === 'gu'
                  ? 'સરકારી પ્રમાણિત PDF ડાયરેક્ટ ડાઉનલોડ (GCERT, NCERT, બજેટ, પાક્ષિક) અને મીડિયમ મુજબ બુકલિસ્ટ જનરેટર.'
                  : 'Direct authorized PDF links for government textbooks, state budgets, and customizable booklists for Gujarati & English.'}
              </p>
            </div>
            <div className="pt-3 border-t border-emerald-200/70 flex items-center justify-between text-sm font-semibold text-emerald-800 group-hover:translate-x-1 transition-transform">
              <span>{language === 'gu' ? 'પુસ્તકાલય ખોલો →' : 'Access Library →'}</span>
            </div>
          </div>

          {/* Section 3: Notes */}
          <div
            onClick={() => onNavigateTab('notes')}
            className="p-6 rounded-3xl bg-white border border-stone-200 shadow-md hover:-translate-y-0.5 hover:border-emerald-400 hover:bg-emerald-50/70 hover:shadow-md active:scale-[0.99] transition-all cursor-pointer group flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald-800 flex items-center justify-center group-hover:bg-emerald-700 group-hover:text-white transition-colors">
                <FileText className="w-5 h-5" />
              </div>
              <h3 className="text-base font-semibold text-stone-900 group-hover:text-emerald-900 transition-colors">
                {language === 'gu' ? 'ટોપિક-વાઇઝ રિવિઝન નોટ્સ' : 'Topic-Wise Revision Notes'}
              </h3>
              <p className="text-sm text-stone-500 leading-relaxed">
                {language === 'gu'
                  ? 'દરેક વિષયના ૫-મિનિટ હાઇ-યીલ્ડ મુદ્દાઓ, યાદ રાખવાની કલમો, પ્રિલિમ્સ ટ્રેપ્સ અને મેઈન્સ વિશ્લેષણ કીવર્ડ્સ.'
                  : '5-minute rapid summaries for every topic with must-remember articles, frequent prelims traps, and mains keywords.'}
              </p>
            </div>
            <div className="pt-3 border-t border-emerald-200/70 flex items-center justify-between text-sm font-semibold text-emerald-800 group-hover:translate-x-1 transition-transform">
              <span>{language === 'gu' ? 'નોટ્સ વાંચો →' : 'Read Notes →'}</span>
            </div>
          </div>

          {/* Section 4: PYQs */}
          <div
            onClick={() => onNavigateTab('practice')}
            className="p-6 rounded-3xl bg-white border border-stone-200 shadow-md hover:-translate-y-0.5 hover:border-emerald-400 hover:bg-emerald-50/70 hover:shadow-md active:scale-[0.99] transition-all cursor-pointer group flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald-800 flex items-center justify-center group-hover:bg-emerald-700 group-hover:text-white transition-colors">
                <Target className="w-5 h-5" />
              </div>
              <h3 className="text-base font-semibold text-stone-900 group-hover:text-emerald-900 transition-colors">
                {language === 'gu' ? 'પાછલા પેપર્સ (PYQ)' : 'Year-Wise Past Papers (PYQ)'}
              </h3>
              <p className="text-sm text-stone-500 leading-relaxed">
                {language === 'gu'
                  ? 'સાઇડબારમાંથી ૨૦૧૯ થી ૨૦૨૪ ના પ્રિલિમ્સ અને મેઈન્સ પેપર્સ પસંદ કરી વિગતવાર સમજૂતી સાથે સોલ્વ કરો.'
                  : 'Interactive year sidebar (2019-2024) with instant elimination reasoning and Mains model answer outlines.'}
              </p>
            </div>
            <div className="pt-3 border-t border-emerald-200/70 flex items-center justify-between text-sm font-semibold text-emerald-800 group-hover:translate-x-1 transition-transform">
              <span>{language === 'gu' ? 'PYQ બેંક ખોલો →' : 'Practice PYQs →'}</span>
            </div>
          </div>

          {/* Section 5: Current Affairs */}
          <div
            onClick={() => onNavigateTab('current_affairs')}
            className="p-6 rounded-3xl bg-white border border-stone-200 shadow-md hover:-translate-y-0.5 hover:border-emerald-400 hover:bg-emerald-50/70 hover:shadow-md active:scale-[0.99] transition-all cursor-pointer group flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald-800 flex items-center justify-center group-hover:bg-emerald-700 group-hover:text-white transition-colors">
                <Newspaper className="w-5 h-5" />
              </div>
              <h3 className="text-base font-semibold text-stone-900 group-hover:text-emerald-900 transition-colors">
                {language === 'gu' ? 'દૈનિક વર્તમાન પ્રવાહો' : 'Syllabus Current Affairs'}
              </h3>
              <p className="text-sm text-stone-500 leading-relaxed">
                {language === 'gu'
                  ? 'The Hindu અને Indian Express માંથી સિલેબસ-લિંક્ડ વિશ્લેષણ, પ્રિલિમ્સ એંગલ અને મેઈન્સ પ્રશ્નો.'
                  : 'Daily news anchored to GS papers with visual case studies, prelims facts, and mains thought prompts.'}
              </p>
            </div>
            <div className="pt-3 border-t border-emerald-200/70 flex items-center justify-between text-sm font-semibold text-emerald-800 group-hover:translate-x-1 transition-transform">
              <span>{language === 'gu' ? 'પ્રવાહો વાંચો →' : 'View Current Affairs →'}</span>
            </div>
          </div>

          {/* Section 6: Live Radar */}
          <div
            onClick={() => onNavigateTab('live_radar')}
            className="p-6 rounded-3xl bg-white border border-stone-200 shadow-md hover:-translate-y-0.5 hover:border-emerald-400 hover:bg-emerald-50/70 hover:shadow-md active:scale-[0.99] transition-all cursor-pointer group flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald-800 flex items-center justify-center group-hover:bg-emerald-700 group-hover:text-white transition-colors">
                <Radio className="w-5 h-5" />
              </div>
              <h3 className="text-base font-semibold text-stone-900 group-hover:text-emerald-900 transition-colors">
                {language === 'gu' ? 'લાઇવ એક્ઝામ રડાર' : 'Live Exam Radar'}
              </h3>
              <p className="text-sm text-stone-500 leading-relaxed">
                {language === 'gu'
                  ? 'GPSC અને UPSC ની સત્તાવાર જાહેરાતો, હોલ ટિકિટ, કટઓફ અને કેલેન્ડરની રીઅલ-ટાઇમ અપડેટ્સ.'
                  : 'Real-time monitoring of official GPSC & UPSC recruitment notifications, calendars, and cutoffs.'}
              </p>
            </div>
            <div className="pt-3 border-t border-emerald-200/70 flex items-center justify-between text-sm font-semibold text-emerald-800 group-hover:translate-x-1 transition-transform">
              <span>{language === 'gu' ? 'લાઇવ રડાર જુઓ →' : 'Check Live Updates →'}</span>
            </div>
          </div>

        </div>
      </div>

      {/* Daily Study Methodology Tip Banner */}
      <div className="p-5 sm:p-6 rounded-3xl bg-emerald-50 border border-emerald-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="text-xs font-semibold uppercase tracking-wider text-emerald-900 flex items-center gap-1.5">
            <Zap className="w-4 h-4 text-emerald-700" />
            <span>{language === 'gu' ? 'સંકલ્પ અભ્યાસ પદ્ધતિ (Active Recall):' : 'Sankalp Study Golden Rule:'}</span>
          </div>
          <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
            {language === 'gu'
              ? 'ફક્ત પુસ્તક વાંચવાથી યાદ રહેતું નથી. ૧૦ મિનિટ વાંચો અને ત્યારબાદ તુરંત નોટ્સમાંથી મુખ્ય કલમો યાદ કરવાનો પ્રયાસ કરો અને ૨ PYQ સોલ્વ કરો.'
              : 'Passive reading creates an illusion of competence. Read 10 minutes, test yourself immediately with the Checkpoint Quiz, and solve 2 PYQs.'}
          </p>
        </div>

        <button
          onClick={() => onNavigateTab('notes')}
          className="px-5 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 active:scale-[0.98] text-white text-sm font-semibold transition-all shrink-0 shadow-md"
        >
          {language === 'gu' ? 'નોટ્સ રિવિઝન શરૂ કરો' : 'Start Revision Notes'}
        </button>
      </div>

    </div>
  );
};
