import React, { Suspense } from 'react';
import SankalpApp from '@/components/SankalpApp';
import { SankalpLoading } from '@/components/layout';
import { ActiveTab, Language } from '@/types';

const VALID_TABS: ActiveTab[] = [
  'home',
  'syllabus',
  'books',
  'notes',
  'practice',
  'reader',
  'current_affairs',
  'live_radar',
  'readiness',
  'roadmap',
  'resources',
];

const isValidTab = (tab: unknown): tab is ActiveTab =>
  typeof tab === 'string' && VALID_TABS.includes(tab as ActiveTab);

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string; lang?: string }>;
}) {
  const params = await searchParams;
  const initialTab = isValidTab(params?.tab) ? params.tab : undefined;
  const initialLanguage: Language | undefined =
    params?.lang === 'gu' || params?.lang === 'en' ? params.lang : undefined;

  return (
    <Suspense fallback={<SankalpLoading fullScreen={true} />}>
      <SankalpApp initialTab={initialTab} initialLanguage={initialLanguage} />
    </Suspense>
  );
}
