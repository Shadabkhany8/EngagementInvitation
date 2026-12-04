/**
 * ============================================================================
 * ENGAGEMENT INVITATION CONTENT CONFIGURATION
 * ----------------------------------------------------------------------------
 * Edit this single file to customize names, dates, venue details, story
 * milestones, gallery photos, RSVP text, and blessings.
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
    isoStartDateTime: '2026-12-29T18:30:00',
    isoEndDateTime: '2026-12-29T22:30:00',
    timeDisplay: '6:30 PM Onwards',
    ceremonyNote: 'Ring Exchange at 7:30 PM followed by Dinner',
    calendarDescription:
      'Join us to celebrate the Engagement & Ring Ceremony (Sagai) of Mehvish Khan & Sayyed Fahad Ali at Green Oasis Farm. #MehvishAndFahad',
  },

  saveTheDate: {
    eyebrow: 'Save The Date',
    heading: 'Join us for our Engagement / Ring Ceremony',
    description:
      'Two hearts, one promise, and a lifetime of prayers ahead. Your presence and duas will make this evening truly unforgettable.',
    buttonLabel: 'Add to Calendar',
  },

  story: {
    eyebrow: 'Our Journey',
    heading: 'Written in the Stars',
    subtitle:
      'Every meaningful bond begins with a quiet prayer and unfolds through cherished moments.',
    milestones: [
      {
        id: 'first-meet',
        key: 'firstMeet',
        title: 'First Meet',
        date: 'Spring Chapter',
        icon: 'sparkles',
        description:
          'What began as a warm family introduction quickly turned into effortless smiles and an unmistakable sense of comfort.',
      },
      {
        id: 'first-conversation',
        key: 'firstConversation',
        title: 'First Conversation',
        date: 'Endless Talks',
        icon: 'chat',
        description:
          'Hours passed like minutes as we discovered shared dreams, values, laughter, and a peaceful harmony in each other’s words.',
      },
      {
        id: 'proposal',
        key: 'proposal',
        title: 'The Proposal',
        date: 'A Heartfelt Yes',
        icon: 'heart',
        description:
          'Surrounded by gratitude and sincerity, we chose each other with our families’ blessings and a promise for tomorrow.',
      },
      {
        id: 'engagement',
        key: 'engagement',
        title: 'Engagement',
        date: '29th December',
        icon: 'ring',
        description:
          'Alhamdulillah! We gather with our loved ones at Green Oasis Farm to exchange rings and begin our Sagai chapter together.',
      },
    ],
  },

  venue: {
    eyebrow: 'The Venue',
    heading: 'Where We Celebrate',
    name: 'Green Oasis Farm',
    addressLine1: 'Green Oasis Farm, Lush Garden Lawns',
    addressLine2: 'Main Farmhouse Avenue (Update with exact street / city)',
    timing: 'Tuesday, 29th December • 6:30 PM Onwards',
    dressCodeTitle: 'Dress Code',
    dressCode:
      'Ethnic Elegance — Emerald Green, Ivory, Champagne Gold, or Rose Gold Attire',
    mapEmbedUrl:
      'https://maps.google.com/maps?q=Green%20Oasis%20Farm&t=&z=14&ie=UTF8&iwloc=&output=embed',
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Green+Oasis+Farm',
    directionsLabel: 'Get Directions',
  },

  gallery: {
    eyebrow: 'Cherished Moments',
    heading: 'Engagement Gallery',
    subtitle:
      'A curated collection of timeless aesthetics leading up to our Ring Ceremony.',
    photos: [
      {
        id: 1,
        src: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=900&q=80',
        alt: 'Gold engagement rings resting on delicate florals',
        caption: 'Two rings, one sacred promise',
        aspect: 'tall',
      },
      {
        id: 2,
        src: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=900&q=80',
        alt: 'Couple holding hands in golden hour light',
        caption: 'Walking hand in hand into a new chapter',
        aspect: 'square',
      },
      {
        id: 3,
        src: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=80',
        alt: 'Candlelit floral garden table setting with gold accents',
        caption: 'Warm lantern light & emerald blooms',
        aspect: 'wide',
      },
      {
        id: 4,
        src: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=900&q=80',
        alt: 'Traditional South Asian floral decor and celebration lights',
        caption: 'Evening magic for our Sagai celebration',
        aspect: 'tall',
      },
      {
        id: 5,
        src: 'https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=900&q=80',
        alt: 'Romantic engagement portrait in soft sunset glow',
        caption: 'Moments filled with gratitude and joy',
        aspect: 'square',
      },
      {
        id: 6,
        src: 'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&w=900&q=80',
        alt: 'Golden sparklers and floral celebration arch',
        caption: 'Under the stars at Green Oasis Farm',
        aspect: 'wide',
      },
    ],
  },

  rsvp: {
    eyebrow: 'Kindly Respond',
    heading: 'RSVP for Our Engagement',
    subtitle:
      'Please let us know if you will be joining our Ring Ceremony so we can welcome you warmly.',
    deadlineNote: 'Kindly RSVP by 20th December',
    submitLabel: 'Confirm RSVP',
    successTitle: 'JazakAllah Khair! RSVP Received',
    successMessageYes:
      'We are overjoyed that you will celebrate our Engagement at Green Oasis Farm on 29th December!',
    successMessageNo:
      'Thank you for your warm wishes and duas. You will be dearly missed at our Ring Ceremony.',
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
    { label: 'Gallery', href: '#gallery' },
    { label: 'RSVP', href: '#rsvp' },
  ],
};
