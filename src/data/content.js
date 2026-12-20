/**
 * ============================================================================
 * ENGAGEMENT INVITATION CONTENT CONFIGURATION (ENGLISH & HINDI)
 * ----------------------------------------------------------------------------
 * Edit this single file to customize names, dates, venue details, story
 * milestones, and blessings in both English ('en') and Hindi ('hi').
 * ============================================================================
 */

const SHARED_EVENT_META = {
  dayNumber: '29',
  year: 2026,
  isoStartDateTime: '2026-12-29T19:00:00',
  isoEndDateTime: '2026-12-29T23:00:00',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=Oasis%20Green%20Farms%20near%20Hyderabadi%20point%20restaurant%20Choithram%20Circle%20Indore&t=&z=15&ie=UTF8&iwloc=&output=embed',
  directionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Oasis+Green+Farms+near+Hyderabadi+point+restaurant+near+Choithram+Circle+Indore',
};

export const TRANSLATIONS = {
  en: {
    bismillah: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
    bismillahTranslation: 'In the name of Allah, the Most Gracious, the Most Merciful',

    loaderLabel: 'Engagement Invitation',
    scrollLabel: 'Scroll',
    navCta: 'Save the Date',

    couple: {
      bride: 'Mehvish Khan',
      groom: 'Sayyed Fahad Ali',
      monogram: 'M & F',
      inviteEyebrow: 'You are invited to the engagement of',
      subtitle: 'are getting engaged',
      tagline:
        'With the blessings of Allah and our beloved families, we invite you to share in the joy of our Sagai & Ring Ceremony.',
      hashtag: '#MehvishAndFahad',
    },

    event: {
      title: 'Engagement Ceremony',
      shortLabel: 'Sagai • Ring Ceremony',
      dayNumber: SHARED_EVENT_META.dayNumber,
      monthName: 'December',
      shortMonth: 'DEC',
      year: SHARED_EVENT_META.year,
      weekday: 'Tuesday',
      fullDateDisplay: '29th December',
      isoStartDateTime: SHARED_EVENT_META.isoStartDateTime,
      isoEndDateTime: SHARED_EVENT_META.isoEndDateTime,
      timeDisplay: '7 PM Onwards',
      ceremonyNote: 'Ring Exchange at 7:30 PM followed by Dinner',
      calendarDescription:
        'Join us to celebrate the Engagement & Ring Ceremony (Sagai) of Mehvish Khan & Sayyed Fahad Ali at Oasis Green Farms, near Choithram Circle, Indore. #MehvishAndFahad',
    },

    countdown: {
      ariaLabel: 'Countdown to engagement',
      todayBanner: '✨ Today is our Engagement & Ring Ceremony! ✨',
      units: {
        days: 'Days',
        hours: 'Hours',
        minutes: 'Minutes',
        seconds: 'Seconds',
      },
    },

    saveTheDate: {
      eyebrow: 'Save The Date',
      heading: 'Join us for our Engagement / Ring Ceremony',
      description:
        'Two hearts, one promise, and a lifetime of prayers ahead. Your presence and duas will make this evening truly unforgettable.',
      buttonLabel: 'Add to Calendar',
      calendarMarkLabel: 'Mark Your Calendar',
      weekdays: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'],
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
            'With the grace of Allah, our elders came together with warmth, respect, and hopeful prayers for a shared future.',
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
      mapEmbedUrl: SHARED_EVENT_META.mapEmbedUrl,
      directionsUrl: SHARED_EVENT_META.directionsUrl,
      directionsLabel: 'Get Directions',
      mapTitle: 'Map showing Oasis Green Farms, near Choithram Circle',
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
      soundOn: 'Sound On',
      soundOff: 'Play Chime',
      ariaMute: 'Mute ambient music',
      ariaPlay: 'Play ambient music',
      audioUrl: '',
    },

    navigation: [
      { label: 'Home', href: '#home' },
      { label: 'Date', href: '#date' },
      { label: 'Story', href: '#story' },
      { label: 'Venue', href: '#venue' },
    ],
  },

  hi: {
    bismillah: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
    bismillahTranslation: 'अल्लाह के नाम से जो निहायत मेहरबान और रहम वाला है',

    loaderLabel: 'सगाई का दावतनामा',
    scrollLabel: 'नीचे देखें',
    navCta: 'तारीख़ सेव करें',

    couple: {
      bride: 'मेहविश ख़ान',
      groom: 'सैय्यद फ़हद अली',
      monogram: 'M & F',
      inviteEyebrow: 'आप सादर आमंत्रित हैं सगाई समारोह में',
      subtitle: 'की सगाई होने जा रही है',
      tagline:
        'अल्लाह के करम और हमारे परिवार वालों की दुआओं के साथ, हम आपको अपनी सगाई और रिंग सेरेमनी की ख़ुशियों में शामिल होने की दावत देते हैं।',
      hashtag: '#MehvishAndFahad',
    },

    event: {
      title: 'सगाई समारोह',
      shortLabel: 'सगाई • रिंग सेरेमनी',
      dayNumber: SHARED_EVENT_META.dayNumber,
      monthName: 'दिसंबर',
      shortMonth: 'दिसंबर',
      year: SHARED_EVENT_META.year,
      weekday: 'मंगलवार',
      fullDateDisplay: '29 दिसंबर',
      isoStartDateTime: SHARED_EVENT_META.isoStartDateTime,
      isoEndDateTime: SHARED_EVENT_META.isoEndDateTime,
      timeDisplay: 'शाम 7 बजे से',
      ceremonyNote: 'शाम 7:30 बजे रिंग सेरेमनी और उसके बाद डिनर',
      calendarDescription:
        'ओएसिस ग्रीन फ़ार्म्स (चोइथराम सर्कल के पास, इंदौर) में मेहविश ख़ान और सैय्यद फ़हद अली की सगाई और रिंग सेरेमनी में तशरीफ़ लाएं। #MehvishAndFahad',
    },

    countdown: {
      ariaLabel: 'सगाई का काउंटडाउन',
      todayBanner: '✨ आज हमारी सगाई और रिंग सेरेमनी है! ✨',
      units: {
        days: 'दिन',
        hours: 'घंटे',
        minutes: 'मिनट',
        seconds: 'सेकंड',
      },
    },

    saveTheDate: {
      eyebrow: 'तारीख़ याद रखें',
      heading: 'हमारी सगाई / रिंग सेरेमनी में तशरीफ़ लाएं',
      description:
        'दो दिल, एक वादा और दुआओं से भरा एक नया सफ़र। आपका आना और आपकी दुआएं इस शाम को बेहद ख़ास बना देंगी।',
      buttonLabel: 'कैलेंडर में सेव करें',
      calendarMarkLabel: 'तारीख़ नोट करें',
      weekdays: ['रवि', 'सोम', 'मंगल', 'बुध', 'गुरु', 'शुक्र', 'शनि'],
    },

    story: {
      eyebrow: 'एक नई शुरुआत',
      heading: 'दो परिवार, एक दुआ',
      subtitle:
        'जब दो परिवार सच्चे दिल, नेक इरादे और अल्लाह की बरकत के साथ जुड़ते हैं, तो एक ख़ूबसूरत रिश्ता शुरू होता है।',
      milestones: [
        {
          id: 'family-introduction',
          key: 'familyIntroduction',
          title: 'ख़ानदानों की मुलाक़ात',
          date: 'रिश्ते की बात',
          icon: 'sparkles',
          description:
            'अल्लाह के फ़ज़्ल से, दोनों परिवारों के बड़े बुज़ुर्ग मोहब्बत, इज़्ज़त और नेक उम्मीदों के साथ एक हुए।',
        },
        {
          id: 'warm-gatherings',
          key: 'warmGatherings',
          title: 'बातचीत और अपनापन',
          date: 'बरकत भरी मुलाक़ातें',
          icon: 'chat',
          description:
            'दिल से हुई गुफ़्तगू और एक जैसी सोच ने दो ख़ानदानों को एक परिवार बना दिया।',
        },
        {
          id: 'elders-blessings',
          key: 'eldersBlessings',
          title: 'बड़ों की दुआ और रज़ामंदी',
          date: 'अल्हम्दुलिल्लाह',
          icon: 'heart',
          description:
            'ईमान, शुक्रगुज़ारी और वालिदैन की दिल से निकली दुआओं के साथ दोनों परिवारों ने ख़ुशी-ख़ुशी इस रिश्ते को क़ुबूल किया।',
        },
        {
          id: 'engagement',
          key: 'engagement',
          title: 'सगाई की रस्म',
          date: '29 दिसंबर',
          icon: 'ring',
          description:
            'इंशा अल्लाह, हम ओएसिस ग्रीन फ़ार्म्स में अपनों के बीच अंगूठियां बदलकर अपनी सगाई की ख़ुशियां मनाएंगे।',
        },
      ],
    },

    venue: {
      eyebrow: 'जगह',
      heading: 'जश्न का पता',
      name: 'ओएसिस ग्रीन फ़ार्म्स',
      addressLine1: 'हैदराबादी पॉइंट रेस्टोरेंट के पास',
      addressLine2: 'चोइथराम सर्कल के पास, इंदौर, मध्य प्रदेश',
      timing: 'मंगलवार, 29 दिसंबर • शाम 7 बजे से',
      mapEmbedUrl: SHARED_EVENT_META.mapEmbedUrl,
      directionsUrl: SHARED_EVENT_META.directionsUrl,
      directionsLabel: 'रास्ता देखें (Directions)',
      mapTitle: 'ओएसिस ग्रीन फ़ार्म्स, चोइथराम सर्कल के पास का मैप',
    },

    footer: {
      headline: 'इंशा अल्लाह, हम आपके साथ अपनी सगाई की ख़ुशियां मनाने का बेसब्री से इंतज़ार कर रहे हैं',
      duaArabic: 'بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ',
      duaEnglish:
        'अल्लाह आप दोनों को बरकत अता फ़रमाए, आप पर अपनी रहमत नाज़िल करे और आप दोनों को नेकी और भलाई में जोड़े रखे।',
      credit: 'मेहविश ख़ान और सैय्यद फ़हद अली के लिए ❤️ से बनाया गया',
    },

    music: {
      enabled: true,
      soundOn: 'आवाज़ चालू',
      soundOff: 'धुन चलाएं',
      ariaMute: 'संगीत बंद करें',
      ariaPlay: 'संगीत चलाएं',
      audioUrl: '',
    },

    navigation: [
      { label: 'होम', href: '#home' },
      { label: 'तारीख़', href: '#date' },
      { label: 'कहानी', href: '#story' },
      { label: 'पता', href: '#venue' },
    ],
  },
};

export const INVITATION_CONTENT = TRANSLATIONS.en;

export function getContent(lang = 'en') {
  return TRANSLATIONS[lang] || TRANSLATIONS.en;
}
