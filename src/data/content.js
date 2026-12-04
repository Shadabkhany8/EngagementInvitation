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
      subtitle: 'are getting engaged',
      tagline:
        'With the blessings of Allah (SWT) and our beloved families, we invite you to share in the joy of our Sagai & Ring Ceremony.',
      hashtag: '#MehvishAndFahad',
    },

    event: {
      title: 'Engagement & Ring Ceremony',
      shortLabel: 'Sagai • Ring Ceremony',
      dayNumber: SHARED_EVENT_META.dayNumber,
      monthName: 'December',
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
    bismillahTranslation: 'अल्लाह के नाम से जो अत्यंत दयालु और कृपाशील है',

    loaderLabel: 'सगाई निमंत्रण',
    scrollLabel: 'नीचे देखें',
    navCta: 'तारीख सहेजें',

    couple: {
      bride: 'मेहविश खान',
      groom: 'सैय्यद फहद अली',
      monogram: 'M & F',
      subtitle: 'की सगाई होने जा रही है',
      tagline:
        'अल्लाह (SWT) की रहमत और हमारे परिवारों के आशीर्वाद से, हम आपको अपनी सगाई एवं रिंग सेरेमनी की खुशियों में शामिल होने के लिए सादर आमंत्रित करते हैं।',
      hashtag: '#MehvishAndFahad',
    },

    event: {
      title: 'सगाई एवं रिंग सेरेमनी',
      shortLabel: 'सगाई • रिंग सेरेमनी',
      dayNumber: SHARED_EVENT_META.dayNumber,
      monthName: 'दिसंबर',
      year: SHARED_EVENT_META.year,
      weekday: 'मंगलवार',
      fullDateDisplay: '29 दिसंबर',
      isoStartDateTime: SHARED_EVENT_META.isoStartDateTime,
      isoEndDateTime: SHARED_EVENT_META.isoEndDateTime,
      timeDisplay: 'शाम 7 बजे से',
      ceremonyNote: 'शाम 7:30 बजे रिंग एक्सचेंज और उसके बाद दावत',
      calendarDescription:
        'ओएसिस ग्रीन फार्म्स (चोइथराम सर्कल के पास, इंदौर) में मेहविश खान और सैय्यद फहद अली की सगाई एवं रिंग सेरेमनी में शामिल हों। #MehvishAndFahad',
    },

    countdown: {
      ariaLabel: 'सगाई की उलटी गिनती',
      todayBanner: '✨ आज हमारी सगाई और रिंग सेरेमनी है! ✨',
      units: {
        days: 'दिन',
        hours: 'घंटे',
        minutes: 'मिनट',
        seconds: 'सेकंड',
      },
    },

    saveTheDate: {
      eyebrow: 'तारीख याद रखें',
      heading: 'हमारी सगाई / रिंग सेरेमनी में पधारें',
      description:
        'दो दिल, एक वादा और दुआओं से भरी एक नई शुरुआत। आपकी उपस्थिति और दुआएं इस शाम को और भी यादगार बना देंगी।',
      buttonLabel: 'कैलेंडर में जोड़ें',
      calendarMarkLabel: 'कैलेंडर में चिह्नित करें',
      weekdays: ['रवि', 'सोम', 'मंगल', 'बुध', 'गुरु', 'शुक्र', 'शनि'],
    },

    story: {
      eyebrow: 'एक नई शुरुआत',
      heading: 'दो परिवार, एक दुआ',
      subtitle:
        'जब दो परिवार सच्ची दुआओं और अल्लाह की बरकत के साथ जुड़ते हैं, तो एक खूबसूरत रिश्ते की शुरुआत होती है।',
      milestones: [
        {
          id: 'family-introduction',
          key: 'familyIntroduction',
          title: 'परिवारों का परिचय',
          date: 'रिश्ते की पहल',
          icon: 'sparkles',
          description:
            'अल्लाह (SWT) के फ़ज़्ल से, दोनों परिवारों के बुजुर्ग नेक इरादों, सम्मान और खूबसूरत उम्मीदों के साथ एक हुए।',
        },
        {
          id: 'warm-gatherings',
          key: 'warmGatherings',
          title: 'मुलाकात और अपनापन',
          date: 'बरकत भरी मुलाकातें',
          icon: 'chat',
          description:
            'दिल से हुई बातचीत और साझा संस्कारों ने दो सम्मानित परिवारों को एक परिवार में जोड़ दिया।',
        },
        {
          id: 'elders-blessings',
          key: 'eldersBlessings',
          title: 'माता-पिता की रज़ामंदी',
          date: 'अल्हम्दुलिल्लाह',
          icon: 'heart',
          description:
            'ईमान, शुक्रगुज़ारी और माता-पिता की दिल से निकली दुआओं के साथ दोनों परिवारों ने खुशी-खुशी इस रिश्ते को मंज़ूरी दी।',
        },
        {
          id: 'engagement',
          key: 'engagement',
          title: 'सगाई समारोह',
          date: '29 दिसंबर',
          icon: 'ring',
          description:
            'इंशा अल्लाह, हम ओएसिस ग्रीन फार्म्स में अपनों के बीच अंगूठियां बदलकर अपनी सगाई की खुशियां साझा करेंगे।',
        },
      ],
    },

    venue: {
      eyebrow: 'समारोह स्थल',
      heading: 'जश्न का स्थान',
      name: 'ओएसिस ग्रीन फार्म्स',
      addressLine1: 'हैदराबादी पॉइंट रेस्टोरेंट के पास',
      addressLine2: 'चोइथराम सर्कल के पास, इंदौर, मध्य प्रदेश',
      timing: 'मंगलवार, 29 दिसंबर • शाम 7 बजे से',
      mapEmbedUrl: SHARED_EVENT_META.mapEmbedUrl,
      directionsUrl: SHARED_EVENT_META.directionsUrl,
      directionsLabel: 'दिशा-निर्देश देखें',
      mapTitle: 'ओएसिस ग्रीन फार्म्स, चोइथराम सर्कल के पास का मानचित्र',
    },

    footer: {
      headline: 'इंशा अल्लाह, हम आपके साथ अपनी सगाई की खुशियां मनाने का बेसब्री से इंतज़ार कर रहे हैं',
      duaArabic: 'بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ',
      duaEnglish:
        'अल्लाह आप दोनों को बरकत अता फ़रमाए, आप पर अपनी रहमत नाज़िल करे और आप दोनों को नेकी व भलाई के साथ जोड़े रखे।',
      credit: 'मेहविश खान और सैय्यद फहद अली के लिए ❤️ से बनाया गया',
    },

    music: {
      enabled: true,
      soundOn: 'ध्वनि चालू',
      soundOff: 'धुन बजाएं',
      ariaMute: 'संगीत बंद करें',
      ariaPlay: 'संगीत चलाएं',
      audioUrl: '',
    },

    navigation: [
      { label: 'होम', href: '#home' },
      { label: 'तारीख', href: '#date' },
      { label: 'कहानी', href: '#story' },
      { label: 'स्थान', href: '#venue' },
    ],
  },
};

export const INVITATION_CONTENT = TRANSLATIONS.en;

export function getContent(lang = 'en') {
  return TRANSLATIONS[lang] || TRANSLATIONS.en;
}
