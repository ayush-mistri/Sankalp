'use client';

import React from 'react';
import { ActiveTab, Language } from '@/types';
import {
  BookOpen,
  Compass,
  FileText,
  GraduationCap,
  Home,
  Library,
  Newspaper,
  PenTool,
  Radio,
  Target,
} from 'lucide-react';

interface SidebarProps {
  currentLanguage: Language;
  activeTab: ActiveTab;
  onTabChange: (tab: ActiveTab) => void;
  onOpenOrientation?: () => void;
}

interface SidebarItem {
  tab: ActiveTab;
  en: string;
  gu: string;
  icon: React.ComponentType<{ className?: string }>;
}

const primaryItems: SidebarItem[] = [
  { tab: 'home', en: 'Home', gu: 'હોમ', icon: Home },
  { tab: 'syllabus', en: 'Syllabus', gu: 'સિલેબસ', icon: BookOpen },
  { tab: 'roadmap', en: 'Roadmap', gu: 'અભ્યાસ માર્ગ', icon: Compass },
  { tab: 'books', en: 'Books', gu: 'પુસ્તકો', icon: Library },
  { tab: 'notes', en: 'Notes', gu: 'નોટ્સ', icon: FileText },
  { tab: 'practice', en: 'PYQ Practice', gu: 'PYQ અભ્યાસ', icon: PenTool },
  { tab: 'current_affairs', en: 'Current Affairs', gu: 'વર્તમાન પ્રવાહો', icon: Newspaper },
];

const toolItems: SidebarItem[] = [
  { tab: 'readiness', en: 'Readiness', gu: 'તૈયારી', icon: Target },
  { tab: 'live_radar', en: 'Live Exam Radar', gu: 'લાઇવ એક્ઝામ રડાર', icon: Radio },
  { tab: 'reader', en: 'Continue Reading', gu: 'વાંચન ચાલુ રાખો', icon: GraduationCap },
];

const isCurrentTab = (activeTab: ActiveTab, tab: ActiveTab) =>
  activeTab === tab || (tab === 'books' && activeTab === 'resources');

export const Sidebar: React.FC<SidebarProps> = ({
  currentLanguage,
  activeTab,
  onTabChange,
  onOpenOrientation,
}) => {
  const isGu = currentLanguage === 'gu';

  const renderItem = ({ tab, en, gu, icon: Icon }: SidebarItem) => {
    const isActive = isCurrentTab(activeTab, tab);
    return (
      <button
        key={tab}
        type="button"
        onClick={() => onTabChange(tab)}
        aria-current={isActive ? 'page' : undefined}
        className={`group flex w-full items-center gap-3 rounded-xl border px-3 py-2 text-left text-xs sm:text-[13px] font-semibold transition-all ${
          isActive
            ? 'border-emerald-700 bg-emerald-800 text-white shadow-xs'
            : 'border-transparent text-stone-700 hover:border-emerald-200 hover:bg-emerald-50/80 hover:text-emerald-950'
        }`}
      >
        <Icon
          className={`h-4 w-4 shrink-0 transition-transform group-hover:scale-105 ${
            isActive ? 'text-emerald-100' : 'text-stone-500 group-hover:text-emerald-700'
          }`}
        />
        <span className="truncate">{isGu ? gu : en}</span>
      </button>
    );
  };

  return (
    <aside
      aria-label={isGu ? 'સાઇડબાર નેવિગેશન' : 'Sidebar navigation'}
      className="hidden lg:flex lg:flex-col lg:w-64 lg:shrink-0 lg:sticky lg:top-[96px] lg:h-[calc(100vh-112px)] lg:self-start"
    >
      <div className="flex flex-col h-full rounded-2xl border border-stone-200/90 bg-white/95 p-3 shadow-sm backdrop-blur-sm">
        
        {/* Scrollable Navigation Menu (fills vertical space, scrolls independently on smaller screens) */}
        <div className="flex-1 overflow-y-auto space-y-3.5 pr-1 -mr-1">
          {/* Main Study Items */}
          <div className="space-y-1">
            <p className="px-3 pb-1 text-[10px] font-bold uppercase tracking-[0.14em] text-stone-400">
              {isGu ? 'મુખ્ય વિભાગો' : 'Study Menu'}
            </p>
            <nav className="space-y-1.5">{primaryItems.map(renderItem)}</nav>
          </div>

          {/* Tools & Tracking */}
          <div className="border-t border-stone-100 pt-2.5 space-y-1">
            <p className="px-3 pb-1 text-[10px] font-bold uppercase tracking-[0.14em] text-stone-400">
              {isGu ? 'વધુ સાધનો' : 'Tools & Tracking'}
            </p>
            <nav className="space-y-1.5">{toolItems.map(renderItem)}</nav>
          </div>
        </div>

        {/* Bottom Pinned Card: Exam Target & Quick Diagnostic */}
        <div className="mt-2 pt-2.5 border-t border-stone-100 space-y-2 shrink-0">
          <div className="rounded-xl bg-gradient-to-br from-emerald-50 via-stone-50 to-emerald-100/40 p-2.5 border border-emerald-100/80">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-emerald-950">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                {isGu ? 'GPSC ૨૦૨૬–૨૭' : 'GPSC 2026–27'}
              </span>
              <span className="text-[10px] font-semibold text-emerald-800 bg-emerald-100/80 px-1.5 py-0.5 rounded">
                1,400 M
              </span>
            </div>
            <p className="mt-1 text-[10px] leading-tight text-stone-600">
              {isGu ? '૨૦૦ પ્રિલિમ્સ + ૧,૨૫૦ મેરિટ' : '200 Prelims + 1,250 Mains'}
            </p>

            {onOpenOrientation && (
              <button
                type="button"
                onClick={onOpenOrientation}
                className="mt-2 w-full flex items-center justify-center gap-1.5 rounded-lg bg-white border border-stone-200/80 px-2 py-1 text-[11px] font-semibold text-stone-700 hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-900 transition-colors shadow-2xs"
              >
                <Compass className="h-3 w-3 text-emerald-700" />
                <span>{isGu ? 'ક્યાંથી શરૂ કરવું?' : 'Where to Start?'}</span>
              </button>
            )}
          </div>

          <div className="flex items-center justify-between px-1 text-[10px] text-stone-400">
            <span>{isGu ? '૧૦૦% નિઃશુલ્ક' : '100% Free Prep'}</span>
            <span>v2.4</span>
          </div>
        </div>

      </div>
    </aside>
  );
};
