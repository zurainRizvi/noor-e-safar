import { media } from '@/config/media';

export type EventId = 'mehndi' | 'baraat' | 'waleema';
export type WeddingEvent = {
  id: EventId;
  name: string;
  subtitle: string;
  date: string;
  day: string;
  time: string;
  venue: string;
  address: string;
  dressCode: string;
  message: string;
  mapUrl: string;
  calendarDescription: string;
};
export const wedding = {
  couple: { groom: 'Rayan', bride: 'Mahnoor', initials: 'MR' },
  families: ["The Siddiqui Family", "The Qureshi Family"],
  monthYear: 'February 2027',
  countdownTarget: '2027-02-18T18:00:00+05:00',
  invitation: {
    arabic: 'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيم',
    translation: 'In the name of Allah, the Most Gracious, the Most Merciful',
    greeting: 'Assalam-o-Alaikum',
    wording: 'Request the pleasure of your company at their wedding celebrations.',
    dua: 'May Allah bless this union with tranquillity, affection, mercy and a lifetime of companionship.',
    verseArabic: 'رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا',
    verseMeaningEn:
      'Our Lord, grant us from among our spouses and offspring comfort to our eyes, and make us an example for the righteous.',
    verseMeaningUr:
      'اے ہمارے رب! ہمیں ہماری بیویوں اور اولاد کی طرف سے آنکھوں کی ٹھنڈک عطا فرما، اور ہمیں پرہیزگاروں کا امام بنا دے۔',
    verseReferenceEn: 'Surah Al-Furqan · 25:74',
    verseReferenceUr: 'سورۃ الفرقان · ۲۵:۷۴',
  },
  events: [
    {
      id: 'mehndi',
      name: 'Mehndi',
      subtitle: 'The Garden of Colour',
      date: '2027-02-18',
      day: 'Thursday',
      time: '6:00 – 10:00 PM',
      venue: 'The Rose Pavilion',
      address: '',
      dressCode: 'Traditional & Colourful',
      message: 'An evening of colour, music, laughter and joyful beginnings.',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=The+Rose+Pavilion',
      calendarDescription: 'Mahnoor and Rayan — Mehndi celebration',
    },
    {
      id: 'baraat',
      name: 'Baraat',
      subtitle: 'The Royal Passage',
      date: '2027-02-19',
      day: 'Friday',
      time: '7:00 – 10:00 PM',
      venue: 'Grand Crescent Banquet',
      address: 'Hall A',
      dressCode: 'Formal & Traditional',
      message: 'A regal celebration of family, tradition and a new beginning.',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Grand+Crescent+Banquet',
      calendarDescription: 'Mahnoor and Rayan — Baraat celebration · Hall A',
    },
    {
      id: 'waleema',
      name: 'Waleema',
      subtitle: 'The Moonlit Celebration',
      date: '2027-02-20',
      day: 'Saturday',
      time: '7:00 – 10:00 PM',
      venue: 'Moonlight Courtyard',
      address: 'Hall B',
      dressCode: 'Elegant & Modest',
      message: 'A graceful evening beneath the moon, shared with those we cherish.',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Moonlight+Courtyard',
      calendarDescription: 'Mahnoor and Rayan — Waleema celebration · Hall B',
    },
  ] satisfies WeddingEvent[],
  story: [],
  gallery: [],
  whatsapp: {
    contactNumber: '',
    shareMessage: "You are warmly invited to Mahnoor and Rayan's wedding celebrations in February 2027.",
  },
  rsvp: {
    deadline: '2027-02-05',
    /** Used by the RSVP corner admin panel (override with NEXT_PUBLIC_ADMIN_PASSWORD). */
    adminPassword: '',
  },
  musicPath: media.music,
  social: {
    title: 'Noor-e-Safar — Mahnoor & Rayan',
    description: 'A journey illuminated by light. February 2027.',
    image: '/social-preview.svg',
    themeColor: '#F7F1E8',
  },
  sections: { story: false, gallery: false, rsvp: true },
} as const;
