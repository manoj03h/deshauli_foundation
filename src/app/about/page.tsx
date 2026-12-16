import React from 'react';
import { PageHero } from '@/components/PageHero';
import { FOUNDATION_INFO } from '@/data/foundation';

export default function AboutPage() {
  return (
    <main>
      <PageHero
        kicker="Non-Profit & Environmental Conservation Organisation"
        title="About Deshauli Foundation"
        description="Established in 2018 in Jamshedpur, Jharkhand — following the path of transformation in harmony with the laws of nature."
      />

      <section className="py-14">
        <div className="editorial-container">
          <div className="grid grid-cols-1 lg:grid-cols-[360px_1fr] gap-10 items-start">
            <div className="bg-df-cream border border-stone-200 border-t-4 border-t-df-sage rounded p-6 text-center">
              <img
                src="/images/logo.svg"
                alt="Deshauli Foundation 2018 Official Seal"
                className="w-44 h-44 mx-auto mb-4"
              />
              <h2 className="font-condensed text-xl font-bold uppercase text-df-ink mb-2">
                Our Official Seal (Est. 2018)
              </h2>
              <p className="text-sm text-df-body">
                Three leafy sacred trees atop a living green hill with two flying birds symbolize the harmony between
                sacred groves (<em>Deshauli</em>), biodiversity, and ancestral community stewardship.
              </p>
            </div>

            <div>
              <h2 className="section-heading mb-4">Mission &amp; Philosophy</h2>
              <p className="text-lg font-medium text-df-ink mb-4">
                Deshauli Foundation (DF) is a voluntary social organization dedicated to following the path of
                transformation in harmony with the laws of nature.
              </p>
              <p className="mb-4">
                Its primary objective is to inspire individuals and society as a whole through moral values and
                spiritual principles. Founded by tribal rights activist and environmentalist{' '}
                <strong>{FOUNDATION_INFO.founder}</strong> around 2018, the foundation unites youth, elders,{' '}
                <em>Diyuris</em> (traditional priests), artists, and village committees across Jharkhand and neighboring
                states.
              </p>
              <p>
                Operating from <strong>{FOUNDATION_INFO.address}</strong>, Deshauli Foundation bridges ecological
                conservation with cultural dignity—protecting sacred tribal groves (<em>Deshauli</em> / <em>Sarna</em>{' '}
                / <em>Jaira</em>) through afforestation, strengthening traditional self-governance, and empowering
                Adivasi youth.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="dashed-divider">
        <hr />
      </div>

      <section className="py-14">
        <div className="editorial-container">
          <h2 className="section-heading text-center mb-8">Reach, Languages &amp; Regional Presence</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <article className="bg-white border border-stone-200 border-t-4 border-t-df-sage rounded p-6">
              <h3 className="font-condensed text-xl font-bold uppercase text-df-ink mb-2.5">Five-State Footprint</h3>
              <p className="text-sm">
                Active across <strong>{FOUNDATION_INFO.serviceStates.join(', ')}</strong>.
              </p>
            </article>
            <article className="bg-white border border-stone-200 border-t-4 border-t-df-sage rounded p-6">
              <h3 className="font-condensed text-xl font-bold uppercase text-df-ink mb-2.5">Multilingual Outreach</h3>
              <p className="text-sm">
                Community dialogues and bilingual materials shared in{' '}
                <strong>Ho (including Warang Chiti script), Santali, Hindi, English, Odia, and Bengali</strong>.
              </p>
            </article>
            <article className="bg-white border border-stone-200 border-t-4 border-t-df-sage rounded p-6">
              <h3 className="font-condensed text-xl font-bold uppercase text-df-ink mb-2.5">Grassroots Governance</h3>
              <p className="text-sm">
                Collaborating closely with <strong>Gram Sabhas</strong>, <strong>Munda-Manki</strong> institutions,{' '}
                <strong>Diyuris</strong>, <strong>Deyonwa</strong>, women&apos;s committees, and block coordinators.
              </p>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}
