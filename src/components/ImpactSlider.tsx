'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { IMPACT_STORIES } from '@/data/foundation';

export function ImpactSlider() {
  const [index, setIndex] = useState(0);
  const current = IMPACT_STORIES[index];

  const prev = () => setIndex((i) => (i - 1 + IMPACT_STORIES.length) % IMPACT_STORIES.length);
  const next = () => setIndex((i) => (i + 1) % IMPACT_STORIES.length);

  return (
    <div className="relative px-8 md:px-11">
      <button
        type="button"
        onClick={prev}
        aria-label="Previous impact story"
        className="absolute left-0 top-1/2 -translate-y-1/2 text-df-muted hover:text-df-forest p-1 transition-colors"
      >
        <ChevronLeft className="w-7 h-7" />
      </button>

      <article className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div className="rounded overflow-hidden border border-stone-200 bg-df-cream">
          <img src={current.image} alt={current.alt} className="w-full h-[305px] object-cover" />
        </div>

        <div>
          <h3 className="text-xl font-bold text-df-ink mb-3">{current.location}</h3>
          <ul className="list-disc pl-5 space-y-2 text-df-muted text-[0.94rem] mb-4">
            {current.points.map((pt, idx) => (
              <li key={idx}>{pt}</li>
            ))}
          </ul>
          <Link
            href={current.linkHref}
            className="font-bold text-df-forest underline underline-offset-4 hover:text-df-crimson transition-colors"
          >
            {current.linkLabel}
          </Link>
        </div>
      </article>

      <button
        type="button"
        onClick={next}
        aria-label="Next impact story"
        className="absolute right-0 top-1/2 -translate-y-1/2 text-df-muted hover:text-df-forest p-1 transition-colors"
      >
        <ChevronRight className="w-7 h-7" />
      </button>

      <div className="flex justify-center gap-2 mt-6" role="tablist" aria-label="Impact story indicators">
        {IMPACT_STORIES.map((story, idx) => (
          <button
            key={story.id}
            type="button"
            onClick={() => setIndex(idx)}
            aria-label={`Show ${story.location}`}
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
