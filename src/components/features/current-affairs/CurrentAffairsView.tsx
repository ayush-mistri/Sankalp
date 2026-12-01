'use client';

import React, { useState } from 'react';
import { Language } from '@/types';
import { CURRENT_AFFAIRS } from '@/data/currentAffairs';
import { 
  Maximize2,
  Newspaper, 
  PenTool, 
  Sparkles, 
  Tag 
} from 'lucide-react';
import { CurrentAffairItem } from '@/types';
import { InteractiveImageModal } from '@/components/InteractiveImageModal';

interface CurrentAffairsViewProps {
  language: Language;
}

type FilterPaperType = 'all' | 'GS-1' | 'GS-2' | 'GS-3';

export const CurrentAffairsView: React.FC<CurrentAffairsViewProps> = ({ language }) => {
  const [selectedPaper, setSelectedPaper] = useState<FilterPaperType>('all');
  const [modalItem, setModalItem] = useState<CurrentAffairItem | null>(null);

  const filteredItems = CURRENT_AFFAIRS.filter((item) => {
    return selectedPaper === 'all' || item.gsPaper === selectedPaper;
  });

  return (
    <div className="w-full space-y-4 animate-in fade-in duration-300">
      
      {/* Header Banner in Emerald & White */}
      <div className="relative overflow-hidden p-4 sm:p-6 rounded-2xl bg-gradient-to-br from-emerald-900 via-[#0c382b] to-teal-900 text-white shadow-xl space-y-3.5 border border-emerald-600/40">
        {/* Ambient Glow */}
        <div className="absolute -right-10 -bottom-10 w-96 h-96 bg-emerald-400/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -left-10 -top-10 w-80 h-80 bg-teal-400/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-white/20 via-emerald-300/15 to-white/10 backdrop-blur-md border border-white/25 text-white text-xs font-semibold tracking-wide shadow-xs">
          <Newspaper className="w-3.5 h-3.5 text-emerald-300" />
          <span>{language === 'gu' ? 'દૈનિક વર્તમાન પ્રવાહો - સિલેબસ લિંક્ડ' : 'Syllabus-Anchored Current Affairs'}</span>
        </div>
        <div className="space-y-1 max-w-4xl">
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight leading-tight">
            {language === 'gu'
              ? 'અસંબંધિત સમાચારો છોડો, માત્ર સિલેબસ-સંબંધિત ઘટનાઓ વાંચો'
              : 'No Random News. Only Events Mapped to GPSC GS Papers.'}
          </h1>
          <p className="text-emerald-100 text-xs leading-relaxed max-w-3xl">
            {language === 'gu'
              ? 'અહીં દરેક સમાચારને તેના GS પેપર, પ્રિલિમ્સ સંભવિત પ્રશ્ન અને મેઈન્સ ઉત્તરલેખનના મુદ્દા સાથે સાંકળવામાં આવેલ છે.'
              : 'Every news brief is anchored to an official GS syllabus topic, complete with a Prelims factual angle and a Mains analytical thought prompt.'}
          </p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs font-bold">
        {[
          { id: 'all' as FilterPaperType, labelEn: 'All Papers', labelGu: 'બધા પેપર્સ' },
          { id: 'GS-1' as FilterPaperType, labelEn: 'GS-1: History & Heritage', labelGu: 'GS-1: ઇતિહાસ અને વારસો' },
          { id: 'GS-2' as FilterPaperType, labelEn: 'GS-2: Polity & Governance', labelGu: 'GS-2: બંધારણ અને શાસન' },
          { id: 'GS-3' as FilterPaperType, labelEn: 'GS-3: Economy & Science', labelGu: 'GS-3: અર્થતંત્ર અને વિજ્ઞાન' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setSelectedPaper(tab.id)}
            className={`px-4 py-2.5 rounded-xl transition-all whitespace-nowrap border ${
              selectedPaper === tab.id
                ? 'bg-emerald-700 text-white border-emerald-700 shadow-md font-bold'
                : 'bg-white text-stone-700 border-stone-200 hover:border-emerald-300'
            }`}
          >
            {language === 'gu' ? tab.labelGu : tab.labelEn}
          </button>
        ))}
      </div>

      {/* News Cards List */}
      <div className="space-y-5">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="p-6 sm:p-7 rounded-2xl bg-white border border-stone-200 shadow-md space-y-4 hover:border-emerald-400 transition-all"
          >
            {/* Top Bar: Paper Badge + Syllabus Anchor */}
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200 font-medium">
                  {item.gsPaper}
                </span>
                <span className="flex items-center gap-1 font-mono text-emerald-700 text-[11px]">
                  <Tag className="w-3.5 h-3.5 text-emerald-500" />
                  {language === 'gu' ? item.topicTagGu : item.topicTagEn}
                </span>
              </div>
              <span className="text-stone-400 text-[11px]">{item.date}</span>
            </div>

            {/* Visual Thematic Image */}
            {item.imageUrl && (
              <div 
                onClick={() => setModalItem(item)}
                className="relative h-48 sm:h-56 w-full rounded-xl overflow-hidden border border-stone-200 group bg-stone-100 cursor-pointer hover:border-emerald-500 transition-all"
                title={language === 'gu' ? 'ઇન્ટરેક્ટિવ ઝૂમ અને વિશ્લેષણ માટે ક્લિક કરો' : 'Click to inspect visual reference in high-res'}
              >
                <img
                  src={item.imageUrl}
                  alt={language === 'gu' ? item.headlineGu : item.headlineEn}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900/75 via-transparent to-transparent flex items-end justify-between p-3.5">
                  <span className="text-[11px] text-white/95 font-semibold drop-shadow-md">
                    {language === 'gu' ? 'વિઝ્યુઅલ કેસ સ્ટડી • ' + item.topicTagGu : 'Visual Reference • ' + item.topicTagEn}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-stone-900/80 backdrop-blur-xs text-[10px] font-bold text-white group-hover:bg-emerald-700 transition-colors">
                    <Maximize2 className="w-3 h-3 text-emerald-300" />
                    <span>{language === 'gu' ? 'ઝૂમ & એનાલિસિસ' : 'Zoom & Clues'}</span>
                  </span>
                </div>
              </div>
            )}

            {/* Headline */}
            <h2 className="text-base font-semibold text-stone-900 leading-snug">
              {language === 'gu' ? item.headlineGu : item.headlineEn}
            </h2>

            {/* Summary */}
            <p className="text-xs sm:text-sm text-stone-500 leading-relaxed">
              {language === 'gu' ? item.summaryGu : item.summaryEn}
            </p>

            {/* Prelims & Mains Dual Anchor Boxes */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
              {/* Prelims Box */}
              <div className="p-4 rounded-xl bg-emerald-50/60 border border-emerald-200 text-xs space-y-1">
                <div className="flex items-center gap-1.5 font-semibold text-emerald-900">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                  <span>{language === 'gu' ? 'પ્રિલિમ્સ મહત્વ (Prelims Angle):' : 'Prelims Focus:'}</span>
                </div>
                <p className="text-stone-600 leading-relaxed text-[11px]">
                  {language === 'gu' ? item.prelimsAngleGu : item.prelimsAngleEn}
                </p>
              </div>

              {/* Mains Box */}
              <div className="p-4 rounded-xl bg-emerald-50/60 border border-emerald-200 text-xs space-y-1">
                <div className="flex items-center gap-1.5 font-semibold text-emerald-900">
                  <PenTool className="w-3.5 h-3.5 text-emerald-600" />
                  <span>{language === 'gu' ? 'મેઈન્સ ઉત્તરલેખન પ્રશ્ન (Mains Angle):' : 'Mains Thought Prompt:'}</span>
                </div>
                <p className="text-stone-600 leading-relaxed italic text-[11px]">
                  {language === 'gu' ? item.mainsAngleGu : item.mainsAngleEn}
                </p>
              </div>
            </div>

          </div>
        ))}
      </div>

      {/* Interactive Modal for Current Affairs Image */}
      {modalItem && modalItem.imageUrl && (
        <InteractiveImageModal
          isOpen={!!modalItem}
          onClose={() => setModalItem(null)}
          imageUrl={modalItem.imageUrl}
          titleEn={modalItem.headlineEn}
          titleGu={modalItem.headlineGu}
          captionEn={modalItem.summaryEn}
          captionGu={modalItem.summaryGu}
          source={`The Hindu / Indian Express / PIB (${modalItem.date})`}
          annotations={[
            {
              tagEn: '🎯 Prelims Focus',
              tagGu: '🎯 પ્રિલિમ્સ એંગલ',
              noteEn: modalItem.prelimsAngleEn,
              noteGu: modalItem.prelimsAngleGu,
            },
            {
              tagEn: '✍️ Mains Thought Prompt',
              tagGu: '✍️ મેઈન્સ વિચાર પ્રશ્ન',
              noteEn: modalItem.mainsAngleEn,
              noteGu: modalItem.mainsAngleGu,
            },
          ]}
          language={language}
        />
      )}

    </div>
  );
};
