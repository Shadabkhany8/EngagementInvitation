/**
 * ============================================================================
 * ENGAGEMENT INVITATION CONTENT CONFIGURATION
 * ----------------------------------------------------------------------------
 * Edit this single file to customize names, dates, venue details, story
 * milestones, and blessings.
 * ============================================================================
 */

export const INVITATION_CONTENT = {
  bismillah: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
  bismillahTranslation: 'In the name of Allah, the Most Gracious, the Most Merciful',

  couple: {
    bride: 'Mehvish Khan',
    groom: 'Sayyed Fahad Ali',
    monogram: 'M & F',
    subtitle: 'are getting engaged',
    tagline:
      'With the blessings of Allah (SWT) and our beloved families, we invite you to share in the joy of our Sagai & Ring Ceremony.',
    hashtag: '#MehvishAndFahad',
  },

  event: {
    title: 'Engagement & Ring Ceremony',
    shortLabel: 'Sagai • Ring Ceremony',
    dayNumber: '29',
    monthName: 'December',
    year: 2026,
    weekday: 'Tuesday',
    fullDateDisplay: '29th December',
    /**
     * Target date/time for the live countdown & .ics calendar file.
     * Format: YYYY-MM-DDTHH:mm:ss (local time)
     */
    isoStartDateTime: '2026-12-29T19:00:00',
    isoEndDateTime: '2026-12-29T23:00:00',
    timeDisplay: '7 PM Onwards',
    ceremonyNote: 'Ring Exchange at 7:30 PM followed by Dinner',
    calendarDescription:
      'Join us to celebrate the Engagement & Ring Ceremony (Sagai) of Mehvish Khan & Sayyed Fahad Ali at Oasis Green Farms, near Choithram Circle, Indore. #MehvishAndFahad',
  },

  saveTheDate: {
    eyebrow: 'Save The Date',
    heading: 'Join us for our Engagement / Ring Ceremony',
    description:
      'Two hearts, one promise, and a lifetime of prayers ahead. Your presence and duas will make this evening truly unforgettable.',
    buttonLabel: 'Add to Calendar',
  },

  story: {
    eyebrow: 'The Beginning',
    heading: 'Two Families, One Prayer',
    subtitle:
      'When two families unite with sincere duas and Allah’s barakah, a beautiful lifelong bond begins.',
    milestones: [
      {
        id: 'family-introduction',
        key: 'familyIntroduction',
        title: 'Family Introduction',
        date: 'The Rishta',
        icon: 'sparkles',
        description:
          'With the grace of Allah (SWT), our elders came together with warmth, respect, and hopeful prayers for a shared future.',
      },
      {
        id: 'warm-gatherings',
        key: 'warmGatherings',
        title: 'Families Meet & Connect',
        date: 'Blessed Meetings',
        icon: 'chat',
        description:
          'Hearts connected effortlessly over heartfelt conversations and shared values — turning two respected households into one family.',
      },
      {
        id: 'elders-blessings',
        key: 'eldersBlessings',
        title: "Parents' Blessings",
        date: 'Alhamdulillah',
        icon: 'heart',
        description:
          'Guided by faith, gratitude, and our parents’ wholehearted duas, both families happily gave their consent to this blessed bond.',
      },
      {
        id: 'engagement',
        key: 'engagement',
        title: 'Engagement Ceremony',
        date: '29th December',
        icon: 'ring',
        description:
          'In Sha Allah, we gather with our loved ones at Oasis Green Farms to exchange rings and celebrate our Sagai evening together.',
      },
    ],
  },

  venue: {
    eyebrow: 'The Venue',
    heading: 'Where We Celebrate',
    name: 'Oasis Green Farms',
    addressLine1: 'Near Hyderabadi Point Restaurant',
    addressLine2: 'Near Choithram Circle, Indore, Madhya Pradesh',
    timing: 'Tuesday, 29th December • 7 PM Onwards',
    mapEmbedUrl:
      'https://maps.google.com/maps?q=Oasis%20Green%20Farms%20near%20Hyderabadi%20point%20restaurant%20Choithram%20Circle%20Indore&t=&z=15&ie=UTF8&iwloc=&output=embed',
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Oasis+Green+Farms+near+Hyderabadi+point+restaurant+near+Choithram+Circle+Indore',
    directionsLabel: 'Get Directions',
  },

  footer: {
    headline: "We can't wait to celebrate our engagement with you, In Sha Allah",
    duaArabic: 'بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ',
    duaEnglish:
      'May Allah bless you both, shower His blessings upon you, and unite you together in goodness.',
    credit: 'Crafted with ❤️ for Mehvish Khan & Sayyed Fahad Ali',
  },

  music: {
    enabled: true,
    label: 'Ambient Nasheed Chime',
    // Optional: set to a local file in /public (e.g. '/engagement-invitation/melody.mp3')
    // Leave empty to use the built-in gentle Web Audio API harmonic chime.
    audioUrl: '',
  },

  navigation: [
    { label: 'Home', href: '#home' },
    { label: 'Date', href: '#date' },
    { label: 'Story', href: '#story' },
    { label: 'Venue', href: '#venue' },
  ],
};
