import React from 'react';
import { PageHero } from '@/components/PageHero';

const PILLARS = [
  {
    title: '1. Traditional Institutions & Diyuri Welfare',
    copy: "Standing with traditional Ho priests (Diyuris) by supporting their social and family welfare, while strengthening customary Gram Sabha, Munda-Manki, Deyonwa, women's committees, and village-level decision-making.",
  },
  {
    title: '2. Environmental & Cleanliness Drives',
    copy: 'Coordinating regular native tree plantation drives, Rally For Jungle awareness campaigns, and community cleanliness initiatives at sacred groves and regional ecological & tourist sites.',
  },
  {
    title: '3. Tribal Art, Language & Youth Skills',
    copy: 'Preserving Ho language, Warang Chiti script, and Adivasi folklore while organizing nature-based painting, traditional craft, and digital design workshops for youth self-employment.',
  },
  {
    title: '4. Child Protection & Civic Awareness',
    copy: 'Collaborating with specialists and public broadcasters such as All India Radio (Akashvani) to advance community awareness on child rights and safety, including POCSO legal literacy.',
  },
];

export default function ProgramsPage() {
  return (
    <main>
      <PageHero
        kicker="#MissionDeshauli • #RallyForJungle • #GreenKolhan"
        title="Core Programs & Field Action"
        description="Blending ecological restoration, sacred grove protection, traditional village governance, and youth self-employment across Jharkhand and Eastern India."
      />

      <section className="py-14" id="sacred-groves">
        <div className="editorial-container">
          <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-10 items-start">
            <div className="border border-stone-200 rounded overflow-hidden shadow-editorial">
              <img
                src="/images/mission-deshauli.jpg"
                alt="Community afforestation around a sacred Deshauli grove"
                className="w-full aspect-[3/4] object-cover"
              />
            </div>
            <div>
              <h2 className="section-heading mb-4">Sacred Grove (Deshauli / Sarna / Jaira) Conservation</h2>
              <p className="mb-4">
                Across East and West Singhbhum, sacred groves known locally as <em>Deshauli</em>, <em>Sarna</em>, or{' '}
                <em>Jaira</em> hold deep ecological and spiritual significance. Rather than enclosing them solely in
                concrete boundary walls (<em>gherabandi</em>), Deshauli Foundation pioneers{' '}
                <strong>living green borders</strong>—planting native tree species around groves to deter encroachment
                while recharging local groundwater.
              </p>
              <p>
                Our field teams conduct village-by-village surveys, document sacred boundaries using whitewashed stones
                through collective <em>Shramdaan</em> (as demonstrated at Dholadih Jaira), establish{' '}
                <strong>Deshauli Site Management Committees</strong>, and pursue legal recognition of these sites as
                protected community land.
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
          <h2 className="section-heading text-center mb-8">Four Pillars of Transformation</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PILLARS.map((pillar) => (
              <article
                key={pillar.title}
                className="bg-white border border-stone-200 border-t-4 border-t-df-sage rounded p-6"
              >
                <h3 className="font-condensed text-xl font-bold uppercase text-df-ink mb-2.5">{pillar.title}</h3>
                <p className="text-sm leading-relaxed">{pillar.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
