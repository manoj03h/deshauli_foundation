import React from 'react';
import { PageHero } from '@/components/PageHero';
import { FOUNDATION_INFO, MEDIA_COVERAGE } from '@/data/foundation';

export default function MediaPage() {
  return (
    <main>
      <PageHero
        kicker="Press • Broadcasts • Field Reels"
        title="Media, Press & Field Archive"
        description="Documenting sacred grove journeys, radio awareness programs, and community voices across Jharkhand."
      />

      <section className="py-14" id="press">
        <div className="editorial-container">
          <h2 className="section-heading mb-7">Press &amp; Broadcast Highlights</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {MEDIA_COVERAGE.map((item) => (
              <article
                key={item.outlet}
                className="bg-white border border-stone-200 border-t-4 border-t-df-sage rounded p-6 flex flex-col justify-between"
              >
                <div>
                  <h3 className="font-condensed text-xl font-bold uppercase text-df-ink mb-2">{item.outlet}</h3>
                  <p className="text-sm font-semibold text-df-forest mb-2">{item.title}</p>
                  <p className="text-sm text-df-body">{item.summary}</p>
                </div>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-bold text-df-forest underline underline-offset-4 hover:text-df-crimson mt-4 inline-block"
                >
                  View Source Channel ↗
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className="dashed-divider">
        <hr />
      </div>

      <section className="py-14">
        <div className="editorial-container">
          <h2 className="section-heading text-center mb-8">Visual Field Stories &amp; Reels</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-stone-200">
            <a
              href={FOUNDATION_INFO.social.facebookReels}
              target="_blank"
              rel="noopener noreferrer"
              className="relative min-h-[300px] bg-df-hero text-white overflow-hidden group block"
            >
              <img
                src="/images/hero-sacred-grove.jpg"
                alt="Kolhan Deshauli site journey reels"
                className="w-full h-full min-h-[300px] object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"
              />
              <div
                className="absolute inset-0 p-5 flex flex-col justify-end"
                style={{ background: 'linear-gradient(to top, rgba(16,16,16,0.92), transparent)' }}
              >
                <span className="self-start bg-df-sage font-condensed text-[11px] font-bold uppercase px-2 py-0.5 mb-2">
                  Facebook Reels
                </span>
                <h3 className="font-condensed text-xl font-bold uppercase">Chakradharpur &amp; Kolhan Journeys</h3>
                <p className="text-xs text-stone-300">Aerial &amp; ground sacred grove documentation</p>
              </div>
            </a>

            <article className="bg-df-cream p-6 min-h-[300px] flex flex-col justify-between">
              <div>
                <div className="font-condensed text-xs font-bold uppercase tracking-wider text-df-terracotta mb-2">
                  Community Media
                </div>
                <h3 className="font-bold text-lg text-df-ink mb-2">Ho Samaj LIVE &amp; Maskal News</h3>
                <p className="text-sm">
                  Grassroots channels carry live broadcasts of DUNUB assemblies, World Nature Conservation Day drives,
                  and cultural gatherings.
                </p>
              </div>
              <a
                href={FOUNDATION_INFO.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-bold text-df-forest underline underline-offset-4"
              >
                Follow on Facebook ↗
              </a>
            </article>

            <a
              href={FOUNDATION_INFO.social.facebookPhotos}
              target="_blank"
              rel="noopener noreferrer"
              className="relative min-h-[300px] bg-df-hero text-white overflow-hidden group block"
            >
              <img
                src="/images/mission-deshauli.jpg"
                alt="Plantation and Shramdaan gallery"
                className="w-full h-full min-h-[300px] object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"
              />
              <div
                className="absolute inset-0 p-5 flex flex-col justify-end"
                style={{ background: 'linear-gradient(to top, rgba(16,16,16,0.92), transparent)' }}
              >
                <span className="self-start bg-df-sage font-condensed text-[11px] font-bold uppercase px-2 py-0.5 mb-2">
                  Photo Archive
                </span>
                <h3 className="font-condensed text-xl font-bold uppercase">Plantation &amp; Shramdaan</h3>
                <p className="text-xs text-stone-300">Dholadih Jaira &amp; Green Kolhan drives</p>
              </div>
            </a>

            <article className="bg-df-cream p-6 min-h-[300px] flex flex-col justify-between">
              <div>
                <div className="font-condensed text-xs font-bold uppercase tracking-wider text-df-terracotta mb-2">
                  Youth Showcase
                </div>
                <h3 className="font-bold text-lg text-df-ink mb-2">Art, Heritage &amp; Bilingual Posters</h3>
                <p className="text-sm">
                  Campaign graphics in Warang Chiti, Hindi, and English celebrating World Nature Conservation Day and
                  Adivasiyat dialogues.
                </p>
              </div>
              <a
                href={FOUNDATION_INFO.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-bold text-df-forest underline underline-offset-4"
              >
                View Instagram ↗
              </a>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}
