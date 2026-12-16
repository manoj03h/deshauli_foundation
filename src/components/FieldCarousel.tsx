'use client';

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { FIELD_SLIDES } from '@/data/foundation';

export function FieldCarousel() {
  const [index, setIndex] = useState(0);
  const slide = FIELD_SLIDES[index];

  const prev = () => setIndex((i) => (i - 1 + FIELD_SLIDES.length) % FIELD_SLIDES.length);
  const next = () => setIndex((i) => (i + 1) % FIELD_SLIDES.length);

  return (
    <div className="relative rounded overflow-hidden bg-df-hero shadow-editorial" aria-label="Fieldwork Slideshow">
      <figure className="m-0">
        <img
          src={slide.image}
          alt={slide.alt}
          className="w-full h-[310px] object-cover transition-opacity duration-300"
        />
        <figcaption className="bg-df-hero/95 text-white px-4 py-3 text-sm leading-snug">
          <strong className="text-[#B7D69B]">{slide.title}:</strong> {slide.description}
        </figcaption>
      </figure>

      <button
        type="button"
        onClick={prev}
        aria-label="Previous field photo"
        className="absolute top-[40%] left-2.5 -translate-y-1/2 w-8 h-8 rounded-full bg-black/65 border border-white/45 text-white inline-flex items-center justify-center hover:bg-df-forest transition-colors"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>

      <button
        type="button"
        onClick={next}
        aria-label="Next field photo"
        className="absolute top-[40%] right-2.5 -translate-y-1/2 w-8 h-8 rounded-full bg-black/65 border border-white/45 text-white inline-flex items-center justify-center hover:bg-df-forest transition-colors"
      >
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
}
