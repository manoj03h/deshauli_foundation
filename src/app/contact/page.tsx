'use client';

import React, { useState } from 'react';
import { PageHero } from '@/components/PageHero';
import { FOUNDATION_INFO } from '@/data/foundation';

export default function ContactPage() {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [interest, setInterest] = useState('Sacred Grove Conservation (#MissionDeshauli)');
  const [message, setMessage] = useState('');
  const [submittedName, setSubmittedName] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmittedName(fullName.trim() || 'Friend');
    setFullName('');
    setPhone('');
    setLocation('');
    setMessage('');
  }

  return (
    <main>
      <PageHero
        kicker="Jamshedpur • Kolhan • Five-State Network"
        title="Connect & Join Mission Deshauli"
        description="Partner with us to protect sacred groves, organize local plantation drives, or volunteer as a block or district coordinator."
      />

      <section className="py-14">
        <div className="editorial-container">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.15fr] gap-10 items-start">
            <div className="space-y-5">
              <h2 className="section-heading">Direct Contact Details</h2>

              <div className="bg-df-cream border border-stone-200 border-t-4 border-t-df-sage rounded p-6">
                <h3 className="font-condensed text-xl font-bold uppercase text-df-ink mb-2">Headquarters Address</h3>
                <p className="text-sm">
                  <strong>Deshauli Foundation</strong>
                  <br />
                  Bagunhatu, A/Block, Road No. 2,
                  <br />
                  Jamshedpur, Jharkhand — 831017, India
                </p>
              </div>

              <div className="bg-white border border-stone-200 border-t-4 border-t-df-sage rounded p-6 space-y-4">
                <h3 className="font-condensed text-xl font-bold uppercase text-df-ink">
                  Phone, WhatsApp &amp; Email
                </h3>
                <p className="text-sm leading-relaxed">
                  <strong>WhatsApp / Mobile:</strong>{' '}
                  <a href="tel:+917366068344" className="font-bold text-df-forest underline">
                    {FOUNDATION_INFO.mobile}
                  </a>{' '}
                  ({FOUNDATION_INFO.mobileDisplay})
                  <br />
                  <strong>Additional Numbers:</strong> {FOUNDATION_INFO.altPhones.join(', ')}
                  <br />
                  <strong>Email:</strong>{' '}
                  <a href={`mailto:${FOUNDATION_INFO.email}`} className="font-bold text-df-forest underline">
                    {FOUNDATION_INFO.email}
                  </a>
                </p>
                <a
                  href={FOUNDATION_INFO.registrationFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-full bg-df-forest hover:bg-df-deep text-white text-sm font-bold px-5 py-2.5 transition-colors"
                >
                  Open Official Registration Form ↗
                </a>
              </div>
            </div>

            <div className="bg-white border border-stone-200 border-t-4 border-t-df-sage rounded p-6 sm:p-7">
              <h2 className="section-heading mb-5">Volunteer &amp; Collaboration Inquiry</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="fullName" className="block text-sm font-bold text-df-ink mb-1.5">
                    Full Name
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full rounded border border-stone-300 px-3 py-2.5 text-sm text-df-ink focus:border-df-forest focus:outline-none focus:ring-2 focus:ring-df-sage/25"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-bold text-df-ink mb-1.5">
                    Mobile / WhatsApp Number
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full rounded border border-stone-300 px-3 py-2.5 text-sm text-df-ink focus:border-df-forest focus:outline-none focus:ring-2 focus:ring-df-sage/25"
                  />
                </div>

                <div>
                  <label htmlFor="location" className="block text-sm font-bold text-df-ink mb-1.5">
                    District / State
                  </label>
                  <input
                    id="location"
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g., East Singhbhum, Jharkhand"
                    className="w-full rounded border border-stone-300 px-3 py-2.5 text-sm text-df-ink focus:border-df-forest focus:outline-none focus:ring-2 focus:ring-df-sage/25"
                  />
                </div>

                <div>
                  <label htmlFor="interest" className="block text-sm font-bold text-df-ink mb-1.5">
                    Area of Interest
                  </label>
                  <select
                    id="interest"
                    value={interest}
                    onChange={(e) => setInterest(e.target.value)}
                    className="w-full rounded border border-stone-300 px-3 py-2.5 text-sm text-df-ink bg-white focus:border-df-forest focus:outline-none focus:ring-2 focus:ring-df-sage/25"
                  >
                    <option value="Sacred Grove Conservation (#MissionDeshauli)">
                      Sacred Grove Conservation (#MissionDeshauli)
                    </option>
                    <option value="Tree Plantation & Green Kolhan">Tree Plantation &amp; Green Kolhan</option>
                    <option value="District / Block Coordinator">District / Block Coordinator</option>
                    <option value="Tribal Art & Youth Skill Workshops">Tribal Art &amp; Youth Skill Workshops</option>
                    <option value="Media / Research Collaboration">Media / Research Collaboration</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-bold text-df-ink mb-1.5">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us how you would like to collaborate..."
                    className="w-full rounded border border-stone-300 px-3 py-2.5 text-sm text-df-ink focus:border-df-forest focus:outline-none focus:ring-2 focus:ring-df-sage/25"
                  />
                </div>

                <button
                  type="submit"
                  className="rounded-full bg-df-forest hover:bg-df-deep text-white text-sm font-bold px-6 py-2.5 transition-colors"
                >
                  Submit Inquiry
                </button>

                {submittedName && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="rounded bg-[#EEF5E9] border-l-4 border-df-forest p-3.5 text-sm font-semibold text-df-deep"
                  >
                    Thank you, {submittedName}! Your inquiry has been noted. For immediate registration, please also
                    complete our official Google Form or message us on WhatsApp ({FOUNDATION_INFO.mobile}).
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
