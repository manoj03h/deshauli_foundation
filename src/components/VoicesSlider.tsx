'use client';

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { VOICE_QUOTES } from '@/data/foundation';

export function VoicesSlider() {
  const [index, setIndex] = useState(0);
  const current = VOICE_QUOTES[index];

  const prev = () => setIndex((i) => (i - 1 + VOICE_QUOTES.length) % VOICE_QUOTES.length);
  const next = () => setIndex((i) => (i + 1) % VOICE_QUOTES.length);

  return (
    <div className="relative px-8 md:px-11">
      <button
        type="button"
        onClick={prev}
        aria-label="Previous quote"
        className="absolute left-0 top-1/2 -translate-y-1/2 text-df-muted hover:text-df-forest p-1 transition-colors"
      >
        <ChevronLeft className="w-7 h-7" />
      </button>

      <article className="max-w-3xl mx-auto grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-7 items-center">
        <div className="w-36 h-36 mx-auto rounded-full bg-df-cream border-[3px] border-df-sage flex flex-col items-center justify-center text-center p-3">
          <span className="font-serif text-3xl font-bold text-df-forest leading-none">{current.initials}</span>
          <span className="text-[11px] font-bold uppercase tracking-wider text-df-terracotta mt-1.5">
            {current.role}
          </span>
        </div>

        <div>
          <blockquote className="text-[1.06rem] font-semibold text-df-ink leading-relaxed mb-2.5">
            &ldquo;{current.quote}&rdquo;
          </blockquote>
          <div className="text-sm font-semibold text-df-muted">&mdash; {current.author}</div>
        </div>
      </article>

      <button
        type="button"
        onClick={next}
        aria-label="Next quote"
        className="absolute right-0 top-1/2 -translate-y-1/2 text-df-muted hover:text-df-forest p-1 transition-colors"
      >
        <ChevronRight className="w-7 h-7" />
      </button>

      <div className="flex justify-center gap-2 mt-6" role="tablist" aria-label="Voices indicators">
        {VOICE_QUOTES.map((q, idx) => (
          <button
            key={q.id}
            type="button"
            onClick={() => setIndex(idx)}
            aria-label={`Show quote by ${q.author}`}
            aria-current={idx === index}
            className={`w-2.5 h-2.5 rounded-full transition-all ${
              idx === index ? 'bg-df-sage scale-125' : 'bg-stone-300 hover:bg-stone-400'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
