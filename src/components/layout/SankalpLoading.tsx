'use client';

import React from 'react';
import Image from 'next/image';

interface SankalpLoadingProps {
  message?: string;
  fullScreen?: boolean;
}

export const SankalpLoading: React.FC<SankalpLoadingProps> = ({
  message = 'લોડ થઈ રહ્યું છે… (Loading Sankalp…)',
  fullScreen = false,
}) => {
  return (
    <div
      className={`flex w-full flex-col items-center justify-center p-8 text-center animate-in fade-in duration-200 ${
        fullScreen ? 'min-h-screen bg-[#edf3ee]' : 'min-h-[50vh]'
      }`}
    >
      <div className="relative mb-4 flex h-20 w-20 items-center justify-center">
        {/* Outer animated spinner ring */}
        <div className="absolute inset-0 rounded-2xl border-2 border-emerald-200 border-t-emerald-700 animate-spin" />

        {/* Centered logo */}
        <div className="relative flex h-14 w-14 items-center justify-center rounded-xl bg-white p-1.5 shadow-md">
          <Image
            src="/sankalp-logo.png"
            alt="Sankalp"
            width={64}
            height={64}
            className="h-full w-full object-contain"
            priority
          />
        </div>
      </div>

      <div className="space-y-1 max-w-xs">
        <p className="text-sm font-bold text-stone-900">
          Sankalp <span className="text-emerald-700">(સંકલ્પ)</span>
        </p>
        <p className="text-xs font-medium text-stone-500">
          {message}
        </p>
      </div>

      {/* Modern animated progress line */}
      <div className="mt-3.5 h-1 w-28 overflow-hidden rounded-full bg-stone-200">
        <div className="h-full w-1/2 bg-emerald-700 rounded-full animate-pulse" />
      </div>
    </div>
  );
};

export default SankalpLoading;
