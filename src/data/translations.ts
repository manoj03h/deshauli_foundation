export type LanguageCode = 'en' | 'hi' | 'ho';

export interface TranslationBundle {
  languageLabel: string;
  tagline: string;
  nav: {
    about: string;
    programs: string;
    sacredGroves: string;
    initiatives: string;
    media: string;
    contact: string;
    more: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cta: string;
    secondaryCta: string;
  };
  sections: {
    aboutHeading: string;
    aboutLead: string;
    grovesHeading: string;
    regionalHeading: string;
    featuredHeading: string;
    impactHeading: string;
    highlightsHeading: string;
    mediaHeading: string;
    activityHeading: string;
    voicesHeading: string;
  };
}

export const TRANSLATIONS: Record<LanguageCode, TranslationBundle> = {
  en: {
    languageLabel: 'EN',
    tagline: 'Harmony With Nature • Est. 2018',
    nav: {
      about: 'About Us',
      programs: 'Programs',
      sacredGroves: 'Sacred Groves',
      initiatives: 'Initiatives',
      media: 'Media & Stories',
      contact: 'Contact',
      more: 'More',
    },
    hero: {
      eyebrow: 'Jamshedpur • Kolhan • Eastern & Central India',
      title: 'Transformation in Harmony With the Laws of Nature',
      subtitle:
        'Safeguarding sacred Deshauli & Sarna groves, strengthening traditional Gram Sabha governance, and uplifting indigenous youth through moral values and ecological action.',
      cta: 'Explore #MissionDeshauli',
      secondaryCta: 'Join Movement',
    },
    sections: {
      aboutHeading: 'About Deshauli Foundation',
      aboutLead:
        'Deshauli Foundation (DF) is a voluntary social and environmental conservation organization dedicated to following the path of transformation in harmony with the laws of nature.',
      grovesHeading: 'Deshauli Sacred Groves & Traditional Governance',
      regionalHeading: 'Deshauli Foundation — Five-State Outreach & Dialogues',
      featuredHeading: 'Featured Story',
      impactHeading: 'Community Impact',
      highlightsHeading: 'Highlights',
      mediaHeading: 'In The Media',
      activityHeading: 'Activity Update',
      voicesHeading: 'Voices & Guiding Principles',
    },
  },
  hi: {
    languageLabel: 'हिन्दी',
    tagline: 'प्रकृति के साथ सामंजस्य • स्था. 2018',
    nav: {
      about: 'हमारे बारे में',
      programs: 'कार्यक्रम',
      sacredGroves: 'देशाउलि संरक्षण',
      initiatives: 'पहल व संकल्प',
      media: 'मीडिया',
      contact: 'संपर्क',
      more: 'अधिक',
    },
    hero: {
      eyebrow: 'जमशेदपुर • कोल्हान • पूर्वी एवं मध्य भारत',
      title: 'प्रकृति के नियमों के साथ सामंजस्य में परिवर्तन की राह',
      subtitle:
        'पवित्र देशाउलि व सरना स्थलों का संरक्षण, पारंपरिक ग्राम सभा व दिउरी व्यवस्था का सशक्तिकरण, और नैतिक मूल्यों से आदिवासी युवाओं का उत्थान।',
      cta: '#MissionDeshauli देखें',
      secondaryCta: 'सदस्य बनें',
    },
    sections: {
      aboutHeading: 'देशाउलि फाउंडेशन का परिचय',
      aboutLead:
        'देशाउलि फाउंडेशन (DF) प्रकृति के नियमों के अनुरूप सामाजिक व पर्यावरणीय परिवर्तन के पथ पर समर्पित एक स्वैच्छिक सामाजिक संगठन है।',
      grovesHeading: 'देशाउलि स्थल संरक्षण एवं पारंपरिक स्वशासन',
      regionalHeading: 'देशाउलि फाउंडेशन — पांच राज्यों में विस्तार व संवाद',
      featuredHeading: 'प्रमुख गाथा',
      impactHeading: 'सामुदायिक प्रभाव',
      highlightsHeading: 'प्रमुख झलकियाँ',
      mediaHeading: 'मीडिया में',
      activityHeading: 'ताज़ा गतिविधि',
      voicesHeading: 'विचार एवं मार्गदर्शक सिद्धांत',
    },
  },
  ho: {
    languageLabel: 'Ho',
    tagline: 'Ote-Disum Sanga • Est. 2018',
    nav: {
      about: 'Aleya Kaji',
      programs: 'Kami Horo',
      sacredGroves: 'Deshauli Jaira',
      initiatives: 'Dunub & Sankalp',
      media: 'Media',
      contact: 'Jopoa',
      more: 'Ar-o',
    },
    hero: {
      eyebrow: 'Jamshedpur • Kolhan • Jharkhand & 5 States',
      title: 'Ote-Disum Sanga Te Bugi Horo (Harmony With Nature)',
      subtitle:
        'Deshauli-Jaira bonga than banchaw, Diyuri-Munda-Manki-Gram Sabha joraw, ar Adivasi honko-a kala, bhasha ar kami-hoyo lagid jomti.',
      cta: '#MissionDeshauli Nel',
      secondaryCta: 'Jomti Me',
    },
    sections: {
      aboutHeading: 'Deshauli Foundation (DF)',
      aboutLead:
        'Deshauli Foundation (DF) do Jamshedpur, Jharkhand re 2018 re biridakan ote-disum banchaw ar samaj sewa sangathan tana.',
      grovesHeading: 'Deshauli Jaira Banchaw & Gram Sabha',
      regionalHeading: 'Deshauli Foundation — 5 Rajya Re Kami Horo',
      featuredHeading: 'Marang Kaji',
      impactHeading: 'Samaj Re Bugi Kami',
      highlightsHeading: 'Jhalak Ko',
      mediaHeading: 'Khabar Ar Radio Re',
      activityHeading: 'Nawa Khabar',
      voicesHeading: 'Sanga Ar Kaji Ko',
    },
  },
};
