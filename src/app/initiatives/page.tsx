import React from 'react';
import { PageHero } from '@/components/PageHero';
import { FOUNDATION_INFO, NAKTI_BURU_RESOLUTIONS } from '@/data/foundation';

export default function InitiativesPage() {
  return (
    <main>
      <PageHero
        kicker="DUNUB • Shramdaan • State-Level Dialogue"
        title="Campaigns, Assemblies & Resolutions"
        description="Key decisions and community gatherings driving sacred grove protection and indigenous self-governance across Kolhan and beyond."
      />

      <section className="py-14" id="resolutions">
        <div className="editorial-container">
          <h2 className="section-heading mb-3">9 Resolutions from the Half-Yearly DUNUB Assembly</h2>
          <p className="mb-7">
            Passed at <strong>Nakti Dam / Nakti Buru, Chakradharpur</strong> during the{' '}
            <em>&ldquo;DUNUB - देशाउलि की राह पर...&rdquo;</em> gathering with representatives from{' '}
            <strong>{FOUNDATION_INFO.kolhanBlocks.join(', ')}</strong>:
          </p>

          <ol className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {NAKTI_BURU_RESOLUTIONS.map((res, idx) => (
              <li
                key={res.title}
                className="bg-df-cream border-l-4 border-df-forest rounded-r p-5 pl-14 relative"
              >
                <span className="absolute left-4 top-5 font-condensed text-xl font-bold text-df-terracotta">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <strong className="text-df-ink block mb-1">{res.title}</strong>
                <span className="text-sm text-df-body">{res.detail}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <div className="dashed-divider">
        <hr />
      </div>

      <section className="py-14" id="dialogue">
        <div className="editorial-container">
          <h2 className="section-heading text-center mb-8">Recent Community Campaigns</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <article className="bg-white border border-stone-200 border-t-4 border-t-df-sage rounded p-6 flex flex-col justify-between">
              <div>
                <h3 className="font-condensed text-xl font-bold uppercase text-df-ink mb-2.5">
                  Adivasiyat Conservation Dialogue (Ranchi)
                </h3>
                <p className="text-sm mb-4">
                  Co-organized at the Old Vidhan Sabha Auditorium in Ranchi under the banner{' '}
                  <em>&ldquo;हमारी संस्कृति - हमारी पहचान - हमारी भविष्य&rdquo;</em>, bringing together Adivasi and
                  Jharkhandi organizations to deliberate on cultural preservation, land rights, and ecological
                  stewardship.
                </p>
              </div>
              <a
                href={FOUNDATION_INFO.adivasiyatFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-bold text-df-forest underline underline-offset-4 hover:text-df-crimson"
              >
                Dialogue Registration Form ↗
              </a>
            </article>

            <article className="bg-white border border-stone-200 border-t-4 border-t-df-sage rounded p-6 flex flex-col justify-between">
              <div>
                <h3 className="font-condensed text-xl font-bold uppercase text-df-ink mb-2.5">
                  Dholadih Deshauli-Jaira Shramdaan
                </h3>
                <p className="text-sm mb-4">
                  Villagers in Dholadih came together in collective voluntary labor (<em>Shramdaan</em>) to clear
                  undergrowth, beautify the sacred <em>Dholadih Jaira</em> grounds, and demarcate the sanctuary using
                  traditional whitewashed boundary stones.
                </p>
              </div>
              <a
                href={FOUNDATION_INFO.dunubFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-bold text-df-forest underline underline-offset-4 hover:text-df-crimson"
              >
                DUNUB Reunion Form ↗
              </a>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}
