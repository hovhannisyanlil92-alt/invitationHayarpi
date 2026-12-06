/**
 * Կայքի բոլոր տեքստերը՝ մեկ տեղում։
 * Խմբագրեք այս ֆայլը՝ իրական անուններն ու մանրամասները լրացնելու համար։
 */

export const couple = {
  bride: 'Հայարփի',
  groom: 'Դավիթ',
  initials: 'Հ & Դ',
  latin: {
    bride: 'Hayarpi',
    groom: 'David',
  },
}

export const weddingDate = {
  // Փոխարինեք ձեր իրական ամսաթվով։ Ֆորմատը՝ «ՏԱՐԻ-ԱՄԻՍ-ՕՐԺԱՄ:ՐՈՊԵ»
  iso: '2027-04-01T14:00:00',
  display: {
    hy: '1 ապրիլի 2027',
    en: 'April 1, 2027',
  },
  day: 1,
  month: 4,
  year: 2027,
  time: '14:00',
}

const ceremonyMap = {
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Yerevan+Armenia',
  mapEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3039.27780812545!2d44.3967175!3d40.380535099999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x406a83a65b5f5b23%3A0x2c15637a87b6ecee!2z0KHQsNCz0LzQvtGB0LDQstCw0L3Qug!5e0!3m2!1sru!2sam!4v1796121396329!5m2!1sru!2sam',
}

const receptionMap = {
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Yerevan+Armenia',
  mapEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3047.9027616698!2d44.5977398!3d40.18897739999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x406aa3006fc6a137%3A0x56c392eff40c6e69!2sAfina%20by%20Palladium!5e0!3m2!1sru!2sam!4v1796123019990!5m2!1sru!2sam',
}

export const inviteTexts = {
  hy: {
    hero: {
      title: `${couple.latin.groom} & ${couple.latin.bride}`,
      scrollHint: 'ՀԱՐՍԱՆՅԱՑ ՀՐԱՎԵՐ',
    },
    greeting: {
      title: 'Մենք ամուսնանում ենք',
      paragraphs: [
        'Սիրելի հարազատներ,',
        'Սրտանց հրավիրում ենք Ձեզ մեզ հետ միասին տոնելու մեր կյանքի ամենակարևոր և գեղեցիկ օրը՝ մեր հարսանիքը։',
      ],
      highlight: {
        label: ' ',
        date: '1 Ապրիլի, 2027',
      },
    },
    calendar: {
      monthName: 'Ապրիլ',
      weekdays: ['Երկ', 'Երք', 'Չրք', 'Հնգ', 'Ուրբ', 'Շբթ', 'Կիր'],
      // Դատարկ վանդակներ՝ 1-ը Հնգ-ի տակ լինելու համար (1 ապրիլի 2027 = հինգշաբթի)
      days: [null, null, null, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
      activeDay: 1,
      backgroundImage: '/images/calendar-bg.jpg',
    },
    countdown: {
      title: 'Մինչև մեր օրը',
      units: {
        days: 'Օր',
        hours: 'Ժամ',
        minutes: 'Րոպե',
        seconds: 'Վայրկյան',
      },
      finished: 'Մեր օրն արդեն եկել է։ Շնորհակալություն ենք հաստատում Ձեզ ♥',
    },
    event: {
      title: 'Միջոցառման ծրագիր',
      schedule: [
        { time: '14:00', title: 'Պսակադրություն', note: 'Եկեղեցի' },
        { time: '17:00', title: 'Հանդիսություն', note: 'Ընթրիք, երաժշտություն և պար' },
      ],
      ceremony: {
        title: 'Պսակադրություն',
        time: '14:00',
        place: 'Սաղմոսավանք',
        address: 'Արագածոտնի մարզ',
        ...ceremonyMap,
      },
      reception: {
        title: 'Հանդիսություն',
        time: '17:00',
        place: 'Աֆինա Պալլադիում',
        address: 'Թևոսյան փողոց, 117/5',
        ...receptionMap,
      },
      mapButton: 'ԻՆՉՊԵՍ ՀԱՍՆԵԼ',
    },
    rsvp: {
      title: 'Հաստատել ներկայությունը',
      description: 'Խնդրում ենք պատասխանել մինչև հարսանիքի օրը։',
      nameLabel: 'Ձեր անունն ու ազգանունը',
      namePlaceholder: 'Օրինակ՝ Անի Հովհաննիսյան',
      nameRequired: 'Խնդրում ենք լրացնել ձեր անունը',
      phoneLabel: 'Հեռախոսահամար',
      phonePlaceholder: '+374 ...',
      attendingLabel: 'Կմասնակցե՞ք',
      attendingYes: 'Այո, կգամ',
      attendingNo: 'Ոչ, չեմ կարող',
      sideLabel: 'Ու՞մ կողմից եք',
      brideSide: 'Հարսի կողմ',
      groomSide: 'Փեսայի կողմ',
      sideRequired: 'Խնդրում ենք նշել, թե ում կողմից եք',
      guestsLabel: 'Հյուրերի թիվ',
      noteLabel: 'Մեկնաբանություն',
      notePlaceholder: 'Եթե ինչ-որ բան պետք է իմանանք...',
      submitLabel: 'Ուղարկել պատասխանը',
      successMessage: 'Շնորհակալություն! Ձեր պատասխանն ուղարկված է։',
      errorMessage: 'Չհաջողվեց ուղարկել։ Խնդրում ենք կրկին փորձել։',
    },
    footer: {
      title: 'Ձեր ներկայությունը կարևոր է մեզ համար',
    },
    music: {
      play: 'Միացնել երաժշտությունը',
      pause: 'Անջատել երաժշտությունը',
    },
  },
  en: {
    hero: {
      title: `${couple.latin.groom} & ${couple.latin.bride}`,
      scrollHint: 'WEDDING INVITATION',
    },
    greeting: {
      title: 'We are getting married!',
      paragraphs: [
        'Dear family and friends,',
        'The most beautiful moments in life are those shared with the people we love. We invite you to be part of ours as we celebrate our wedding.',
      ],
      highlight: {
        label: 'A Day to Remember',
        date: '1 April 2027',
      },
    },
    calendar: {
      monthName: 'April',
      weekdays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      days: [null, null, null, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
      activeDay: 1,
      backgroundImage: '/images/calendar-bg.jpg',
    },
    countdown: {
      title: 'Until our big day',
      units: {
        days: 'Days',
        hours: 'Hours',
        minutes: 'Minutes',
        seconds: 'Seconds',
      },
      finished: 'Our day has arrived. Thank you for being with us ♥',
    },
    event: {
      title: 'The Festivities',
      schedule: [
        { time: '14:00', title: 'Wedding Ceremony', note: 'Church' },
        { time: '17:00', title: 'Reception', note: 'Dinner, music and dancing' },
      ],
      ceremony: {
        title: 'Wedding Ceremony',
        time: '14:00',
        place: 'Saghmosavank',
        address: 'Aragatsotn Province, Armenia',
        ...ceremonyMap,
      },
      reception: {
        title: 'Wedding Reception',
        time: '17:00',
        place: 'Afina by Palladium',
        address: 'Tevosyan Street, 117/5',
        ...receptionMap,
      },
      mapButton: 'Get Directions',
    },
    rsvp: {
      title: 'Your Presence',
      description: 'Please reply before the wedding day.',
      nameLabel: 'Your full name',
      namePlaceholder: 'e.g. Ani Hovhannisyan',
      nameRequired: 'Please enter your name',
      phoneLabel: 'Phone number',
      phonePlaceholder: '+374 ...',
      attendingLabel: 'Will you attend?',
      attendingYes: 'Yes, I will attend',
      attendingNo: "No, I can't",
      sideLabel: 'Whose side are you from?',
      brideSide: "Bride's side",
      groomSide: "Groom's side",
      sideRequired: 'Please select whose side you are from',
      guestsLabel: 'Number of guests (including yourself)',
      noteLabel: 'A message for the couple',
      notePlaceholder: 'If there is anything we should know...',
      submitLabel: 'Send response',
      successMessage: 'Thank you! Your response has been sent.',
      errorMessage: 'Could not send. Please try again.',
    },
    footer: {
      title: 'We can’t wait to celebrate with you!',
    },
    music: {
      play: 'Play music',
      pause: 'Pause music',
    },
  },
}
