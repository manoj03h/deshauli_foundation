'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { X } from 'lucide-react';
import { FOUNDATION_INFO } from '@/data/foundation';

interface StoryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function StoryModal({ isOpen, onClose }: StoryModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="story-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-lg overflow-hidden bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-df-hero text-white px-6 py-4 flex items-center justify-between">
          <h3 id="story-modal-title" className="font-condensed text-xl font-bold uppercase tracking-wider">
            #MissionDeshauli — Sacred Groves &amp; Community Action
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="p-1 text-white/80 hover:text-white"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <p className="text-base font-medium text-df-ink">
            Founded in 2018 in Jamshedpur, Jharkhand, <strong>Deshauli Foundation</strong> unites ecological
            restoration, indigenous <em>Sarna</em> / <em>Deshauli</em> conservation, and youth leadership across five
            states.
          </p>
          <p className="text-sm text-df-body">
            Watch live field reels from Chakradharpur &amp; Kolhan sacred grove journeys, explore the 9-point Nakti Buru{' '}
            <em>DUNUB</em> resolutions, or register to volunteer as a district/block coordinator:
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={FOUNDATION_INFO.social.facebookReels}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-df-forest hover:bg-df-deep text-white text-sm font-bold px-5 py-2.5 transition-colors"
            >
              Watch Facebook Reels ↗
            </a>
            <Link
              href="/initiatives"
              onClick={onClose}
              className="rounded-full border border-df-forest text-df-forest hover:bg-df-forest hover:text-white text-sm font-bold px-5 py-2.5 transition-colors"
            >
              View 9-Point Resolutions
            </Link>
            <a
              href={FOUNDATION_INFO.registrationFormUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-stone-300 text-df-ink hover:border-df-forest text-sm font-bold px-5 py-2.5 transition-colors"
            >
              Official Registration Form
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
