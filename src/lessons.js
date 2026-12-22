// Free mini lessons, shown on /resources and /resources/<slug>.
// To add one, copy a lesson and change it. The order here is the order on the page.
//
// Blocks for "body":
//   { h: "Heading" }                      { p: "Paragraph" }
//   { list: ["…"] }                       { steps: ["…"] }  (numbered)
//   { phrases: [["phrase", "when to use it"]] }
//   { swaps: [["instead of this", "say this"]] }
//   { example: "A model answer", label: "Example" }
// "practice" = questions with an answer the reader can open. "speak" = the task to do out loud.

const RAW = [
  {
    slug: "tell-me-about-yourself",
    tag: "Interviews",
    color: "orange",
    title: "'Tell me about yourself': the answer that actually works",
    summary: "Build a 60-second answer in three parts: now, before and next.",
    intro: "It's usually the first question, and it feels like the hardest. The good news: you already know the answer, and it's always the same question. You can prepare it once and use it for years.",
    body: [
      { h: "What they really want to know" },
      { p: "The interviewer is not asking for your life story. They want to know one thing: why are you a good person for this job? So you can leave out where you were born, your age and your family." },
      { h: "The structure: now, before, next" },
      { steps: [
        "Now: what you do today, in one or two sentences.",
        "Before: one experience that prepared you for this job, with a result.",
        "Next: why you want this job."
      ] },
      { p: "Three parts, about 60 seconds. If your mind goes blank, you only need to remember three words." },
      { label: "Example: a student with a part-time job", example: "I'm in my last year of industrial engineering, and I work part-time at a restaurant, where I organise the weekend shifts for eight people. Last year I also tutored first-year students in maths, and that taught me to explain difficult things in a simple way. Now I'm looking for my first job in operations, and I applied here because your team works on exactly that: making daily work run better." },
      { label: "Example: someone with experience", example: "I'm a web developer, and for the last three years I've worked on online shops. In my current job I rebuilt the payment page, and we received far fewer complaints from customers. Before that I worked in customer support, so I always think about the person on the other side. I'd like to join a team with international clients, and that's why this role caught my attention." },
      { h: "Phrases you can use" },
      { phrases: [
        ["I'm currently working as…", "Now: your job today"],
        ["I'm in my last year of…", "Now: if you study"],
        ["In my last role, I was responsible for…", "Before: your experience"],
        ["That taught me to…", "Before: what you learned"],
        ["What attracted me to this role is…", "Next: why this job"]
      ] },
      { h: "Three mistakes to avoid" },
      { swaps: [
        ["I have 24 years and I'm from Bogotá.", "I'm a graphic designer based in Bogotá."],
        ["I am working here since 2022.", "I've been working here since 2022."],
        ["I'm a very responsible and hard-working person.", "I organised an event for 200 people and stayed on budget."]
      ] },
      { p: "In English you are an age, you don't have it: 'I'm 24.' But you don't need to say your age in an interview. The last mistake matters most. Anyone can say 'I'm responsible'. A real example shows it." }
    ],
    practice: [
      { q: "Correct this sentence: 'I am studying here since three years.'", a: "I've been studying here for three years. We use 'for' with a period of time and 'since' with a starting point (since 2023)." },
      { q: "Is this now, before or next? 'I'd like to use my languages every day, and this role has clients in five countries.'", a: "Next. It explains why you want this job." },
      { q: "Make this stronger: 'I'm good with people.'", a: "Add a real example. For instance: 'In my last job, customers often asked for me by name.'" }
    ],
    speak: "Write one sentence for each part: now, before, next. Then record yourself for 60 seconds without reading. Listen once, change one thing, and record it again."
  },
  {
    slug: "open-a-presentation",
    tag: "Public Speaking",
    color: "lime",
    title: "5 phrases to open a presentation with confidence",
    summary: "The first 30 seconds are the hardest. Learn five ways to start them.",
    intro: "Most people are nervous at the start and calmer after a minute. So prepare the first minute better than anything else. With a strong first sentence ready, you don't have to think while your heart is beating fast.",
    body: [
      { h: "First, delete these openings" },
      { swaps: [
        ["Sorry for my English.", "Good morning, everyone. Thank you for being here."],
        ["I'm very nervous.", "(Breathe, smile and start.)"],
        ["Well, my presentation is about…", "Today I'm going to show you how…"]
      ] },
      { p: "When you apologise, people start looking for mistakes. They came to hear your idea, so give them the idea." },
      { h: "The five phrases" },
      { phrases: [
        ["Have you ever…?", "A question. It wakes people up and gives you two seconds to breathe. 'Have you ever waited 40 minutes for a bus?'"],
        ["Imagine that…", "A picture. It takes people to the situation. 'Imagine that it's your first day in a new country.'"],
        ["Last year, something happened that changed how I…", "A story. Keep it to three sentences."],
        ["Here's a number that surprised me:", "A fact. Say the number, then stop for two seconds."],
        ["By the end of this talk, you'll be able to…", "A promise. It works very well at work, where people want to know why they should listen."]
      ] },
      { h: "Put it together" },
      { steps: [
        "Opening phrase: get their attention.",
        "Who you are, in one sentence.",
        "What you'll talk about: 'I'll cover three things: first…, then…, and finally…'"
      ] },
      { label: "Example", example: "Have you ever thrown away food because you forgot it was in the fridge? I do it every week. I'm Laura, and I study environmental engineering. Today I'm going to show you how three small changes can save food and money at home. First, how we shop. Then, how we store food. And finally, how we cook it." },
      { h: "How to say it" },
      { list: [
        "Before you speak, look at people and count to two in your head.",
        "Say the first sentence slowly. It will feel too slow to you and normal to them.",
        "Pause after your question or your number. The silence works for you."
      ] }
    ],
    practice: [
      { q: "Which phrase would you use to present the results of your project to your boss?", a: "'By the end of this talk, you'll be able to…' or 'Here's a number that surprised me:' both work well. Busy people want the value first." },
      { q: "Complete it: 'First, I'll talk about the problem. ____, I'll show you our idea. And ____, I'll answer your questions.'", a: "Then / finally. 'After that' and 'lastly' are also correct." },
      { q: "Correct this sentence: 'I'm going to talk you about my project.'", a: "I'm going to talk to you about my project. Or: I'm going to tell you about my project." }
    ],
    speak: "Choose a topic you love and write the same opening in three ways: a question, a story and a promise. Say the three out loud, standing up. Keep the one that feels most like you."
  },
  {
    slug: "after-nice-to-meet-you",
    tag: "Networking",
    color: "navy",
    title: "What to say after 'Nice to meet you'",
    summary: "Keep a conversation going with one simple habit: answer, add, ask.",
    intro: "You say 'Nice to meet you'. They say 'Nice to meet you too'. And then, silence. This happens to people in every language. You don't need to be funny or brilliant. You need one habit and a few easy questions.",
    body: [
      { h: "The habit: answer, add, ask" },
      { steps: [
        "Answer the question.",
        "Add one small detail about you.",
        "Ask something back."
      ] },
      { swaps: [
        ["— What do you do? — I'm an accountant.", "— What do you do? — I'm an accountant, mostly for small restaurants, so I know where to eat! What about you?"]
      ] },
      { p: "The small detail is the secret. It gives the other person something to ask about." },
      { h: "Five questions that work almost anywhere" },
      { phrases: [
        ["What brings you here?", "At an event, a course or a trip"],
        ["How do you know Marta?", "At a party or a dinner"],
        ["What are you working on at the moment?", "At work. It's friendlier than 'What's your job?'"],
        ["How did you get into that?", "After they tell you what they do"],
        ["What do you like most about it?", "To go a little deeper"]
      ] },
      { h: "Show that you're listening" },
      { p: "In English, people expect small reactions while they talk. If you stay completely silent, they may think you're not interested." },
      { phrases: [
        ["Oh, really?", "Surprise or interest"],
        ["That sounds fun / hard / interesting.", "A reaction to their story"],
        ["Right, I see.", "You're following"],
        ["Same here!", "You have something in common"]
      ] },
      { h: "Leave politely" },
      { phrases: [
        ["It was great talking to you. I'm going to get a drink, but let's stay in touch.", "Friendly and clear"],
        ["I don't want to keep you. It was lovely to meet you.", "When the other person looks busy"],
        ["Are you on LinkedIn? I'd love to stay connected.", "At a professional event"]
      ] },
      { label: "Example", example: "— Hi, I'm Andrés. Nice to meet you.\n— Nice to meet you too. I'm Emma.\n— What brings you here, Emma?\n— My company sent me. I work in marketing for a travel app.\n— Oh, really? How did you get into that?\n— By accident, actually! I studied biology. What about you?\n— I'm finishing my degree in tourism, so I probably use your app every week!" }
    ],
    practice: [
      { q: "Use answer, add, ask: 'Where are you from?'", a: "One idea: 'I'm from Medellín, in Colombia. People call it the city of eternal spring. How about you, are you from here?'" },
      { q: "What's the difference between 'Nice to meet you' and 'Nice to see you'?", a: "'Nice to meet you' is for the first time. 'Nice to see you' is for someone you already know." },
      { q: "Correct this question: 'How did you knew about this event?'", a: "How did you know about this event? After 'did', the verb stays in its base form. 'How did you hear about this event?' is even more natural." }
    ],
    speak: "Say your answers to 'What do you do?', 'Where are you from?' and 'What brings you here?' out loud. Each one needs an answer, a detail and a question back."
  },
  {
    slug: "linkedin-profile-in-english",
    tag: "Personal Branding",
    color: "ink",
    title: "Your LinkedIn profile in English, step by step",
    summary: "Write your headline, your About section and your experience in one afternoon.",
    intro: "Your LinkedIn profile introduces you when you're not in the room. You don't need perfect English or ten years of experience. You need to be clear about what you do, who you help and where you're going.",
    body: [
      { h: "Step 1. Your headline" },
      { p: "It's the line under your name, and people see it in every search and comment. You have up to 220 characters. The easy formula: what you do + who or what you help + something specific." },
      { swaps: [
        ["Student at Universidad Nacional", "Industrial engineering student | I help small businesses organise their processes | Excel, Power BI"],
        ["Looking for opportunities", "Junior graphic designer | Branding for restaurants and cafés"],
        ["Hard-working professional", "Customer support specialist | English and Spanish | 3 years in tech companies"]
      ] },
      { h: "Step 2. Your About section" },
      { p: "You have up to 2,600 characters, but you can say a lot with much less. Write in the first person ('I', not 'she' or 'he') and use short paragraphs. The first two lines matter most, because people have to click to read the rest." },
      { steps: [
        "Start with what moves you or the problem you like to solve.",
        "Say what you do now and one result you're proud of.",
        "List three to five skills.",
        "End with what you're looking for and how to contact you."
      ] },
      { label: "Example", example: "I like it when complicated things become simple.\n\nI'm an administration graduate, and I work as an assistant in a logistics company. Last year I created a new file to track our deliveries, and now the whole team uses it every morning.\n\nI'm good at: organising information, Excel, writing to clients in English and Spanish, and staying calm on busy days.\n\nI'm looking for a role in operations with an international team. The best way to reach me is a message here." },
      { h: "Step 3. Your experience" },
      { p: "Don't copy your job description. Start each line with an action verb and, if you can, finish with a result." },
      { swaps: [
        ["I was in charge of the social media.", "Managed three social media accounts and doubled the number of weekly posts."],
        ["Helped with events.", "Organised five events for up to 80 people."],
        ["Attention to clients.", "Answered around 40 customer questions a day by phone and chat."]
      ] },
      { p: "Useful verbs: managed, organised, created, improved, trained, designed, solved, presented, translated, led. Only use numbers that are true. If you don't have one, describe what changed." },
      { h: "Step 4. The details people forget" },
      { list: [
        "Photo: your face, good light, a simple background. A phone is enough.",
        "Languages: add English with your real level.",
        "Link: change your profile address so it has your name and no numbers.",
        "Two languages: LinkedIn lets you add your profile in a second language, so you can keep Spanish and English."
      ] },
      { h: "Words that Spanish speakers often mix up" },
      { swaps: [
        ["I realised many projects.", "I carried out / completed many projects."],
        ["I made a career in Economics.", "I have a degree in Economics."],
        ["Actual job", "Current job"],
        ["I have experience in the attention of clients.", "I have experience in customer service."]
      ] }
    ],
    practice: [
      { q: "Improve this headline: 'Psychologist looking for job'.", a: "One idea: 'Psychologist | I help teams communicate better | Recruitment and training'. Say what you offer. LinkedIn has a separate setting to show that you're open to work." },
      { q: "Start with a verb: 'I was responsible for the training of new people.'", a: "Trained new team members. If you know how many, add it: 'Trained 12 new team members.'" },
      { q: "Correct this: 'I finished my career in 2024.'", a: "I graduated in 2024. 'I finished my career' sounds like you retired!" }
    ],
    speak: "Read your About section out loud. If a sentence is hard to say, it's too long, so cut it in two. Then introduce yourself with it as if you were in an interview."
  },
  {
    slug: "find-your-why",
    tag: "Communication",
    color: "lime",
    title: "Find your 'why' and explain it in three sentences",
    summary: "Use the Golden Circle to introduce yourself in a way people remember.",
    intro: "Most people introduce themselves with what they do. The people we remember tell us why they do it. The author Simon Sinek calls this the Golden Circle: start with why, then how, then what. It's also the first thing we do in the Speak Up Program.",
    body: [
      { h: "The three circles" },
      { phrases: [
        ["Why", "Your reason. What do you believe in? What do you want to change?"],
        ["How", "Your way. What do you do differently from others?"],
        ["What", "Your work or your studies. The part everybody already says."]
      ] },
      { h: "Hear the difference" },
      { swaps: [
        ["I'm a nurse. I work in a hospital and I'm studying English.", "I believe nobody should feel alone when they're sick. That's why I explain every step to my patients in simple words. I'm a nurse, and I'm learning English to work with patients from other countries."]
      ] },
      { p: "It's the same person and the same job. The second one makes you want to ask a question." },
      { h: "How to find your why" },
      { p: "Answer these questions in any language first. Two or three lines each are enough." },
      { list: [
        "When did you last feel proud of something you did? What was it?",
        "What problem do you notice that other people don't see?",
        "What do your friends ask you for help with?",
        "What would you like to be different in five years because of you?"
      ] },
      { h: "Build your three sentences" },
      { phrases: [
        ["I believe that…", "Why"],
        ["I've always wanted to…", "Why, if 'I believe' feels too big"],
        ["That's why I…", "How"],
        ["The way I do it is by…", "How"],
        ["Right now, I'm…", "What"]
      ] },
      { label: "Example", example: "I believe good ideas get lost because people are afraid to share them. That's why I help my classmates prepare their presentations before every exam. Right now, I'm studying law, and I want to defend people who can't explain their problem alone." }
    ],
    practice: [
      { q: "Is this why, how or what? 'I work for an online bank.'", a: "What. It's a fact about your job." },
      { q: "Is this why, how or what? 'I test every recipe with my grandmother before I sell it.'", a: "How. It shows what this person does differently." },
      { q: "Turn this into a why: 'I study tourism.'", a: "One idea: 'I believe travelling makes people less afraid of each other.' Yours will be different, and that's the point." }
    ],
    speak: "Write your three sentences and say them to someone you trust. Then ask: 'What do you remember?' If they remember your why, it works."
  },
  {
    slug: "false-friends-at-work",
    tag: "English Mastery",
    color: "orange",
    title: "9 false friends that confuse Spanish speakers at work",
    summary: "'Actually' is not 'actualmente'. Fix the mistakes that change your meaning.",
    intro: "Some English words look just like Spanish words but mean something else. They're called false friends. A grammar mistake is usually easy to understand. A false friend is more dangerous, because the sentence sounds correct and says something you didn't mean.",
    body: [
      { h: "The nine you need for work" },
      { phrases: [
        ["actually = en realidad", "For 'actualmente', say currently or right now. 'I'm currently working on two projects.'"],
        ["eventually = al final, con el tiempo", "For 'eventualmente', say possibly or occasionally. 'We'll eventually finish' means you will finish, but not soon."],
        ["assist = ayudar", "For 'asistir', say attend. 'I attended the meeting.'"],
        ["career = trayectoria profesional", "For 'carrera universitaria', say degree. 'I have a degree in Law.'"],
        ["compromise = acuerdo en el que ambos ceden", "For 'compromiso', say commitment. 'I have a strong commitment to my team.'"],
        ["pretend = fingir", "For 'pretender', say intend, plan or hope. 'I plan to apply next month.'"],
        ["realise = darse cuenta", "For 'realizar', say carry out, do or complete. 'We carried out a survey.'"],
        ["argument = discusión", "For 'argumento', say point or reason. 'That's a good point.'"],
        ["sensible = sensato", "For 'sensible', say sensitive. 'This is a sensitive topic.'"]
      ] },
      { p: "'Argument' can also mean 'a reason that supports an idea', especially in writing. In conversation, 'we had an argument' means you had a fight." },
      { h: "Why it matters" },
      { swaps: [
        ["I pretend to be a good leader.", "I hope to be a good leader."],
        ["Eventually I can work on Saturdays.", "I can work on Saturdays occasionally."],
        ["I couldn't assist to the meeting.", "I couldn't attend the meeting."]
      ] },
      { p: "Imagine the first one in a job interview. You wanted to show ambition, and you said that you're acting." },
      { h: "How to remember them" },
      { list: [
        "Learn the correct word in a full sentence about your own life.",
        "Write down the three that you use most and forget the others for now.",
        "When you notice one while you're speaking, just correct it: 'Sorry, I mean currently.' It sounds natural."
      ] }
    ],
    practice: [
      { q: "Choose: 'I'm ____ looking for a new job.' (actually / currently) You mean 'actualmente'.", a: "Currently. 'I'm actually looking for a new job' is also correct English, but it means 'en realidad'." },
      { q: "Correct this: 'Thank you for assisting to my presentation.'", a: "Thank you for attending my presentation. Or simply: 'Thank you for coming.'" },
      { q: "Your colleague says: 'We need to find a compromise.' What do they want?", a: "A middle solution, where each side gives up something." }
    ],
    speak: "Say three true sentences about yourself with currently, attend and degree. Record them and send them to yourself. Listen again tomorrow."
  },
  {
    slug: "when-you-dont-understand",
    tag: "Communication",
    color: "navy",
    title: "What to say when you don't understand or your mind goes blank",
    summary: "Ten phrases that save the conversation and give you time to think.",
    intro: "Everyone misses a word or forgets one, even in their first language. Confident speakers do it too. The difference is that they have a phrase ready. Learn a few of these and that moment stops being scary.",
    body: [
      { h: "When you didn't understand" },
      { p: "Try not to say only 'What?' or 'Repeat, please'. Also, don't say 'yes' if you didn't understand. Ask for what you need." },
      { phrases: [
        ["Sorry, could you say that again?", "You didn't hear it"],
        ["Could you speak a little more slowly, please?", "It was too fast"],
        ["What do you mean by 'deadline'?", "You heard the word but don't know it"],
        ["So, you mean that…?", "To check that you understood. This one sounds very professional."],
        ["I got the first part, but could you explain the last part again?", "You only missed something"]
      ] },
      { h: "When you need time to think" },
      { phrases: [
        ["That's a good question. Let me think for a second.", "Interviews and presentations"],
        ["Let me put it another way.", "Your sentence got lost, so start again"],
        ["Where was I? Oh yes…", "You forgot what you were saying"]
      ] },
      { h: "When you can't find the word" },
      { p: "Don't stop and don't switch to Spanish. Describe it." },
      { phrases: [
        ["It's a thing you use to…", "An object. 'It's a thing you use to open bottles.'"],
        ["It's like…, but…", "Compare. 'It's like a meeting, but shorter.'"]
      ] },
      { label: "Example: a job interview", example: "— How do you handle conflicting priorities?\n— Sorry, what do you mean by 'conflicting priorities'?\n— When you have two urgent tasks at the same time.\n— Ah, I see. That's a good question. Let me think for a second… Last month, for example, I had two reports for the same day. I talked to my manager, and we decided which one was more important." },
      { p: "Look at what happened. This person didn't know a word, asked, took time to think, and gave a good answer. The interviewer saw someone who communicates well." }
    ],
    practice: [
      { q: "A client speaks very fast on the phone. What do you say?", a: "'Could you speak a little more slowly, please?' You can add: 'I want to make sure I get everything right.'" },
      { q: "You forgot the word 'corkscrew'. Describe it.", a: "'It's a thing you use to open a bottle of wine.'" },
      { q: "Correct this: 'Can you repeat me the question?'", a: "Can you repeat the question? 'Repeat' doesn't need 'me'." }
    ],
    speak: "Choose five objects in your room and describe them without saying their names. Take 15 seconds for each one, and don't stop."
  },
  {
    slug: "use-your-voice",
    tag: "Public Speaking",
    color: "orange",
    title: "Sound more confident without losing your accent",
    summary: "Three things to change in your voice today: stress, pauses and endings.",
    intro: "Your accent is part of you, and it's not the problem. When people don't follow us, the reason is often the rhythm: we go too fast, we don't stop, and every word sounds the same. You can work on all three this week.",
    body: [
      { h: "1. Stress the important words" },
      { p: "In Spanish, each syllable takes more or less the same time. In English, the important words are longer and stronger, and the small words are quick. Say the words in capitals a little longer:" },
      { list: [
        "I WORK with SMALL BUSINESSES.",
        "We FINISHED the project in THREE WEEKS.",
        "I'm LOOKING for a job in MARKETING."
      ] },
      { p: "You can also change the meaning. 'I didn't say THAT' is different from 'I didn't SAY that'." },
      { h: "2. Pause instead of saying 'ehh'" },
      { p: "Pauses feel long to you and normal to everyone else. Put one after each idea. The line / means one second of silence:" },
      { example: "Good morning, everyone. / My name is Carlos. / Today I want to talk about one problem / that we all have at work: / too many meetings.", label: "Read it out loud" },
      { h: "3. Finish your sentences going down" },
      { p: "When the voice goes up at the end, a fact sounds like a question. Compare 'I'm an architect?' with 'I'm an architect.' For facts, your name and your main idea, let your voice go down." },
      { h: "Sounds that need attention" },
      { list: [
        "Words that start with s + consonant: say 'Spain', not 'Espain'. Start with a long 'sss': sss-pain, sss-tudent, sss-peak.",
        "Endings: worked, asked and finished don't have an extra syllable. Say 'workt', 'askt', 'finisht'.",
        "Long and short vowels: 'live' and 'leave', 'ship' and 'sheep'. The short one is relaxed, and the long one has a small smile."
      ] },
      { h: "A 5-minute routine" },
      { steps: [
        "Choose a one-minute video of a speaker you like.",
        "Listen to one sentence and stop the video.",
        "Repeat it with the same rhythm. Copy the music, not only the words.",
        "Do five sentences, and record the last one."
      ] }
    ],
    practice: [
      { q: "Which words would you stress? 'I have five years of experience in sales.'", a: "FIVE YEARS, EXPERIENCE and SALES. They carry the information." },
      { q: "How many syllables does 'finished' have?", a: "Two: fin-isht. The '-ed' only adds a syllable after t or d, as in 'started' and 'needed'." },
      { q: "Your voice goes up at the end of 'My name is Sofía'. What does it sound like?", a: "Like a question, as if you weren't sure. Let it go down." }
    ],
    speak: "Record yourself introducing yourself as you normally do. Then do it again with one pause after every sentence and a voice that goes down at the end. Listen to both."
  },
  {
    slug: "disagree-politely",
    tag: "Leadership",
    color: "lime",
    title: "How to disagree politely in a meeting",
    summary: "Say what you think without sounding rude and without staying quiet.",
    intro: "You're in a meeting, and you don't agree. In your language you'd know exactly how to say it. In English you're afraid of sounding rude, so you say nothing. Here's a simple way to share your opinion and keep a good relationship.",
    body: [
      { h: "The structure: recognise, add, suggest" },
      { steps: [
        "Recognise something true or useful in their idea.",
        "Add your concern, with a reason.",
        "Suggest another option or ask a question."
      ] },
      { swaps: [
        ["No, that's a bad idea.", "I like that it's fast. My concern is the cost. Could we test it with one client first?"],
        ["You are wrong.", "I see it a little differently."],
        ["I am not agree.", "I'm not sure I agree."]
      ] },
      { p: "The third one is a very common mistake. In English, 'agree' is a verb: I agree, I don't agree, I disagree." },
      { h: "Phrases from soft to strong" },
      { phrases: [
        ["I wonder if…", "Very soft. 'I wonder if we have enough time.'"],
        ["I see your point, but…", "Soft and clear"],
        ["I'm not sure that would work, because…", "Clear. Always give the reason."],
        ["I see it differently.", "Direct and still polite"],
        ["I have to disagree on this one.", "Strong. Save it for what really matters."]
      ] },
      { h: "How to enter the conversation" },
      { p: "Sometimes the hardest part is getting a turn to speak." },
      { phrases: [
        ["Can I add something here?", "To start speaking"],
        ["Going back to what Ana said…", "To return to an idea"],
        ["Sorry, I'd like to finish my point.", "If someone interrupts you"]
      ] },
      { label: "Example", example: "— I think we should launch in January.\n— I see your point, and January would be great for sales. My concern is that the page isn't ready, and we only have two weeks. Could we launch a small version in January and the full one in February?\n— Hmm, that could work." },
      { h: "Remember" },
      { list: [
        "Disagree with the idea, never with the person: 'this plan', not 'you'.",
        "One reason is enough. Too many reasons sound like an excuse.",
        "When you agree, say it too: 'That's a great point.' Your 'no' will have more value."
      ] }
    ],
    practice: [
      { q: "Correct this: 'I'm agree with you.'", a: "I agree with you." },
      { q: "Make this polite: 'It's impossible to finish by Friday.'", a: "One idea: 'I'm not sure we can finish by Friday, because we're still waiting for the data. Could we deliver it on Monday?'" },
      { q: "Someone interrupts you. What do you say?", a: "'Sorry, I'd like to finish my point.' Say it calmly, and continue." }
    ],
    speak: "Someone says: 'All classes should be online.' Disagree out loud in 30 seconds: recognise, add, suggest. Then defend the opposite opinion."
  },
  {
    slug: "lead-a-short-meeting",
    tag: "Leadership",
    color: "navy",
    title: "How to lead a 15-minute meeting in English",
    summary: "A simple script to open, guide and close a meeting.",
    intro: "Leading a meeting in English sounds like something for people with perfect English. In fact, whoever leads uses the same phrases every time, so it can be easier than just participating. Learn the script once and change the topic.",
    body: [
      { h: "Before: three lines are enough" },
      { p: "Send a short message before the meeting. People arrive prepared, and you arrive calmer." },
      { label: "Example message", example: "Hi all, we're meeting tomorrow at 10:00 for 15 minutes.\nGoal: choose the date of the workshop.\nPlease bring: two dates that work for you." },
      { h: "Open: 2 minutes" },
      { phrases: [
        ["Thanks for joining, everyone. Let's get started.", "To start on time"],
        ["The goal today is to…", "One goal. If you have three, you need three meetings."],
        ["We have 15 minutes, so let's keep it short.", "To set the rhythm"]
      ] },
      { h: "Guide: 10 minutes" },
      { phrases: [
        ["Pedro, would you like to start?", "To invite someone to speak"],
        ["Lucía, what do you think?", "To include a quiet person"],
        ["That's important. Can we talk about it after the meeting?", "When someone changes the topic"],
        ["Let me check that I understood. You're saying that…", "To avoid confusion"],
        ["We have five minutes left.", "To watch the time"]
      ] },
      { h: "Close: 3 minutes" },
      { p: "This is the most important part. If nobody knows what to do next, the meeting didn't work. Say who does what, and when." },
      { phrases: [
        ["So, to sum up, we decided to…", "The decision"],
        ["Pedro will call the hotel by Friday.", "Who, what, when"],
        ["Is there anything I missed?", "A last check"],
        ["Thanks for your time, everyone.", "The end"]
      ] },
      { label: "Example closing", example: "So, to sum up, we decided to do the workshop on 14 March. Pedro will book the room by Friday, and Lucía will write the invitation by Monday. Is there anything I missed? Great. Thanks for your time, everyone." },
      { h: "Watch out for 'by' and 'until'" },
      { swaps: [
        ["Please send it until Friday.", "Please send it by Friday."]
      ] },
      { p: "'By Friday' means Friday or before. 'Until Friday' is for something that continues: 'I'm on holiday until Friday.'" }
    ],
    practice: [
      { q: "Two people are talking about something that isn't on the agenda. What do you say?", a: "'That's important. Can we talk about it after the meeting?'" },
      { q: "By or until? 'I'll finish the report ____ Wednesday.'", a: "By. It's a deadline." },
      { q: "What three things does every task need at the end of a meeting?", a: "Who, what and when." }
    ],
    speak: "Imagine a meeting to plan a birthday party or a trip with friends. Lead it alone out loud for three minutes: open, invite two people to speak, and close with who, what and when."
  }
];

// Reading time from the real text: about 130 words a minute, a comfortable speed for a learner.
const words = (x) => (typeof x === "string" ? x.split(/\s+/).length : x && typeof x === "object" ? Object.values(x).reduce((n, v) => n + words(v), 0) : 0);
export const minutes = (l) => Math.max(1, Math.round(words([l.intro, l.body, l.practice, l.speak]) / 130));

// Straight quotes in the text above become curly ones on the page.
const curl = (x) => {
  if (typeof x === "string") return x.replace(/(^|[\s(—])'/g, "$1‘").replace(/'/g, "’");
  if (Array.isArray(x)) return x.map(curl);
  if (x && typeof x === "object") return Object.fromEntries(Object.entries(x).map(([k, v]) => [k, curl(v)]));
  return x;
};
const LESSONS = curl(RAW);

export default LESSONS;
