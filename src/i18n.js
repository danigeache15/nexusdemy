import BRAND from "./brand";

const I18N = {
  en: {
    nav: {
      courses: "Levels",
      method: "Method",
      teachers: "Academy",
      pricing: "Program",
      blog: "Resources",
      faq: "FAQ",
      test: "Level test",
      cta: "Free class",
      students: "Student login",
    },
    hero: {
      eyebrow: "For B1+ students and young professionals · 100% online",
      title1: "You understand English.",
      title2: "Now speak it",
      title3: "without freezing.",
      sub: "Live online classes in groups of up to 5 students where you practise the conversations that matter: job interviews, introducing yourself, meeting people abroad. You speak from minute one and get feedback in every class. Your first class is free.",
      cta: "Book my free class",
      cta2: "Am I ready? · 3 min",
      stat1n: "Free",
      stat1l: "first live class, no card, no commitment",
      stat2n: "B1+",
      stat2l: "all the English you need to start",
      stat3n: "3 levels",
      stat3l: "from your first conversation to your job interview",
      coach: "DANIELA · COACH",
      you: "YOU",
      bubble1: "So, tell me about yourself.",
      bubble2: "I'm studying engineering, I tutor other students and I work part-time at a restaurant…",
      typing: "typing…",
      badgeTop: "B1+ → PRO",
      badgeSub: "from knowing to communicating",
      tag1: "You speak from minute one",
      tag2: "Real-life roleplays",
      tag3: "Feedback in every class"
    },
    marquee: ["ENGLISH MASTERY", "COMMUNICATION", "PUBLIC SPEAKING", "PERSONAL BRANDING", "NETWORKING", "LEADERSHIP"],
    statement: {
      text: "You don't need more grammar. You understand more than you think. What you need is practice saying it out loud, with someone who corrects you, until it comes out on its own. That's exactly what we do.",
      accents: ["grammar.", "out", "loud,", "own."]
    },
    world: {
      eyebrow: "Speak to the world",
      title1: "We help you communicate with",
      title2: "the whole world.",
      sub: "From a coffee in London to a job interview in New York — English connects you with people, places and opportunities everywhere you want to go.",
      greetings: ["Hello!", "Let's talk!", "Nice to meet you!", "Welcome!", "How are you?", "Cheers!", "G'day, mate!", "Let's go!", "Great to see you!"],
      alt: "Night panorama of London, Paris, Rome, Cairo, Dubai, Tokyo, Sydney, Rio de Janeiro and New York"
    },
    teachers: {
      eyebrow: "Why you still freeze",
      title: "Five reasons you understand English but can't speak it. We fix each one.",
      sub: "It isn't your level. It's that nobody trained you to use it. Each pillar of the program removes one of the blocks.",
      meet: "Meet the founder",
      list: [
        { name: "English Mastery", tag: "PILLAR", desc: "The block: you know the grammar but the words don't come out in time. The fix: short, repeated speaking drills on the phrases you actually need, until they feel natural to you." },
        { name: "Communication", tag: "PILLAR", desc: "The block: you go quiet because you're scared of making mistakes. The fix: a small, safe group where everyone is learning and every mistake gets corrected on the spot." },
        { name: "Public Speaking", tag: "PILLAR", desc: "The block: your mind goes blank when people look at you. The fix: you present in every level, with simple structures that keep you on track even when you're nervous." },
        { name: "Personal Branding", tag: "PILLAR", desc: "The block: you don't know how to talk about yourself without sounding unsure. The fix: we build your introduction, your story and your LinkedIn profile in English, word by word." },
        { name: "Networking & Leadership", tag: "PILLAR", desc: "The block: you don't know what to say after 'nice to meet you'. The fix: roleplays of real situations, from small talk to leading a meeting, so you've already lived them before they happen." }
      ]
    },
    courses: {
      eyebrow: "The learning journey",
      title: "Three levels.",
      title2: "From knowing to achieving.",
      facts: [
        { n: "4 months", l: "for the full program" },
        { n: "4 classes", l: "a week, Monday to Thursday" },
        { n: "45 min", l: "per class, 3 hours a week" },
        { n: "Max. 5", l: "students in each group" }
      ],
      list: [
        { code: "01", name: "Foundation", weeks: "Level 1 · 4 weeks", span: 4, color: "lime", desc: "You practise speaking without translating in your head. Daily-life and first-impression conversations, your introduction in English, and the confidence to speak without preparing everything first. “I can talk about who I am for 5 minutes without reading.”" },
        { code: "02", name: "Professional", weeks: "Level 2 · 6 weeks", span: 6, color: "orange", desc: "You sound like a professional. Presentations, networking, your personal brand, a practice job interview and a LinkedIn profile in English that opens doors. “I can present what I do and answer job interview questions in English.”" },
        { code: "03", name: "Opportunity", weeks: "Level 3 · 6 weeks", span: 6, color: "navy", desc: "You go after the opportunity. A TED-style talk, leading a short meeting, job interview simulations, professional introductions and your own action plan for the job, the trip or the international programme you want. “I can give a talk, lead a meeting and go after the opportunity I want.”" }
      ],
      tableHeads: ["Level", "Name", "Stage", "What you'll achieve"],
      cta: "Try it free",
      more: "See what you do in each level"
    },
    method: {
      eyebrow: "The learning method",
      title: "How you go from freezing to speaking.",
      sub: "The same four-step cycle in every class. You don't just learn English: you use it, get corrected, and use it again until it sticks.",
      steps: [
        { n: "01", t: "Learn", d: "A short, clear lesson on exactly what you need for the situation: the phrases, the structure, the words." },
        { n: "02", t: "Practice", d: "Most of the class is you speaking: live roleplays of real scenes, like meeting new people, travelling, serving customers and job interviews." },
        { n: "03", t: "Feedback", d: "You get specific, personal feedback in every class: what to keep, what to fix and how to say it better." },
        { n: "04", t: "Apply", d: "You take it outside the class: a real conversation, your LinkedIn, an interview. That is when confidence stops being an idea." }
      ]
    },
    test: {
      eyebrow: "Level test · 3 min",
      title: "Find out if you're ready.",
      sub: "Ten short questions, no email. Real situations from the program: introductions, interviews, LinkedIn and meetings.",
      facts: "10 questions · no email needed",
      start: "Start test",
      next: "Next",
      notSure: "I'm not sure",
      retry: "Try again",
      book: "Book my free class",
      lessons: "See the free mini lessons",
      write: "Write to us on WhatsApp",
      waHelp: "Hi! I took the quick test at Nexusdemy and I'd like to know how to prepare.",
      progress: "Question",
      result: "Your approximate result",
      correct: "correct",
      answers: "See the answers",
      note: "This is a quick guide, not an exam. You'll get your full level before Level 1.",
      // Easy to a little harder, and the last one is easy again so people finish well.
      questions: [
        // No "correct": it isn't scored. The result adds the reply that matches the answer.
        { q: "How do you feel when you have to speak English?", hint: "There's no wrong answer.", options: ["I freeze.", "I manage, but it's hard work.", "I enjoy it."],
          replies: [
            "You said you freeze. That changes with practice: say the same phrases out loud, again and again, until they come out on their own.",
            "You said it's hard work. It gets easier when you practise out loud and someone gives you feedback.",
            "You said you enjoy speaking. That helps a lot: keep doing it as much as you can."
          ] },
        { q: "At an event, someone asks: “What do you do?”", options: ["I'm fine, thanks. And you?", "I do it every day.", "I'm a nurse. And you?"], correct: 2 },
        { q: "I'm learning English because I want _____ in another country.", options: ["working", "to work", "work"], correct: 1 },
        { q: "You are starting a presentation. What do you say?", options: ["That's all. Thank you for listening.", "To finish, let me say one last thing.", "Today I'm going to talk about my project."], correct: 2 },
        { q: "In an interview: “What are your strengths?”", options: ["I'm good in solve problems.", "I'm good at solving problems.", "I'm good for solve problems."], correct: 1 },
        { q: "I _____ in sales for three years, and I still love it.", options: ["have worked", "work", "am working"], correct: 0 },
        { q: "On LinkedIn: “In my last job, I _____ a team of five people.”", options: ["lead", "led", "leading"], correct: 1 },
        { q: "I'm looking forward to _____ you at the event next week.", options: ["see", "saw", "seeing"], correct: 2 },
        { q: "If I _____ more time, I would practise every day.", options: ["have", "had", "would have"], correct: 1 },
        { q: "In a meeting, someone speaks very fast and you miss an idea. What do you say?", options: ["Sorry, could you say that again, please?", "Sorry, can you to repeat?", "What? I don't understand nothing."], correct: 0 }
      ],
      // min = lowest score (out of the 9 scored questions) for that result, highest first. ready: false points to the mini lessons instead of the free class.
      levels: [
        { min: 8, ready: true, name: "You're ready to go further", msg: "You have a strong base. Next step: use it to present, do interviews and lead meetings. Come and try it in a free class." },
        { min: 5, ready: true, name: "You're ready to start", msg: "You can already talk about yourself and your work. Next step: say it out loud without freezing. Come and try it in a free class." },
        { min: 0, ready: false, name: "You've started", msg: "Next step: practise introductions and everyday phrases with our free mini lessons. Then try again, or write to us and we'll tell you how to prepare." }
      ]
    },
    pricing: {
      title: "The Speak Up Program.",
      sub: "Live classes, five students at most, real conversations. Choose how much personal support you want.",
      level: "Prices for Level 1. You pay level by level, and every price is on the program page.",
      cta: "Book my free class",
      more: "See everything that's included",
      unit: "/ level",
      popular: "Most popular",
      packages: [
        { name: "Essential", price: 89, prices: [89, 125, 250], short: "Live group classes with feedback.",
          features: ["3 hours of live group classes per week: 4 classes of 45 minutes", "Maximum 5 students per group", "Group feedback"], without: ["No individual sessions in Levels 1 and 2"] },
        { name: "Plus", price: 129, prices: [129, 165, 290], highlight: true, short: "Group classes, plus one individual session and your own improvement plan.",
          features: ["3 hours of live group classes per week: 4 classes of 45 minutes", "Maximum 5 students per group", "1 individual 30-minute session at the beginning of the level", "Professional profile review", "Personal improvement plan"] },
        { name: "Premium", price: 179, prices: [179, 215, 340], short: "Group classes, plus two individual sessions and interview practice.",
          features: ["3 hours of live group classes per week: 4 classes of 45 minutes", "Maximum 5 students per group", "2 individual 30-minute sessions: one at the beginning and one at the end of the level", "Individual interview practice", "Additional personalized feedback"] }
      ],
      packageCta: "Start with a free class",
      guarantee: "Your first class is free. If it isn't for you, you don't pay anything."
    },
    program: {
      eyebrow: "Speak Up Program",
      title: "Four months. Three levels.",
      sub: "For B1+ students and young professionals who want to speak English at work, when they travel and with people from anywhere.",
      pathTitle: "How the four months work",
      includesTitle: "In the program",
      includes: [
        "You speak most of the time",
        "Roleplays of real situations: interviews, introductions, travel, networking",
        "Personal feedback in every class",
        "Your introduction and story in English, built with you",
        "Job interview simulations in Level 3",
        "Your action plan for the opportunity you want"
      ],
      packagesTitle: "Choose your package",
      packagesSub: "You pay level by level. The group classes are the same in all three packages. What changes is the individual support, listed here for Levels 1 and 2.",
      levelNames: ["Level 1", "Level 2", "Level 3"],
      level3: {
        title: "What you get in Level 3",
        list: [
          { name: "Essential", text: "Group classes, two individual sessions where your teacher evaluates you and gives you personal feedback, and the recording of your final talk with feedback." },
          { name: "Plus", text: "Everything in Essential, one extra practice session, and a written review of your CV and LinkedIn." },
          { name: "Premium", text: "Everything in Plus, a 45-minute mock interview for a real job you want, recorded and scored, and a follow-up session 30 days after the course." }
        ],
        note: "You can pay Level 3 Essential in two payments of US$125."
      }
    },
    faq: {
      eyebrow: "Before you start",
      title: "Questions people ask before their first class.",
      list: [
        { q: "What happens in the free class?", a: "It's a real live class with a small group, 5 students at most. You introduce yourself, take part in a roleplay and get feedback. At the end you'll know your level and whether the program is for you." },
        { q: "How long is the program and how many classes are there?", a: "The full program takes 4 months: Foundation lasts 4 weeks, Professional 6 weeks and Opportunity 6 weeks. You have 4 live classes a week, Monday to Thursday, and each one is 45 minutes. That's 3 hours a week." },
        { q: "How many students are in each group?", a: "5 at most, so you speak in every class and get feedback made for you." },
        { q: "What level do I need?", a: "B1 or above: you understand most things but find it hard to speak spontaneously. Not sure? Take the 3-minute level test." },
        { q: "I'm shy and scared of making mistakes. Is this for me?", a: "Yes. That's exactly who it's for. Groups are small, everyone is learning, and mistakes are how the class works: they get corrected kindly, on the spot." },
        { q: "Can I fit it around my classes and my job?", a: "Yes. It's 100% online and designed for students and young professionals who already have a full week: 45 minutes a day, Monday to Thursday, with Fridays free." },
        { q: "Why not just use an app?", a: "Apps teach you to recognise English. Speaking takes a real person listening to you and correcting you. That's the part apps can't give you, and the part we focus on." }
      ]
    },
    blog: {
      eyebrow: "Free resources",
      title: "Learn something, right now.",
      sub: "Mini lessons on English and professional communication. Free, no login.",
      practiceNote: "Reading helps. Speaking changes everything.",
      practiceSub: "Practise this live, with a teacher who corrects you. Your first class is free.",
      nextTitle: "Keep learning",
      back: "All mini lessons"
    },
    cta: {
      title: "Your first class is free.",
      sub: "Every month you wait is another interview, trip or conversation where you stay quiet. Book your free class now: one message on WhatsApp and we'll find a group for you.",
      btn: "Book my free class",
      btn2: "Ask a question on WhatsApp",
      waBook: "Hi! I'd like to book my free class at Nexusdemy.",
      waAsk: "Hi! I have a question about Nexusdemy."
    },
    founder: {
      eyebrow: "Founder",
      title: "The story behind the academy",
      name: BRAND.owner,
      role: `Founder · ${BRAND.name}`,
      card: "Founder & Coach",
      badge: "COACH",
      bio1: `${BRAND.owner} founded ${BRAND.name} with one clear mission: helping students and young professionals who already have the knowledge to communicate it in English with clarity and confidence.`,
      bio2: "The academy brings English, communication, public speaking, personal branding and networking together in a single journey, because knowing something isn't enough — you also need to know how to tell it.",
      linkedin: "Connect on LinkedIn"
    },
    testimonials: {
      title: "What it's like to learn with Daniela.",
      sub: "Words from people who have had Daniela as their English teacher.",
      invite: "Have you had Daniela as your English teacher? Your words help the next student take the first step.",
      formTitle: "Write your testimonial",
      name: "Your name",
      relation: "How do you know Daniela?",
      relationHint: "For example: English student in 2024",
      message: "What was it like to learn with Daniela?",
      messageHint: "What did you find hard before? What changed? What would you tell someone who is thinking about it?",
      consent: "I agree that my name and my words can be published on this website.",
      privacy: "How we use your data",
      send: "Send my testimonial",
      sending: "Sending…",
      note: "Daniela reads every testimonial before it appears here.",
      short: "Please write at least 20 characters.",
      thanksTitle: "Thank you!",
      thanks: "Your testimonial was sent. It will appear here once Daniela has read it.",
      error: "We couldn't send it. Your text is still here, so please try again in a moment."
    },
    students: {
      title: "Student area",
      sub: "Your class materials, week by week.",
      signIn: "Sign in",
      email: "Your email",
      send: "Send me a code",
      sending: "Sending…",
      codeTitle: "Check your email",
      sent: "If {email} is on our student list, you'll get a code from hello@nexusdemy.com in a minute. Can't see it? Look in your spam folder and mark it as \"not spam\".",
      code: "Your code",
      codeHint: "Write only the numbers from the email",
      enter: "Sign in",
      checking: "Checking…",
      otherEmail: "Use another email or send a new code",
      help: "Use the email you gave Daniela. Can't get in?",
      helpLink: "Write to us on WhatsApp",
      waHelp: "Hi! I'm a student and I can't get into the student area.",
      error: "Something went wrong. Please try again in a moment.",
      wait: "Please wait a minute before you try again.",
      badCode: "That code isn't right or it's too old. Check it, or ask for a new one.",
      loading: "Loading…",
      loadError: "We couldn't load your materials. Please refresh the page.",
      closedTitle: "You don't have an open level right now",
      closed: "Your materials appear here when Daniela opens your level.",
      signOut: "Sign out",
      level: "Level",
      levels: ["Foundation", "Professional", "Opportunity"],
      week: "Week",
      empty: "Your materials will appear here soon.",
      link: "Link",
      file: "File",
      fileError: "We couldn't open this file. Please try again in a moment."
    },
    footer: {
      tag: "You already have the knowledge. Learn how to communicate it.",
      navTitle: "Navigation",
      companyTitle: "Academy",
      // Notice that adverts for non-official courses must carry in Madrid. Keep the Spanish sentence word for word.
      notOfficial: "Nexusdemy courses don't lead to an official qualification.",
      notOfficialEs: "Enseñanzas que no conducen a la obtención de un título con valor oficial.",
      legalTitle: "Legal",
      about: "About us",
      testimonials: "Testimonials",
      careers: "Speak Up Program",
      contact: "Contact",
      press: "Resources",
      terms: "Terms",
      privacy: "Privacy",
      cookies: "Cookies",
      copy: `© 2026 ${BRAND.name}. All rights reserved.`,
      lang: `Founded by ${BRAND.owner}.`
    },
    book: {
      btn: "Book my free class",
      note: "First class free · no card · we reply on WhatsApp",
      barText: "Your first class is free",
      barBtn: "Book now"
    },
    chat: {
      title: "Got questions?",
      sub: "We'll get back to you soon",
      placeholder: "Type your question…",
      send: "Send",
      preset1: "How does the free class work?",
      preset2: "Can I study around my classes and job?",
      preset3: "What level do I need?",
      bot: `Hi! 👋 This is ${BRAND.name}. How can we help?`,
      reply: "Thanks! We'll reply soon. In the meantime, you can book your free class or take the 3-minute level test."
    }
  }
};

export default I18N;
