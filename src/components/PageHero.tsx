import React from 'react';

interface PageHeroProps {
  kicker: string;
  title: string;
  description: string;
}

export function PageHero({ kicker, title, description }: PageHeroProps) {
  return (
    <section className="bg-df-forest text-white py-12 border-b-4 border-df-terracotta">
      <div className="editorial-container">
        <div className="font-condensed uppercase tracking-widest text-sm text-[#CFE3BE] mb-1.5">{kicker}</div>
        <h1 className="font-condensed text-3xl md:text-[2.65rem] font-bold uppercase tracking-wide mb-2.5">
          {title}
        </h1>
        <p className="max-w-2xl text-white/90 text-base leading-relaxed">{description}</p>
      </div>
    </section>
  );
}
