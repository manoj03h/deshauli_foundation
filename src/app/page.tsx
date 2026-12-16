'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Play, ArrowUpRight } from 'lucide-react';
import { FOUNDATION_INFO, HIGHLIGHTS, MEDIA_COVERAGE } from '@/data/foundation';
import { useLanguage } from '@/context/LanguageContext';
import { FieldCarousel } from '@/components/FieldCarousel';
import { ImpactSlider } from '@/components/ImpactSlider';
import { VoicesSlider } from '@/components/VoicesSlider';
import { StoryModal } from '@/components/StoryModal';

export default function HomePage() {
  const { t } = useLanguage();
  const [storyOpen, setStoryOpen] = useState(false);

  return (
    <>
      <main>
        {/* ================================================================
            1. HERO BANNER (Full-width ecological illustration + Play Trigger)
            ================================================================ */}
        <section className="relative bg-df-hero overflow-hidden" aria-label="Deshauli Foundation Hero">
          <div className="relative w-full h-[460px] md:h-[520px] flex items-center justify-center">
            <img
              src="/images/hero-sacred-grove.jpg"
              alt="Illustrated sacred Sal and Mahua forest grove with hornbill, spotted deer, and whitewashed Deshauli stones"
              className="w-full h-full object-cover opacity-90"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at center, rgba(20,20,20,0.28) 0%, rgba(20,20,20,0.68) 100%), linear-gradient(to top, rgba(20,20,20,0.88) 0%, rgba(20,20,20,0.12) 45%, rgba(20,20,20,0.34) 100%)',
              }}
            />

            <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
              <p className="font-condensed uppercase tracking-[0.18em] text-sm text-[#DBE6D1] mb-2.5">
                {t.hero.eyebrow}
              </p>
              <h1 className="font-serif text-white text-3xl sm:text-4xl md:text-[3rem] font-bold leading-tight mb-3 drop-shadow-md">
                {t.hero.title}
              </h1>
              <p className="text-white/90 text-sm sm:text-base md:text-[1.06rem] leading-relaxed mb-7 max-w-2xl mx-auto">
                {t.hero.subtitle}
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3.5">
                <button
                  type="button"
                  onClick={() => setStoryOpen(true)}
                  className="inline-flex items-center gap-3 px-6 py-3 rounded-[10px] border border-white/85 bg-black/35 hover:bg-df-sage/85 text-white font-condensed text-base font-bold uppercase tracking-wider backdrop-blur-sm transition-all hover:scale-[1.03]"
                >
                  <span className="w-7 h-7 rounded-md border border-white/80 inline-flex items-center justify-center">
                    <Play className="w-3.5 h-3.5 fill-white ml-0.5" />
                  </span>
                  {t.hero.cta}
                </button>

                <a
                  href={FOUNDATION_INFO.registrationFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-6 py-3 rounded-full bg-df-forest hover:bg-df-deep text-white text-sm font-bold transition-colors"
                >
                  {t.hero.secondaryCta}
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </section>

        <div className="dashed-divider mt-7">
          <hr />
        </div>

        {/* ================================================================
            2. MISSION DESHAULI & ABOUT (2-Column Split Section)
            ================================================================ */}
        <section className="py-14">
          <div className="editorial-container">
            <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-11 items-start">
              {/* Left Column: Mission Poster Card */}
              <article className="bg-white border border-stone-200 rounded overflow-hidden shadow-editorial">
                <div className="relative overflow-hidden">
                  <img
                    src="/images/mission-deshauli.jpg"
                    alt="Tribal youth and elders planting native Sal saplings around a demarcated Deshauli sacred grove"
                    className="w-full aspect-[3/4] object-cover"
                  />
                  <span className="absolute top-3.5 left-3.5 bg-df-hero/90 text-white px-3 py-1.5 font-condensed text-xs font-bold uppercase tracking-wider border-l-[3px] border-df-crimson">
                    #MissionDeshauli • Est. 2018
                  </span>
                </div>
                <div className="p-4 sm:p-5">
                  <h2 className="font-condensed text-xl font-bold uppercase text-df-ink mb-1.5">
                    Join Mission Deshauli &amp; Volunteer Network
                  </h2>
                  <p className="text-sm text-df-muted mb-3.5">
                    Active across Kolhan (East &amp; West Singhbhum, Seraikela-Kharsawan) and 5 states in India.
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <a
                      href={FOUNDATION_INFO.registrationFormUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-[#1A4BB8] underline underline-offset-4 hover:text-df-crimson text-sm"
                    >
                      Register / Apply Here
                    </a>
                    <Link
                      href="/contact"
                      className="rounded-full border border-df-forest text-df-forest hover:bg-df-forest hover:text-white text-xs font-bold px-4 py-2 transition-colors"
                    >
                      WhatsApp Team
                    </Link>
                  </div>
                </div>
              </article>

              {/* Right Column: About Narrative */}
              <div>
                <h2 className="text-2xl font-bold text-df-ink mb-3.5">{t.sections.aboutHeading}</h2>
                <p className="text-[1.06rem] font-medium text-df-ink leading-relaxed mb-4">
                  {t.sections.aboutLead}
                </p>
                <p className="mb-4">
                  Established in 2018 in Jamshedpur, Jharkhand, its primary objective is to inspire individuals and
                  society as a whole through moral values and spiritual principles—bridging grassroots ecological
                  conservation with the living cultural heritage of indigenous communities.
                </p>
                <p className="mb-4">
                  Through <strong>#MissionDeshauli</strong>, <strong>#RallyForJungle</strong>, and{' '}
                  <strong>#GreenKolhan</strong>, our volunteers, <em>Diyuris</em> (traditional Ho priests), village
                  committees, and youth coordinators work together to survey, document, afforest, and pursue
                  community-land recognition for sacred <em>Deshauli</em> and <em>Jaira</em> groves instead of
                  ecologically isolating concrete walls.
                </p>
                <p className="mb-5">
                  Reach us via WhatsApp at <strong>{FOUNDATION_INFO.mobile}</strong> or write to{' '}
                  <a
                    href={`mailto:${FOUNDATION_INFO.email}`}
                    className="font-bold text-df-forest underline underline-offset-4 hover:text-df-crimson"
                  >
                    {FOUNDATION_INFO.email}
                  </a>{' '}
                  to collaborate in your district or block.
                </p>

                <div className="flex flex-wrap gap-2" aria-label="Supported Languages">
                  {FOUNDATION_INFO.languages.map((language) => (
                    <span
                      key={language}
                      className="bg-df-cream text-df-ink text-xs font-semibold px-3 py-1 rounded-full border border-stone-200"
                    >
                      {language}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="dashed-divider">
          <hr />
        </div>

        {/* ================================================================
            3. SACRED GROVES & TRADITIONAL GOVERNANCE (2-Col Split + Carousel)
            ================================================================ */}
        <section className="py-14">
          <div className="editorial-container">
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_440px] gap-11 items-center">
              <div>
                <h2 className="font-condensed text-3xl font-bold text-df-sage leading-tight mb-4">
                  {t.sections.grovesHeading}
                </h2>
                <p className="mb-3.5">
                  Across the Kolhan division—spanning{' '}
                  <strong>{FOUNDATION_INFO.kolhanBlocks.join(', ')}</strong>—Deshauli Foundation partners with village
                  elders and youth to protect sacred groves (<em>Deshauli</em> / <em>Sarna</em> / <em>Jaira</em>) as
                  living ecological sanctuaries.
                </p>
                <p className="mb-3.5">
                  Rather than relying solely on concrete boundary walls, our community drives champion{' '}
                  <strong>living green fences through native tree plantation</strong>, demarcated whitewashed stones
                  via collective <em>Shramdaan</em>, and village-level <strong>Deshauli Site Management Committees</strong>.
                </p>
                <p className="mb-6">
                  Equally central is strengthening traditional self-governance—standing alongside{' '}
                  <strong>Diyuris</strong>, <strong>Munda-Manki</strong> institutions, <strong>Gram Sabhas</strong>,{' '}
                  <strong>Deyonwa</strong>, and women&apos;s committees—while promoting Ho language, Warang Chiti
                  script, and sustainable local livelihoods.
                </p>
                <Link
                  href="/programs"
                  className="inline-flex items-center rounded-full bg-df-forest hover:bg-df-deep text-white text-sm font-bold px-6 py-2.5 transition-colors"
                >
                  Explore Core Programs
                </Link>
              </div>

              <FieldCarousel />
            </div>
          </div>
        </section>

        {/* ================================================================
            4. FULL-BLEED OLIVE BAND: REGIONAL EXPANSION & DIALOGUES
            (Mirrors Green Hub India's Conservation Grants Band)
            ================================================================ */}
        <section className="bg-df-sage py-14 text-white" aria-label="Regional Initiatives">
          <div className="editorial-container">
            <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] items-center">
              {/* Left Collage */}
              <div className="relative py-3">
                <img
                  src="/images/gram-sabha-dialogue.jpg"
                  alt="Indigenous community dialogue under ancient Sal canopy"
                  className="w-full lg:w-[88%] rounded shadow-panel border-4 border-white/90 contrast-105"
                />
                <div className="mt-4 lg:mt-0 lg:absolute lg:right-4 lg:-bottom-3 lg:w-56 bg-white text-df-ink p-4 rounded shadow-xl border-t-4 border-df-crimson">
                  <div className="font-condensed text-[11px] font-bold uppercase tracking-wider text-df-crimson mb-1">
                    State &amp; Kolhan Gatherings
                  </div>
                  <p className="font-bold text-sm leading-snug mb-1">
                    DUNUB &amp; Adivasiyat Conservation Dialogue
                  </p>
                  <p className="text-xs text-df-muted">
                    &ldquo;हमारी संस्कृति - हमारी पहचान - हमारी भविष्य&rdquo;
                    <br />
                    Nakti Buru &amp; Old Vidhan Sabha, Ranchi
                  </p>
                </div>
              </div>

              {/* Right Overlapping Forest Panel */}
              <div className="bg-df-forest p-8 sm:p-9 mt-6 lg:mt-0 lg:-ml-8 relative z-10 shadow-panel">
                <h2 className="font-condensed text-3xl font-bold uppercase tracking-wide text-white leading-tight mb-3.5">
                  {t.sections.regionalHeading}
                </h2>
                <p className="text-white/95 mb-3.5">
                  Rooted in <strong>Jamshedpur &amp; the Kolhan region of Jharkhand</strong>, Deshauli Foundation has
                  expanded its grassroots coordination across <strong>Odisha</strong>,{' '}
                  <strong>West Bengal (Medinipur)</strong>, <strong>Chhattisgarh (Raipur)</strong>, and{' '}
                  <strong>Assam</strong>.
                </p>
                <p className="text-white/95 mb-4">
                  Through half-yearly <strong>DUNUB (&ldquo;देशाउलि की राह पर...&rdquo;)</strong> assemblies and
                  state-level <strong>Adivasiyat Conservation Dialogues</strong>, coordinators unite across social
                  organizations to protect sacred groves and create local livelihood pathways.
                </p>
                <div className="bg-black/20 border-l-[3px] border-[#D9E8CB] px-3.5 py-2.5 text-sm mb-6">
                  <strong>9-Point Kolhan Resolution Passed:</strong> Nakti Dam / Nakti Buru, Chakradharpur • District &amp;
                  Block Coordinators Active
                </div>
                <Link
                  href="/initiatives"
                  className="inline-flex items-center rounded-full bg-df-hero hover:bg-white/20 border border-df-hero hover:border-white text-white text-sm font-bold px-6 py-2.5 transition-colors"
                >
                  Read Resolutions &amp; Events
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            5. FEATURED STORY / FIELD SHOWCASE
            ================================================================ */}
        <section className="py-14">
          <div className="editorial-container">
            <h2 className="section-heading text-center mb-7">{t.sections.featuredHeading}</h2>

            <div className="bg-df-hero rounded overflow-hidden grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] shadow-editorial">
              <div className="relative min-h-[320px]">
                <img
                  src="/images/hero-sacred-grove.jpg"
                  alt="Sacred Sal grove ecosystem of Kolhan, Jharkhand"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/35 flex items-center justify-center p-4">
                  <button
                    type="button"
                    onClick={() => setStoryOpen(true)}
                    className="inline-flex items-center gap-3 px-5 py-3 rounded-[10px] border border-white/85 bg-black/40 hover:bg-df-sage/85 text-white font-condensed text-base font-bold uppercase tracking-wider backdrop-blur-sm transition-all"
                  >
                    <span className="w-7 h-7 rounded-md border border-white/80 inline-flex items-center justify-center">
                      <Play className="w-3.5 h-3.5 fill-white ml-0.5" />
                    </span>
                    Read Field Dispatches &amp; Reels
                  </button>
                </div>
              </div>

              <div className="p-8 text-white flex flex-col justify-center">
                <span className="font-condensed uppercase tracking-widest text-xs text-[#B7D69B] mb-2">
                  Kolhan Documentary Archive • #GreenKolhan
                </span>
                <h3 className="font-serif text-2xl leading-snug mb-3">
                  Greening Sacred Deshauli Groves Instead of Concrete Walls
                </h3>
                <p className="text-sm text-[#D6D4D0] leading-relaxed mb-5">
                  Across East and West Singhbhum, Deshauli Foundation&apos;s community-led afforestation model protects
                  ancestral <em>Sarna</em> and <em>Deshauli</em> groves with living tree corridors—recharging groundwater
                  and preserving biodiversity without concrete barriers.
                </p>
                <div>
                  <a
                    href={FOUNDATION_INFO.social.facebookReels}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-df-forest hover:bg-df-sage text-white text-sm font-bold px-5 py-2.5 transition-colors"
                  >
                    Watch Reels on Facebook
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="dashed-divider">
          <hr />
        </div>

        {/* ================================================================
            6. COMMUNITY IMPACT (Interactive 2-Column Slideshow)
            ================================================================ */}
        <section className="py-14">
          <div className="editorial-container">
            <h2 className="section-heading text-center mb-8">{t.sections.impactHeading}</h2>
            <ImpactSlider />
          </div>
        </section>

        <div className="dashed-divider">
          <hr />
        </div>

        {/* ================================================================
            7. HIGHLIGHTS (4-Column Alternating Editorial & Poster Strip)
            ================================================================ */}
        <section className="py-14">
          <div className="editorial-container">
            <h2 className="section-heading text-center mb-8">{t.sections.highlightsHeading}</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-stone-200">
              {HIGHLIGHTS.map((item) =>
                item.type === 'text' ? (
                  <article
                    key={item.id}
                    className="bg-df-cream p-6 min-h-[310px] flex flex-col justify-between"
                  >
                    <div>
                      <div className="font-condensed text-xs font-bold uppercase tracking-wider text-df-terracotta mb-2">
                        {item.tag}
                      </div>
                      <h3 className="font-bold text-lg text-df-ink leading-snug mb-2.5">{item.title}</h3>
                      <p className="text-sm text-df-body">{item.description}</p>
                    </div>
                    <Link
                      href={item.href}
                      className="font-bold text-sm text-df-forest underline underline-offset-4 hover:text-df-crimson mt-4 inline-block"
                    >
                      {item.ctaLabel}
                    </Link>
                  </article>
                ) : (
                  <Link
                    key={item.id}
                    href={item.href}
                    className="relative min-h-[310px] bg-df-hero text-white overflow-hidden group block"
                  >
                    {item.image && (
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full min-h-[310px] object-cover opacity-80 group-hover:scale-105 group-hover:opacity-95 transition-all duration-500"
                      />
                    )}
                    <div
                      className="absolute inset-0 p-5 flex flex-col justify-end"
                      style={{
                        background:
                          'linear-gradient(to top, rgba(16,16,16,0.92) 0%, rgba(16,16,16,0.25) 60%, transparent 100%)',
                      }}
                    >
                      <span className="inline-block self-start bg-df-sage text-white font-condensed text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 mb-2">
                        {item.tag}
                      </span>
                      <h3 className="font-condensed text-xl font-bold uppercase leading-tight">{item.title}</h3>
                      {item.subtitle && <p className="text-xs text-stone-300 mt-0.5">{item.subtitle}</p>}
                    </div>
                  </Link>
                )
              )}
            </div>
          </div>
        </section>

        {/* ================================================================
            8. IN THE MEDIA & ACTIVITY UPDATE
            ================================================================ */}
        <section className="py-10">
          <div className="editorial-container max-w-3xl text-center">
            <h2 className="section-heading text-center mb-6">{t.sections.mediaHeading}</h2>
            <ul className="space-y-3">
              {MEDIA_COVERAGE.map((m) => (
                <li key={m.outlet}>
                  <Link
                    href="/media#press"
                    className="text-base font-semibold text-df-ink underline underline-offset-4 hover:text-df-forest transition-colors"
                  >
                    {m.outlet} — {m.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="py-10">
          <div className="editorial-container max-w-3xl">
            <h2 className="section-heading text-center mb-6">{t.sections.activityHeading}</h2>
            <div className="bg-df-cream border-l-4 border-df-sage px-6 py-5 rounded-r font-semibold text-df-ink leading-relaxed">
              Kolhan-wide volunteers and district coordinators convened at Nakti Buru (Chakradharpur) for the
              half-yearly <em>DUNUB</em> assembly, adopting 9 resolutions covering sacred site surveys,{' '}
              <em>Diyuri</em> welfare, <em>Gram Sabha</em> strengthening, and multi-state expansion into Odisha, West
              Bengal, Chhattisgarh, and Assam.
            </div>
          </div>
        </section>

        <div className="dashed-divider mt-4">
          <hr />
        </div>

        {/* ================================================================
            9. VOICES & GUIDING PRINCIPLES
            ================================================================ */}
        <section className="py-14">
          <div className="editorial-container">
            <h2 className="section-heading text-center mb-8">{t.sections.voicesHeading}</h2>
            <VoicesSlider />
          </div>
        </section>
      </main>

      <StoryModal isOpen={storyOpen} onClose={() => setStoryOpen(false)} />
    </>
  );
}
