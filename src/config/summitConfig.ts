export interface AgendaItem {
  id: string;
  title: string;
  summary: string;
  focusTag: string;
}

export interface AgendaDay {
  dayNumber: '01' | '02';
  label: string;
  theme: string;
  pendingConfirmation: boolean;
  items: AgendaItem[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  verifiedContext: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  pendingConfirmation?: boolean;
}

export interface GalleryPhoto {
  src: string;
  alt: string;
  caption: string;
}

export const summitConfig = {
  brand: {
    eventName: 'Germany Career Summit 2027',
    shortName: 'GCS 2027',
    organiser: 'B2 Consultants',
    edition: '2027 Edition',
    canonicalUrl: 'https://germanycareersummit.com',
  },

  event: {
    dates: '24–25 April 2027',
    format: 'Two-day live event',
    city: 'Chennai, India',
    venue: {
      name: 'Venue to be announced (Chennai)',
      pendingConfirmation: true,
    },
    audience: 'Indian engineering professionals interested in building a career in Germany',
  },

  confirmationStatus: {
    // Set to false in production only after client approves all pending items
    showPendingIndicators: import.meta.env.VITE_SHOW_PENDING_BADGES !== 'false',
    // Structured Event JSON-LD must remain disabled until venue, pricing, and schedule are confirmed
    enableEventSchema: false,
  },

  navigation: [
    { label: 'Overview', href: '#trust-proof' },
    { label: 'Why attend', href: '#why-attend' },
    { label: 'Speakers', href: '#speakers' },
    { label: 'Agenda', href: '#agenda' },
    { label: 'Previous edition', href: '#previous-edition' },
    { label: 'FAQ', href: '#faq' },
  ],

  hero: {
    eyebrow: 'Germany Career Summit 2027 · Chennai',
    headline: 'Make your Germany career move with clarity and confidence.',
    supportingHeadline: 'Understand the path. Get the right guidance. Prepare with confidence.',
    supportingMessage:
      'Explore the German job market, understand career requirements and learn about the practical steps involved in building a professional future in Germany.',
    primaryCta: 'Explore the Summit 2027',
    secondaryCta: "Discover What You'll Learn",
    trustHighlights: [
      { value: '200+ Engineers', label: 'Attended Chennai 2026' },
      { value: '350+', label: 'Professionals coached directly' },
      { value: '10,000+', label: 'Engineers trained via seminars' },
      { value: 'B2 Consultants', label: 'Verified organiser' },
    ],
    image: {
      src: '/images/summit/FV15291_9kmrh_5088.JPG',
      alt: 'Ameen speaking on stage to engineering professionals with raised hands at the Germany Career Summit in Chennai',
    },
  },

  trustProof: {
    eyebrow: 'Verified Track Record',
    headline: 'Grounded in real events, real audiences, and practical experience',
    stats: [
      { value: '200+', label: 'Engineers attended Chennai 2026 (20 June 2026)' },
      { value: '350+', label: 'Professionals coached directly by Ameen' },
      { value: '10,000+', label: 'Engineers trained through events & seminars' },
      { value: 'B2 Consultants', label: 'Organiser · Germany & India' },
    ],
    image: {
      src: '/images/summit/FV15097_0r6i7_8192.jpg',
      alt: 'Full auditorium of engineering professionals at Germany Career Summit 2026 in MMA Hall, Chennai',
      caption: 'MMA Hall, Chennai · 20 June 2026',
    },
  },

  realitySection: {
    eyebrow: 'The Visitor’s Reality',
    headline: 'You have the experience. But is your approach working?',
    intro:
      'Qualified Indian engineers routinely invest months into applications without seeing traction—not from a lack of technical competence, but from navigating an unfamiliar hiring system without a clear framework.',
    challenges: [
      {
        number: '01',
        title: 'Sending applications without receiving meaningful responses',
        description:
          'Weeks of online submissions yielding silence or automated rejections, with no clarity on why qualified profiles are filtered out.',
      },
      {
        number: '02',
        title: 'Not understanding German CV and recruitment expectations',
        description:
          'Applying international or Indian resume conventions to a market that evaluates structure, clarity, and relevance very differently.',
      },
      {
        number: '03',
        title: 'Receiving contradictory advice about language, visas and job opportunities',
        description:
          'Conflicting opinions across videos and forums leave professionals uncertain about which pathway or preparation actually applies to their profile.',
      },
      {
        number: '04',
        title: 'Struggling to position skills for German employers',
        description:
          'Strong engineering experience often goes unnoticed when domain strengths and project outcomes are not framed for German hiring managers.',
      },
      {
        number: '05',
        title: 'Not knowing what practical steps to take next',
        description:
          'Without a sequenced plan, preparation stalls between endless research and random applications.',
      },
    ],
    transitionStatement:
      'The next step is not applying more randomly. It is understanding the system and building a better strategy.',
  },

  differentSection: {
    eyebrow: 'What Makes This Summit Different',
    headline: 'Practical guidance built around how German hiring actually works',
    description:
      'Rather than generic motivational talks or scattered tips, the summit focuses on structured education, live demonstrations, and actionable preparation.',
    benefits: [
      {
        title: 'Understanding the German job market',
        detail: 'Gain clarity on how German employers evaluate candidates, hire across engineering domains, and filter applications.',
      },
      {
        title: 'German-ready CV and LinkedIn positioning',
        detail: 'Learn how to structure your CV and LinkedIn profile so your engineering background reads clearly to German recruiters.',
      },
      {
        title: 'Skill-first job application strategy',
        detail: 'Move beyond mass-applying with a targeted approach anchored in your core technical competencies.',
      },
      {
        title: 'Career roadmap and practical action planning',
        detail: 'Organise your preparation into realistic, sequenced milestones tailored to your experience level.',
      },
      {
        title: 'Live demonstrations and learning sessions',
        detail: 'Observe real-time profile and CV breakdowns on stage rather than abstract theory.',
      },
      {
        title: 'Opportunity to ask relevant questions',
        detail: 'Address specific doubts about your background, timeline, and positioning directly during live Q&A.',
      },
      {
        title: 'Connecting with professionals pursuing similar goals',
        detail: 'Spend two days in a focused room of Indian engineers preparing seriously for their Germany career move.',
      },
    ],
    image: {
      src: '/images/summit/FV15209_9qzmk_5088.JPG',
      alt: 'Ameen presenting on stage in front of the Germany Career Summit Chennai projection',
    },
  },

  agenda: {
    eyebrow: 'The Two-Day Experience',
    headline: 'Two structured days of strategy, positioning and live learning',
    pendingNotice:
      'Proposed content structure only — final day-wise agenda, session titles and exact timings are pending client confirmation.',
    days: [
      {
        dayNumber: '01',
        label: 'Day 01',
        theme: 'Foundations, Market Clarity & Professional Positioning',
        pendingConfirmation: true,
        items: [
          {
            id: 'd1-1',
            focusTag: 'Opening',
            title: 'Event introduction',
            summary: 'Setting expectations for the two-day summit and framing the Germany career transition realistically.',
          },
          {
            id: 'd1-2',
            focusTag: 'Market Context',
            title: 'Understanding the German job market',
            summary: 'How German companies recruit engineering talent, what employers look for, and common misconceptions.',
          },
          {
            id: 'd1-3',
            focusTag: 'Positioning',
            title: 'Professional positioning',
            summary: 'Translating your Indian engineering experience into clear value for German hiring managers.',
          },
          {
            id: 'd1-4',
            focusTag: 'Profile Strategy',
            title: 'CV and LinkedIn strategy',
            summary: 'Structuring a German-ready CV and aligning your LinkedIn presence with skill-first search behaviour.',
          },
          {
            id: 'd1-5',
            focusTag: 'Applied Learning',
            title: 'Practical learning sessions',
            summary: 'Live stage walkthroughs and guided examples demonstrating positioning principles in action.',
          },
        ],
      },
      {
        dayNumber: '02',
        label: 'Day 02',
        theme: 'Execution Strategy, Roadmap & Action Planning',
        pendingConfirmation: true,
        items: [
          {
            id: 'd2-1',
            focusTag: 'Outreach',
            title: 'Application and networking strategy',
            summary: 'Approaching applications deliberately and building relevant professional visibility.',
          },
          {
            id: 'd2-2',
            focusTag: 'Planning',
            title: 'Career roadmap',
            summary: 'Mapping out a realistic preparation sequence across skills, profile readiness, and applications.',
          },
          {
            id: 'd2-3',
            focusTag: 'Interactive',
            title: 'Practical exercises and Q&A',
            summary: 'Working through real profile questions and clarifying individual next steps.',
          },
          {
            id: 'd2-4',
            focusTag: 'Next Steps',
            title: 'Action planning',
            summary: 'Consolidating your personal takeaways into a structured plan you can execute after the summit.',
          },
        ],
      },
    ] as AgendaDay[],
  },

  speaker: {
    eyebrow: 'Meet the Speaker',
    headline: 'Learn from someone who has walked the journey.',
    name: 'Ameen',
    role: 'Founder & Career Strategist, B2 Consultants',
    bioSummary:
      'Ameen arrived in Germany in 2012, navigated the German system first-hand, and became a German citizen in 2022. He is the author of "German Job Myth" and "The Secret Playbook", and has dedicated his work to helping Indian engineers approach Germany with clarity rather than guesswork.',
    metrics: [
      { value: '2012', label: 'Arrived in Germany' },
      { value: '2022', label: 'Became a German citizen' },
      { value: '350+', label: 'Professionals coached directly' },
      { value: '10,000+', label: 'Engineers trained via events & seminars' },
    ],
    books: ['German Job Myth', 'The Secret Playbook'],
    timeline: [
      {
        year: '2012',
        title: 'Arrived in Germany',
        detail: 'Moved to Germany and began navigating the German academic, work, and hiring landscape from scratch.',
      },
      {
        year: '2022',
        title: 'German Citizenship',
        detail: 'Became a German citizen after a decade of living and building a career within the German system.',
      },
      {
        year: 'Published Author',
        title: '"German Job Myth" & "The Secret Playbook"',
        detail: 'Documented practical frameworks on German job-market realities and application positioning.',
      },
      {
        year: 'Ongoing',
        title: '350+ Coached · 10,000+ Engineers Trained',
        detail: 'Directly coached over 350 professionals and trained 10,000+ engineers through live events and seminars.',
      },
    ],
    distinctionNote:
      'Note on perspective: Ameen’s personal journey reflects his individual experience in Germany since 2012. The summit itself is an educational and strategy programme designed to share structured frameworks and practical guidance—not a guarantee of employment, visas, or specific career outcomes.',
    image: {
      src: '/images/summit/IMG7329_epboq_1254.PNG',
      alt: 'Portrait of Ameen holding his books The Secret Playbook and German Job Myth',
    },
  },

  recap2026: {
    eyebrow: 'The 2026 Summit: Real People, Real Experience',
    headline: 'Built on the momentum of Chennai 2026',
    summary:
      'On 20 June 2026, more than 200 engineering professionals gathered at MMA Hall, Chennai for a full day of live training, stage demonstrations, and direct interaction.',
    facts: [
      { label: 'Date', value: '20 June 2026' },
      { label: 'Venue', value: 'MMA Hall, Chennai' },
      { label: 'Attendance', value: '200+ Engineers' },
      { label: 'Format', value: 'Full day of live training' },
    ],
    highlightVideo: {
      available: false,
      url: '',
      pendingMessage:
        '2026 Event Highlight Video — Pending client supply (MP4 or YouTube/Vimeo embed link).',
    },
    photos: [
      {
        src: '/images/summit/FV15131_36gxa_8192.jpg',
        alt: 'Engineers arriving and networking at MMA Hall during Germany Career Summit 2026',
        caption: 'Attendee check-in and peer networking at MMA Hall, Chennai',
      },
      {
        src: '/images/summit/FV15306_marmy_5088.jpg',
        alt: 'Ameen presenting German Job Myth on stage during the 2026 summit',
        caption: 'Live stage session on German job market realities',
      },
      {
        src: '/images/summit/FV15389_ifo1b_5088.jpg',
        alt: 'Ameen interacting directly with attendees in the audience rows',
        caption: 'Direct 1-on-1 profile discussions during the live session',
      },
      {
        src: '/images/summit/FV15447_x2non_5088.jpg',
        alt: 'Summit attendees conversing and networking over lunch',
        caption: 'Conversations among engineers pursuing similar goals',
      },
      {
        src: '/images/summit/FV15506_6zh9u_8192.jpg',
        alt: 'Attendees participating in an interactive on-stage Q&A session at MMA Hall',
        caption: 'Interactive stage Q&A and audience participation',
      },
      {
        src: '/images/summit/FV15097_0r6i7_8192.jpg',
        alt: 'Full auditorium of engineering professionals at Germany Career Summit 2026',
        caption: 'Over 200 engineers in attendance for a full day of live training',
      },
    ] as GalleryPhoto[],
  },

  testimonials: {
    eyebrow: 'Experiences',
    headline: 'What engineers say about working with Ameen',
    disclaimer:
      'Individual experiences shared by past participants and coaching clients. Outcomes vary by individual background, effort, and market conditions; attending the summit does not guarantee interviews, job offers, or visas.',
    items: [
      {
        id: 't1',
        name: 'Anish Kumar',
        role: 'AI Engineer',
        quote:
          'BMW Group reached out with a discussion call and assessment link - exactly after I applied using Ameen\'s skill-first method. His guidance sharpened my application and communication instantly.',
        verifiedContext: 'Approved testimonial from germanycareersummit.com',
      },
      {
        id: 't2',
        name: 'Pranavi Pandiarajan',
        role: 'Data Scientist',
        quote:
          'Two offers - DHL Supply Chain and Volkswagen Financial Services - became possible through Ameen\'s resume optimization and LinkedIn strategy. His feedback elevated my application and interview approach instantly.',
        verifiedContext: 'Approved testimonial from germanycareersummit.com',
      },
      {
        id: 't3',
        name: 'Baby Karuppusamy',
        role: 'DevOps Engineer',
        quote:
          'After losing my job in Germany, I joined Ameen\'s resume and profile session, repositioned my skills, and focused on moving forward. I\'ve now accepted a new job offer. The session was incredibly helpful in highlighting my strengths effectively.',
        verifiedContext: 'Approved testimonial from germanycareersummit.com',
      },
      {
        id: 't4',
        name: 'Parthasarathy',
        role: 'Design Engineer',
        quote:
          'My first German interview came through pure consistency and Ameen\'s guidance. I tailored my resume, networked strategically, prepared my German intro, and ended up interviewing with the CEO himself. I\'m more confident, better prepared, and already moving forward with new referrals.',
        verifiedContext: 'Approved testimonial from germanycareersummit.com',
      },
    ] as Testimonial[],
  },

  audienceQualification: {
    eyebrow: 'Who Should Attend',
    headline: 'Who Germany Career Summit 2027 is built for',
    categories: [
      {
        title: 'Engineers & Technical Specialists',
        description:
          'Mechanical, automotive, embedded, electrical, and industrial engineers looking to position domain skills for German employers.',
      },
      {
        title: 'Software Developers & IT Professionals',
        description:
          'Developers, data, cloud, and DevOps specialists exploring English-friendly and hybrid tech roles in Germany.',
      },
      {
        title: 'Experienced Professionals',
        description:
          'Mid-career professionals (1–10+ years) already applying or planning a structured relocation strategy.',
      },
      {
        title: 'International Career Explorers',
        description:
          'Professionals evaluating whether the German job market aligns with their skills, timeline, and preparation.',
      },
      {
        title: 'Students & Fresh Graduates',
        description:
          'Graduates and final-year students seeking realistic clarity on German market expectations—noting that strategy sessions are geared toward experienced profiles.',
      },
    ],
    suitableTitle: 'Suitable for you if you are:',
    suitable: [
      'An engineering or technical professional with relevant work experience.',
      'Actively exploring career opportunities in Germany.',
      'Already applying to German roles but struggling with your strategy and response rate.',
      'Looking to understand German recruitment expectations and professional positioning.',
    ],
    notSuitableTitle: 'Not suitable for you if you are:',
    notSuitable: [
      'Expecting guaranteed job offers at or after the event.',
      'Looking for visa guarantees or immigration shortcuts.',
      'Expecting placement schemes or someone to apply on your behalf.',
      'Unwilling to put in the work required for your own career preparation.',
    ],
  },

  organiserSection: {
    eyebrow: 'The Organiser',
    headline: 'About B2 Consultants',
    mission:
      'B2 Consultants is a career strategy and advisory organisation focused on helping Indian engineering and IT professionals understand the German employment landscape through structured education, practical frameworks, and direct coaching.',
    highlights: [
      { label: 'Headquarters & Focus', value: 'Germany & India' },
      { label: 'Professionals Coached', value: '350+' },
      { label: 'Engineers Trained', value: '10,000+' },
      { label: 'Official Website', value: 'b2consultants.de', href: 'https://b2consultants.de' },
    ],
  },

  takeaways: {
    eyebrow: 'What You Take Away',
    headline: 'Clarity you can act on immediately after the summit',
    items: [
      {
        number: '01',
        title: 'Better understanding of the German job market',
        detail: 'Know how hiring decisions are made and where your engineering background fits.',
      },
      {
        number: '02',
        title: 'Improved professional positioning',
        detail: 'Frame your experience and technical strengths in a language German recruiters recognise.',
      },
      {
        number: '03',
        title: 'A clearer CV and LinkedIn direction',
        detail: 'Identify concrete gaps in your current profile and how to structure your next revision.',
      },
      {
        number: '04',
        title: 'A structured career roadmap',
        detail: 'Leave with a realistic sequence of actions rather than scattered bookmarks and conflicting advice.',
      },
      {
        number: '05',
        title: 'More confidence about the next steps',
        detail: 'Replace uncertainty with an informed, deliberate plan for your preparation.',
      },
    ],
  },

  registration: {
    eyebrow: 'Registration',
    headline: 'Your next career move starts with a better plan.',
    ticketStatus: {
      priceLabel: 'Ticket pricing & official checkout URL pending client confirmation',
      inclusionsLabel: '2027 ticket inclusions pending client confirmation',
      pendingConfirmation: true,
    },
    whatHappensNext: [
      'Join the official 2027 waitlist or submit your interest details on this page.',
      'Receive priority updates once the Chennai venue, final agenda, and ticket pricing are confirmed.',
      'Complete your official seat booking on the confirmed ticketing platform when registration opens.',
    ],
    // Verified existing 2027 waitlist link from germanycareersummit.com
    externalPlatformUrl:
      import.meta.env.VITE_REGISTRATION_URL ||
      'https://chat.whatsapp.com/EHy4BCKolgk4na5ytA7SWq',
    externalPlatformName: 'Official 2027 Waitlist (WhatsApp Community)',
    externalPlatformNotice:
      'Official 2027 ticketing and payment are pending confirmation. Selecting "Join Official 2027 Waitlist" will take you to the official B2 Consultants 2027 waitlist channel, or you can register your interest below.',
  },

  faqs: [
    {
      id: 'faq-who',
      question: 'Who can attend?',
      answer:
        'Engineering, software, and technical professionals exploring career opportunities in Germany—whether you are researching the market or actively applying and looking to sharpen your strategy.',
    },
    {
      id: 'faq-exp',
      question: 'Is prior experience required?',
      answer:
        'Yes. Relevant work experience (typically 1+ years) is strongly recommended so you can apply the positioning and CV frameworks effectively. Complete freshers without experience may find the strategy sessions too advanced.',
    },
    {
      id: 'faq-learn',
      question: 'What will attendees learn?',
      answer:
        'You will learn how German employers evaluate candidates, how to structure a German-ready CV and LinkedIn profile, how to build a skill-first application strategy, and how to map out a practical career action plan.',
    },
    {
      id: 'faq-where',
      question: 'Where will the event take place?',
      answer:
        'The 2027 edition is scheduled for Chennai, India (24–25 April 2027, subject to organiser verification). The exact Chennai venue name and address are pending client confirmation.',
      pendingConfirmation: true,
    },
    {
      id: 'faq-how-register',
      question: 'How can someone register?',
      answer:
        'You can join the official 2027 waitlist via the Registration section or submit your interest details on this page to be notified as soon as official ticket booking opens.',
    },
    {
      id: 'faq-included',
      question: 'What is included in registration?',
      answer:
        'Exact 2027 ticket tiers, meals, and included materials are currently pending client confirmation and will be published here prior to ticket release.',
      pendingConfirmation: true,
    },
    {
      id: 'faq-online',
      question: 'Can someone attend online?',
      answer:
        'Germany Career Summit is designed as an in-person live experience in Chennai. Whether any online or hybrid access will be offered for 2027 is pending client confirmation.',
      pendingConfirmation: true,
    },
    {
      id: 'faq-jobs-visas',
      question: 'Will the summit provide jobs or visas?',
      answer:
        'No. This is an education and strategy event. B2 Consultants does not guarantee job offers, salary outcomes, or visa approvals.',
    },
    {
      id: 'faq-contact',
      question: 'How can attendees contact the organiser?',
      answer:
        'You can reach B2 Consultants by email at info@b2consultants.de or via WhatsApp at +91 76959 73639 / +91 72049 11304.',
    },
  ] as FAQItem[],

  finalCta: {
    headline: 'Stop guessing your next step. Start building your strategy.',
    supportingText:
      'Join professionals who are serious about understanding the German job market and preparing for their next career move.',
    ctaLabel: 'Register Your Interest',
  },

  contact: {
    organiser: 'B2 Consultants',
    email: 'info@b2consultants.de',
    whatsappPrimary: '+91 76959 73639',
    whatsappPrimaryHref: 'https://wa.me/917695973639',
    whatsappSecondary: '+91 72049 11304',
    whatsappSecondaryHref: 'https://wa.me/917204911304',
    agency: {
      name: 'Future Mind Studio',
      url: 'https://futuremindstudio.com',
      phone: '9894389653',
      phoneHref: 'tel:+919894389653',
    },
    socialLinksPending: true,
  },

  legal: {
    privacyPolicyPending: true,
    termsPending: true,
    copyright: '© 2027 Germany Career Summit · Organised by B2 Consultants.',
  },
};
