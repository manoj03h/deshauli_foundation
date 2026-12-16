import React from 'react';
import { FOUNDATION_INFO } from '@/data/foundation';

export function Footer() {
  return (
    <footer className="bg-df-charcoal text-[#B8B8B6] py-10 text-[0.86rem] leading-relaxed">
      <div className="editorial-container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          <div>
            <h3 className="font-condensed text-white uppercase tracking-wider text-base font-bold mb-2">
              Deshauli Foundation (HQ)
            </h3>
            <p>
              Bagunhatu, A/Block, Road No. 2,
              <br />
              Jamshedpur, Jharkhand — 831017, India
              <br />
              Email:{' '}
              <a
                href={`mailto:${FOUNDATION_INFO.email}`}
                className="text-[#D6E4C9] underline underline-offset-2 hover:text-white"
              >
                {FOUNDATION_INFO.email}
              </a>
            </p>
          </div>

          <div>
            <h3 className="font-condensed text-white uppercase tracking-wider text-base font-bold mb-2">
              Connect &amp; Helpline
            </h3>
            <p>
              Mobile / WhatsApp:{' '}
              <a
                href="tel:+917366068344"
                className="text-[#D6E4C9] underline underline-offset-2 hover:text-white"
              >
                {FOUNDATION_INFO.mobile}
              </a>{' '}
              ({FOUNDATION_INFO.mobileDisplay})
              <br />
              Helpline: {FOUNDATION_INFO.altPhones.join(' / ')}
              <br />
              Registration:{' '}
              <a
                href={FOUNDATION_INFO.registrationFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#D6E4C9] underline underline-offset-2 hover:text-white"
              >
                Official Google Form
              </a>
            </p>
          </div>

          <div>
            <h3 className="font-condensed text-white uppercase tracking-wider text-base font-bold mb-2">
              Service Regions &amp; Social
            </h3>
            <p>
              Jharkhand • Odisha • West Bengal (Medinipur) • Chhattisgarh (Raipur) • Assam
              <br />
              <a
                href={FOUNDATION_INFO.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#D6E4C9] underline underline-offset-2 hover:text-white"
              >
                Facebook
              </a>{' '}
              ·{' '}
              <a
                href={FOUNDATION_INFO.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#D6E4C9] underline underline-offset-2 hover:text-white"
              >
                Instagram
              </a>{' '}
              ·{' '}
              <a
                href={FOUNDATION_INFO.social.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#D6E4C9] underline underline-offset-2 hover:text-white"
              >
                Twitter / X
              </a>
            </p>
          </div>
        </div>

        <div className="mt-7 pt-4 border-t border-white/10 flex flex-wrap justify-between gap-3 text-xs text-[#969694]">
          <span>
            &copy; 2018–2026 Deshauli Foundation. Voluntary Non-Profit &amp; Environmental Conservation Organization.
          </span>
          <span>{FOUNDATION_INFO.followers} Community Followers • Ho, Santali, Hindi, English, Odia &amp; Bengali</span>
        </div>
      </div>
    </footer>
  );
}
