// Complete data for the application
const appData = {
    language: 'en',
    tenses: [],
    verbRules: [],
    passiveRules: [],
    practiceQuestions: []
};

// Initialize all data
function initializeData() {
    // Tense Data
    appData.tenses = [
        {
            id: 1,
            name: "Present Simple",
            bengaliName: "বর্তমান সাধারণ কাল",
            category: "present",
            color: "#4361ee",
            structure: "Subject + V1/V1+s/es + Object",
            passiveStructure: "Object + am/is/are + V3 + by + Subject",
            usage: [
                {en: "Habitual actions or daily routines", bn: "অভ্যাসগত কাজ বা দৈনন্দিন রুটিন"},
                {en: "Universal truths or scientific facts", bn: "সার্বজনীন সত্য বা বৈজ্ঞানিক তথ্য"},
                {en: "Fixed timetables or schedules", bn: "স্থির সময়সূচী"}
            ],
            examples: [
                {en: "I play cricket every day.", bn: "আমি প্রতিদিন ক্রিকেট খেলি।"},
                {en: "The sun rises in the east.", bn: "সূর্য পূর্ব দিকে উদিত হয়।"},
                {en: "She teaches English.", bn: "সে ইংরেজি পড়ায়।"}
            ],
            passiveExamples: [
                {en: "Active: He writes a letter.", bn: "কর্তৃবাচ্য: সে একটি চিঠি লেখে।"},
                {en: "Passive: A letter is written by him.", bn: "কর্মবাচ্য: একটি চিঠি তার দ্বারা লেখা হয়।"}
            ],
            notes: [
                {en: "Add 's' or 'es' with 3rd person singular (he, she, it)", bn: "তৃতীয় পুরুষ একবচনে (he, she, it) 's' বা 'es' যোগ করুন"},
                {en: "Common mistake: Forgetting 's' with he/she/it", bn: "সাধারণ ভুল: he/she/it এর সাথে 's' ভুলে যাওয়া"}
            ]
        },
        {
            id: 2,
            name: "Present Continuous",
            bengaliName: "বর্তমান চলমান কাল",
            category: "present",
            color: "#4895ef",
            structure: "Subject + am/is/are + V1 + ing + Object",
            passiveStructure: "Object + am/is/are + being + V3 + by + Subject",
            usage: [
                {en: "Actions happening now", bn: "এখন ঘটমান কাজ"},
                {en: "Temporary situations", bn: "অস্থায়ী অবস্থা"},
                {en: "Future arrangements", bn: "ভবিষ্যতের ব্যবস্থা"}
            ],
            examples: [
                {en: "I am reading a book now.", bn: "আমি এখন একটি বই পড়ছি।"},
                {en: "They are playing football.", bn: "তারা ফুটবল খেলছে।"},
                {en: "She is coming tomorrow.", bn: "সে আগামীকাল আসছে।"}
            ],
            passiveExamples: [
                {en: "Active: He is writing a letter.", bn: "কর্তৃবাচ্য: সে একটি চিঠি লিখছে।"},
                {en: "Passive: A letter is being written by him.", bn: "কর্মবাচ্য: একটি চিঠি তার দ্বারা লেখা হচ্ছে।"}
            ],
            notes: [
                {en: "Some verbs are not used in continuous form", bn: "কিছু ক্রিয়া continuous form এ ব্যবহার করা হয় না"},
                {en: "Don't use for future without time expression", bn: "সময়ের উল্লেখ ছাড়া ভবিষ্যতের জন্য ব্যবহার করবেন না"}
            ]
        },
        {
            id: 3,
            name: "Present Perfect",
            bengaliName: "বর্তমান পূর্ণ কাল",
            category: "present",
            color: "#4cc9f0",
            structure: "Subject + have/has + V3 + Object",
            passiveStructure: "Object + have/has + been + V3 + by + Subject",
            usage: [
                {en: "Completed action with present result", bn: "বর্তমান ফলাফলসহ সম্পন্ন কাজ"},
                {en: "Life experiences", bn: "জীবনের অভিজ্ঞতা"},
                {en: "Actions started in past and continue", bn: "অতীতে শুরু হয়ে বর্তমান পর্যন্ত চলমান কাজ"}
            ],
            examples: [
                {en: "I have finished my work.", bn: "আমি আমার কাজ শেষ করেছি।"},
                {en: "She has visited Dhaka three times.", bn: "সে তিনবার ঢাকা ভ্রমণ করেছে।"},
                {en: "We have lived here for ten years.", bn: "আমরা দশ বছর ধরে এখানে বাস করছি।"}
            ],
            passiveExamples: [
                {en: "Active: He has written a letter.", bn: "কর্তৃবাচ্য: সে একটি চিঠি লিখেছে।"},
                {en: "Passive: A letter has been written by him.", bn: "কর্মবাচ্য: একটি চিঠি তার দ্বারা লেখা হয়েছে।"}
            ],
            notes: [
                {en: "Often confused with Simple Past", bn: "প্রায়ই Simple Past এর সাথে গুলিয়ে যায়"},
                {en: "Use when time is not specified", bn: "সময় নির্দিষ্ট না থাকলে ব্যবহার করুন"}
            ]
        },
        {
            id: 4,
            name: "Present Perfect Continuous",
            bengaliName: "বর্তমান পূর্ণ চলমান কাল",
            category: "present",
            color: "#06d6a0",
            structure: "Subject + have/has + been + V1 + ing + Object",
            passiveStructure: "No common passive form",
            usage: [
                {en: "Actions started in past and still continuing", bn: "অতীতে শুরু হয়ে এখনও চলমান কাজ"},
                {en: "Emphasizes duration of action", bn: "কাজের সময়কালের উপর জোর দেয়"}
            ],
            examples: [
                {en: "I have been studying for three hours.", bn: "আমি তিন ঘন্টা ধরে পড়াশোনা করছি।"},
                {en: "She has been working here since 2010.", bn: "সে ২০১০ সাল থেকে এখানে কাজ করছে।"}
            ],
            passiveExamples: [
                {en: "Not commonly used in passive", bn: "কর্মবাচ্যে সাধারণত ব্যবহৃত হয় না"}
            ],
            notes: [
                {en: "Cannot be used with non-action verbs", bn: "Non-action verbs এর সাথে ব্যবহার করা যায় না"},
                {en: "Focus on duration (use with for/since)", bn: "সময়কালের উপর ফোকাস (for/since এর সাথে ব্যবহার)"}
            ]
        },
        {
            id: 5,
            name: "Past Simple",
            bengaliName: "অতীত সাধারণ কাল",
            category: "past",
            color: "#f72585",
            structure: "Subject + V2 + Object",
            passiveStructure: "Object + was/were + V3 + by + Subject",
            usage: [
                {en: "Completed actions in the past", bn: "অতীতে সম্পন্ন কাজ"},
                {en: "Past habits or states", bn: "অতীতের অভ্যাস বা অবস্থা"},
                {en: "With specific past time", bn: "নির্দিষ্ট অতীত সময়ের সাথে"}
            ],
            examples: [
                {en: "I went to school yesterday.", bn: "আমি গতকাল স্কুলে গিয়েছিলাম।"},
                {en: "She lived in Chittagong for five years.", bn: "সে পাঁচ বছর চট্টগ্রামে বাস করেছিল।"}
            ],
            passiveExamples: [
                {en: "Active: He wrote a letter.", bn: "কর্তৃবাচ্য: সে একটি চিঠি লিখেছিল।"},
                {en: "Passive: A letter was written by him.", bn: "কর্মবাচ্য: একটি চিঠি তার দ্বারা লেখা হয়েছিল।"}
            ],
            notes: [
                {en: "Regular verbs add 'ed', irregular verbs change", bn: "নিয়মিত ক্রিয়ায় 'ed' যোগ হয়, অনিয়মিত ক্রিয়ার রূপ পরিবর্তন হয়"},
                {en: "Common mistake: Using without time expression", bn: "সাধারণ ভুল: সময়ের উল্লেখ ছাড়া ব্যবহার"}
            ]
        },
        {
            id: 6,
            name: "Past Continuous",
            bengaliName: "অতীত চলমান কাল",
            category: "past",
            color: "#b5179e",
            structure: "Subject + was/were + V1 + ing + Object",
            passiveStructure: "Object + was/were + being + V3 + by + Subject",
            usage: [
                {en: "Action in progress at specific past time", bn: "অতীতের নির্দিষ্ট সময়ে চলমান কাজ"},
                {en: "Interrupted action in the past", bn: "অতীতে বাধাপ্রাপ্ত কাজ"},
                {en: "Two parallel actions in the past", bn: "অতীতে দুটি সমান্তরাল কাজ"}
            ],
            examples: [
                {en: "I was watching TV at 9 PM yesterday.", bn: "আমি গতকাল রাত ৯টায় টিভি দেখছিলাম।"},
                {en: "She was cooking when I called her.", bn: "আমি যখন তাকে ফোন করলাম, সে রান্না করছিল।"}
            ],
            passiveExamples: [
                {en: "Active: He was writing a letter.", bn: "কর্তৃবাচ্য: সে একটি চিঠি লিখছিল।"},
                {en: "Passive: A letter was being written by him.", bn: "কর্মবাচ্য: একটি চিঠি তার দ্বারা লেখা হচ্ছিল।"}
            ],
            notes: [
                {en: "Often used with 'when' and 'while'", bn: "প্রায়ই 'when' এবং 'while' এর সাথে ব্যবহৃত"},
                {en: "Common mistake: Using for single completed actions", bn: "সাধারণ ভুল: একক সম্পন্ন কাজের জন্য ব্যবহার"}
            ]
        },
        {
            id: 7,
            name: "Past Perfect",
            bengaliName: "অতীত পূর্ণ কাল",
            category: "past",
            color: "#7209b7",
            structure: "Subject + had + V3 + Object",
            passiveStructure: "Object + had + been + V3 + by + Subject",
            usage: [
                {en: "Action completed before another past action", bn: "অন্য একটি অতীত কাজের আগে সম্পন্ন কাজ"},
                {en: "In reported speech", bn: "পরোক্ষ উক্তিতে"},
                {en: "In third conditional sentences", bn: "তৃতীয় শর্তাধীন বাক্যে"}
            ],
            examples: [
                {en: "I had finished my work before she arrived.", bn: "সে আসার আগে আমি আমার কাজ শেষ করেছিলাম।"},
                {en: "He said that he had seen the movie.", bn: "সে বলেছিল যে সে সিনেমাটি দেখেছিল।"}
            ],
            passiveExamples: [
                {en: "Active: He had written a letter.", bn: "কর্তৃবাচ্য: সে একটি চিঠি লিখেছিল।"},
                {en: "Passive: A letter had been written by him.", bn: "কর্মবাচ্য: একটি চিঠি তার দ্বারা লেখা হয়েছিল।"}
            ],
            notes: [
                {en: "Shows which past action happened first", bn: "কোন অতীত কাজটি প্রথমে ঘটেছিল তা দেখায়"},
                {en: "Common mistake: Using when Simple Past is enough", bn: "সাধারণ ভুল: Simple Past যথেষ্ট থাকলে ব্যবহার"}
            ]
        },
        {
            id: 8,
            name: "Past Perfect Continuous",
            bengaliName: "অতীত পূর্ণ চলমান কাল",
            category: "past",
            color: "#560bad",
            structure: "Subject + had + been + V1 + ing + Object",
            passiveStructure: "No passive form commonly used",
            usage: [
                {en: "Action continuing up to another past action", bn: "অন্য একটি অতীত কাজ পর্যন্ত চলমান থাকা কাজ"},
                {en: "Emphasizes duration before another past action", bn: "অন্য একটি অতীত কাজের আগে সময়কালের উপর জোর দেয়"}
            ],
            examples: [
                {en: "I had been waiting for two hours when she arrived.", bn: "সে যখন এল, আমি দুই ঘন্টা ধরে অপেক্ষা করছিলাম।"},
                {en: "He was tired because he had been working all day.", bn: "সে ক্লান্ত ছিল কারণ সে সারা দিন ধরে কাজ করছিল।"}
            ],
            passiveExamples: [
                {en: "Not commonly used in passive", bn: "কর্মবাচ্যে সাধারণত ব্যবহৃত হয় না"}
            ],
            notes: [
                {en: "Similar to Past Perfect but emphasizes continuous", bn: "Past Perfect এর মতো কিন্তু চলমান প্রকৃতির উপর জোর দেয়"},
                {en: "Not common in everyday conversation", bn: "দৈনন্দিন কথোপকথনে সাধারণ নয়"}
            ]
        },
        {
            id: 9,
            name: "Future Simple",
            bengaliName: "ভবিষ্যৎ সাধারণ কাল",
            category: "future",
            color: "#f8961e",
            structure: "Subject + will/shall + V1 + Object",
            passiveStructure: "Object + will/shall + be + V3 + by + Subject",
            usage: [
                {en: "Spontaneous decisions", bn: "স্বতঃস্ফূর্ত সিদ্ধান্ত"},
                {en: "Predictions about future", bn: "ভবিষ্যত সম্পর্কে ভবিষ্যদ্বাণী"},
                {en: "Promises, offers, requests", bn: "প্রতিশ্রুতি, অফার, অনুরোধ"}
            ],
            examples: [
                {en: "I will call you tomorrow.", bn: "আমি আপনাকে আগামীকাল ফোন করব।"},
                {en: "It will rain tomorrow.", bn: "আগামীকাল বৃষ্টি হবে।"}
            ],
            passiveExamples: [
                {en: "Active: He will write a letter.", bn: "কর্তৃবাচ্য: সে একটি চিঠি লিখবে।"},
                {en: "Passive: A letter will be written by him.", bn: "কর্মবাচ্য: একটি চিঠি তার দ্বারা লেখা হবে।"}
            ],
            notes: [
                {en: "In modern English, 'will' is used for all persons", bn: "আধুনিক ইংরেজিতে সব ব্যক্তির জন্য 'will' ব্যবহৃত হয়"},
                {en: "'Shall' is more formal", bn: "'Shall' আরও আনুষ্ঠানিক"}
            ]
        },
        {
            id: 10,
            name: "Future Continuous",
            bengaliName: "ভবিষ্যৎ চলমান কাল",
            category: "future",
            color: "#f9c74f",
            structure: "Subject + will be + V1 + ing + Object",
            passiveStructure: "Object + will be + being + V3 + by + Subject",
            usage: [
                {en: "Action in progress at specific future time", bn: "ভবিষ্যতের নির্দিষ্ট সময়ে চলমান কাজ"},
                {en: "Future arrangements", bn: "ভবিষ্যতের ব্যবস্থা"},
                {en: "Polite inquiries about future plans", bn: "ভবিষ্যতের পরিকল্পনা সম্পর্কে ভদ্র জিজ্ঞাসা"}
            ],
            examples: [
                {en: "I will be studying at 9 PM tomorrow.", bn: "আমি আগামীকাল রাত ৯টায় পড়াশোনা করব।"},
                {en: "Will you be coming to the meeting?", bn: "আপনি কি মিটিংয়ে আসবেন?"}
            ],
            passiveExamples: [
                {en: "Active: He will be writing a letter.", bn: "কর্তৃবাচ্য: সে একটি চিঠি লিখবে।"},
                {en: "Passive: A letter will be being written by him.", bn: "কর্মবাচ্য: একটি চিঠি তার দ্বারা লেখা হবে।"}
            ],
            notes: [
                {en: "Passive form is rarely used", bn: "কর্মবাচ্য রূপ খুব কম ব্যবহৃত হয়"},
                {en: "Common mistake: Using for simple future facts", bn: "সাধারণ ভুল: সাধারণ ভবিষ্যতের তথ্যের জন্য ব্যবহার"}
            ]
        },
        {
            id: 11,
            name: "Future Perfect",
            bengaliName: "ভবিষ্যৎ পূর্ণ কাল",
            category: "future",
            color: "#90be6d",
            structure: "Subject + will have + V3 + Object",
            passiveStructure: "Object + will have + been + V3 + by + Subject",
            usage: [
                {en: "Action completed before specific future time", bn: "ভবিষ্যতের নির্দিষ্ট সময়ের আগে সম্পন্ন হবে এমন কাজ"},
                {en: "Action completed before another future action", bn: "অন্য একটি ভবিষ্যত কাজের আগে সম্পন্ন হবে এমন কাজ"}
            ],
            examples: [
                {en: "I will have finished my project by next Friday.", bn: "আমি আগামী শুক্রবারের মধ্যে আমার প্রকল্প শেষ করব।"},
                {en: "They will have arrived by the time we get there.", bn: "আমরা সেখানে পৌঁছানোর সময় তারা এসে পৌঁছাবে।"}
            ],
            passiveExamples: [
                {en: "Active: He will have written a letter.", bn: "কর্তৃবাচ্য: সে একটি চিঠি লিখবে।"},
                {en: "Passive: A letter will have been written by him.", bn: "কর্মবাচ্য: একটি চিঠি তার দ্বারা লেখা হবে।"}
            ],
            notes: [
                {en: "Advanced tense, important for formal writing", bn: "উন্নত কাল, আনুষ্ঠানিক লেখার জন্য গুরুত্বপূর্ণ"},
                {en: "Not commonly used in casual conversation", bn: "সাধারণ কথোপকথনে কম ব্যবহৃত"}
            ]
        },
        {
            id: 12,
            name: "Future Perfect Continuous",
            bengaliName: "ভবিষ্যৎ পূর্ণ চলমান কাল",
            category: "future",
            color: "#43aa8b",
            structure: "Subject + will have been + V1 + ing + Object",
            passiveStructure: "No passive form commonly used",
            usage: [
                {en: "Action continuing up to specific future time", bn: "ভবিষ্যতের নির্দিষ্ট সময় পর্যন্ত চলমান থাকবে এমন কাজ"},
                {en: "Emphasizes duration up to future point", bn: "একটি ভবিষ্যত বিন্দু পর্যন্ত সময়কালের উপর জোর দেয়"}
            ],
            examples: [
                {en: "By next month, I will have been working here for five years.", bn: "আগামী মাসে, আমি পাঁচ বছর ধরে এখানে কাজ করব।"},
                {en: "They will have been traveling for 24 hours when they arrive.", bn: "তারা পৌঁছানোর সময় 24 ঘন্টা ধরে ভ্রমণ করবে।"}
            ],
            passiveExamples: [
                {en: "Not commonly used in passive", bn: "কর্মবাচ্যে সাধারণত ব্যবহৃত হয় না"}
            ],
            notes: [
                {en: "Most advanced future tense", bn: "সবচেয়ে উন্নত ভবিষ্যত কাল"},
                {en: "Rarely used in casual conversation", bn: "সাধারণ কথোপকথনে খুব কম ব্যবহৃত"}
            ]
        }
    ];

    // Verb Rules Data
    appData.verbRules = [
        {
            id: 1,
            title: "Rule 1: After Modal Verbs",
            bengaliTitle: "নিয়ম ১: Modal Verbs এর পরে",
            description: {
                en: "After modal verbs (can, could, may, might, shall, should, will, would, must), use base form of verb (V1)",
                bn: "Modal verbs (can, could, may, might, shall, should, will, would, must) এর পরে verb এর base form (V1) ব্যবহার করুন"
            },
            examples: [
                {en: "He can speak English.", bn: "সে ইংরেজি বলতে পারে।"},
                {en: "You should study regularly.", bn: "তোমার নিয়মিত পড়াশোনা করা উচিত।"},
                {en: "We must obey our parents.", bn: "আমাদের অবশ্যই আমাদের বাবা-মায়ের কথা মানতে হবে।"}
            ],
            commonMistakes: [
                {en: "Incorrect: He can speaks English.", bn: "ভুল: সে ইংরেজি বলতে পারে।"},
                {en: "Correct: He can speak English.", bn: "সঠিক: সে ইংরেজি বলতে পারে।"}
            ]
        },
        {
            id: 2,
            title: "Rule 2: After 'to' (Infinitive)",
            bengaliTitle: "নিয়ম ২: 'to' এর পরে (Infinitive)",
            description: {
                en: "After 'to' (infinitive), use base form of verb (V1)",
                bn: "'to' (infinitive) এর পরে verb এর base form (V1) ব্যবহার করুন"
            },
            examples: [
                {en: "I want to learn English.", bn: "আমি ইংরেজি শিখতে চাই।"},
                {en: "She needs to complete her homework.", bn: "তার তার বাড়ির কাজ শেষ করা প্রয়োজন।"},
                {en: "They decided to go there.", bn: "তারা সেখানে যাওয়ার সিদ্ধান্ত নিল।"}
            ],
            commonMistakes: [
                {en: "Incorrect: I want to learning English.", bn: "ভুল: আমি ইংরেজি শিখতে চাই।"},
                {en: "Correct: I want to learn English.", bn: "সঠিক: আমি ইংরেজি শিখতে চাই।"}
            ]
        },
        {
            id: 3,
            title: "Rule 3: After 'let', 'make', 'help'",
            bengaliTitle: "নিয়ম ৩: 'let', 'make', 'help' এর পরে",
            description: {
                en: "After 'let', 'make', 'help' (causative verbs), use base form of verb (V1)",
                bn: "'let', 'make', 'help' (causative verbs) এর পরে verb এর base form (V1) ব্যবহার করুন"
            },
            examples: [
                {en: "Let me go.", bn: "আমাকে যেতে দাও।"},
                {en: "He made me laugh.", bn: "সে আমাকে হাসিয়েছে।"},
                {en: "She helped me complete the work.", bn: "সে আমাকে কাজটি শেষ করতে সাহায্য করেছে।"}
            ],
            commonMistakes: [
                {en: "Incorrect: Let me to go.", bn: "ভুল: আমাকে যেতে দাও।"},
                {en: "Correct: Let me go.", bn: "সঠিক: আমাকে যেতে দাও।"}
            ]
        },
        {
            id: 4,
            title: "Rule 4: After 'had better', 'would rather'",
            bengaliTitle: "নিয়ম ৪: 'had better', 'would rather' এর পরে",
            description: {
                en: "After 'had better', 'would rather', use base form of verb (V1)",
                bn: "'had better', 'would rather' এর পরে verb এর base form (V1) ব্যবহার করুন"
            },
            examples: [
                {en: "You had better study now.", bn: "তোমার এখন পড়াশোনা করা উচিত।"},
                {en: "I would rather stay at home.", bn: "আমি বরং বাড়িতে থাকতে চাই।"}
            ],
            commonMistakes: [
                {en: "Incorrect: You had better to study now.", bn: "ভুল: তোমার এখন পড়াশোনা করা উচিত।"},
                {en: "Correct: You had better study now.", bn: "সঠিক: তোমার এখন পড়াশোনা করা উচিত।"}
            ]
        },
        {
            id: 5,
            title: "Rule 5: After 'enjoy', 'finish', 'mind', 'practice'",
            bengaliTitle: "নিয়ম ৫: 'enjoy', 'finish', 'mind', 'practice' এর পরে",
            description: {
                en: "After verbs like 'enjoy', 'finish', 'mind', 'practice', use verb+ing (gerund)",
                bn: "'enjoy', 'finish', 'mind', 'practice' এর মত verbs এর পরে verb+ing (gerund) ব্যবহার করুন"
            },
            examples: [
                {en: "I enjoy reading books.", bn: "আমি বই পড়তে উপভোগ করি।"},
                {en: "He finished writing the letter.", bn: "সে চিঠি লেখা শেষ করল।"},
                {en: "Do you mind opening the window?", bn: "আপনি কি জানালা খোলার আপত্তি করবেন?"}
            ],
            commonMistakes: [
                {en: "Incorrect: I enjoy to read books.", bn: "ভুল: আমি বই পড়তে উপভোগ করি।"},
                {en: "Correct: I enjoy reading books.", bn: "সঠিক: আমি বই পড়তে উপভোগ করি।"}
            ]
        },
        {
            id: 6,
            title: "Rule 6: Third Person Singular (he, she, it)",
            bengaliTitle: "নিয়ম ৬: তৃতীয় পুরুষ একবচন (he, she, it)",
            description: {
                en: "In present simple tense, with third person singular (he, she, it), add 's' or 'es' to verb",
                bn: "বর্তমান সাধারণ কালে, তৃতীয় পুরুষ একবচনে (he, she, it) verb এর সাথে 's' বা 'es' যোগ করুন"
            },
            examples: [
                {en: "He goes to school.", bn: "সে স্কুলে যায়।"},
                {en: "She teaches English.", bn: "সে ইংরেজি পড়ায়।"},
                {en: "It rains heavily.", bn: "এটি প্রবলভাবে বৃষ্টি হয়।"}
            ],
            commonMistakes: [
                {en: "Incorrect: He go to school.", bn: "ভুল: সে স্কুলে যায়।"},
                {en: "Correct: He goes to school.", bn: "সঠিক: সে স্কুলে যায়।"}
            ]
        },
        {
            id: 7,
            title: "Rule 7: After 'if', 'when', 'until', 'before', 'after'",
            bengaliTitle: "নিয়ম ৭: 'if', 'when', 'until', 'before', 'after' এর পরে",
            description: {
                en: "In time clauses with 'if', 'when', 'until', 'before', 'after', use present tense for future meaning",
                bn: "'if', 'when', 'until', 'before', 'after' সহ সময় clauses এ, ভবিষ্যতের অর্থের জন্য present tense ব্যবহার করুন"
            },
            examples: [
                {en: "If it rains, we will not go.", bn: "যদি বৃষ্টি হয়, আমরা যাব না।"},
                {en: "When he comes, I will tell him.", bn: "যখন সে আসবে, আমি তাকে বলব।"},
                {en: "I will wait until you return.", bn: "আমি অপেক্ষা করব যতক্ষণ না আপনি ফিরে আসেন।"}
            ],
            commonMistakes: [
                {en: "Incorrect: If it will rain, we will not go.", bn: "ভুল: যদি বৃষ্টি হবে, আমরা যাব না।"},
                {en: "Correct: If it rains, we will not go.", bn: "সঠিক: যদি বৃষ্টি হয়, আমরা যাব না।"}
            ]
        },
        {
            id: 8,
            title: "Rule 8: Sequence of Tenses",
            bengaliTitle: "নিয়ম ৮: কালের ধারাবাহিকতা",
            description: {
                en: "In reported speech, when main verb is in past, the subordinate verb also becomes past",
                bn: "পরোক্ষ উক্তিতে, যখন প্রধান verb অতীত কালে থাকে, তখন অধীনস্থ verb ও অতীত হয়ে যায়"
            },
            examples: [
                {en: "He said, 'I am reading.' → He said that he was reading.", bn: "সে বলল, 'আমি পড়ছি।' → সে বলল যে সে পড়ছিল।"},
                {en: "She said, 'I have finished.' → She said that she had finished.", bn: "সে বলল, 'আমি শেষ করেছি।' → সে বলল যে সে শেষ করেছিল।"}
            ],
            commonMistakes: [
                {en: "Incorrect: He said that he is reading.", bn: "ভুল: সে বলল যে সে পড়ছে।"},
                {en: "Correct: He said that he was reading.", bn: "সঠিক: সে বলল যে সে পড়ছিল।"}
            ]
        },
        {
            id: 9,
            title: "Rule 9: 'Since' and 'For'",
            bengaliTitle: "নিয়ম ৯: 'Since' এবং 'For'",
            description: {
                en: "With 'since' (point of time) and 'for' (period of time), use perfect tenses",
                bn: "'since' (সময়ের বিন্দু) এবং 'for' (সময়ের পরিধি) এর সাথে perfect tenses ব্যবহার করুন"
            },
            examples: [
                {en: "I have lived here since 2010.", bn: "আমি ২০১০ সাল থেকে এখানে বাস করছি।"},
                {en: "She has been studying for three hours.", bn: "সে তিন ঘন্টা ধরে পড়াশোনা করছে।"},
                {en: "They had known each other for years.", bn: "তারা একে অপরকে বছর ধরে চিনত।"}
            ],
            commonMistakes: [
                {en: "Incorrect: I live here since 2010.", bn: "ভুল: আমি ২০১০ সাল থেকে এখানে বাস করি।"},
                {en: "Correct: I have lived here since 2010.", bn: "সঠিক: আমি ২০১০ সাল থেকে এখানে বাস করছি।"}
            ]
        },
        {
            id: 10,
            title: "Rule 10: Stative Verbs",
            bengaliTitle: "নিয়ম ১০: Stative Verbs",
            description: {
                en: "Stative verbs (like, love, hate, know, understand, believe) are not usually used in continuous form",
                bn: "Stative verbs (পছন্দ, ভালোবাসা, ঘৃণা, জানা, বোঝা, বিশ্বাস) সাধারণত continuous form এ ব্যবহার করা হয় না"
            },
            examples: [
                {en: "I like music. (NOT: I am liking music)", bn: "আমি সঙ্গীত পছন্দ করি। (না: আমি সঙ্গীত পছন্দ করছি)"},
                {en: "She knows the answer. (NOT: She is knowing the answer)", bn: "সে উত্তর জানে। (না: সে উত্তর জানছে)"},
                {en: "We believe in honesty. (NOT: We are believing in honesty)", bn: "আমরা সততায় বিশ্বাস করি। (না: আমরা সততায় বিশ্বাস করছি)"}
            ],
            commonMistakes: [
                {en: "Incorrect: I am understanding the lesson.", bn: "ভুল: আমি পাঠটি বুঝছি।"},
                {en: "Correct: I understand the lesson.", bn: "সঠিক: আমি পাঠটি বুঝি।"}
            ]
        }
    ];

    // Practice Questions
    appData.practiceQuestions = {
        fillBlanks: [
            {
                question: "He usually ______ (go) to school at 8 am.",
                answer: "goes",
                hint: "Present simple, third person singular"
            },
            {
                question: "They ______ (play) cricket now.",
                answer: "are playing",
                hint: "Present continuous, happening now"
            },
            {
                question: "I ______ (complete) my homework yesterday.",
                answer: "completed",
                hint: "Past simple, completed action"
            },
            {
                question: "She ______ (read) for two hours.",
                answer: "has been reading",
                hint: "Present perfect continuous, duration"
            },
            {
                question: "We ______ (visit) Cox's Bazar next month.",
                answer: "will visit",
                hint: "Future simple, future plan"
            }
        ],
        activePassive: [
            {
                question: "Active: He writes a letter.",
                answer: "A letter is written by him.",
                hint: "Present simple passive"
            },
            {
                question: "Active: They are building a house.",
                answer: "A house is being built by them.",
                hint: "Present continuous passive"
            },
            {
                question: "Active: She cooked the food.",
                answer: "The food was cooked by her.",
                hint: "Past simple passive"
            },
            {
                question: "Active: The police arrested the thief.",
                answer: "The thief was arrested by the police.",
                hint: "Past simple passive"
            },
            {
                question: "Active: He will finish the work.",
                answer: "The work will be finished by him.",
                hint: "Future simple passive"
            }
        ],
        identifyTense: [
            {
                question: "She goes to school every day.",
                options: ["Present Simple", "Present Continuous", "Past Simple"],
                answer: "Present Simple",
                hint: "Habitual action"
            },
            {
                question: "They were playing football.",
                options: ["Present Continuous", "Past Continuous", "Future Continuous"],
                answer: "Past Continuous",
                hint: "Past action in progress"
            },
            {
                question: "I have finished my work.",
                options: ["Past Perfect", "Present Perfect", "Future Perfect"],
                answer: "Present Perfect",
                hint: "Completed action with present relevance"
            },
            {
                question: "He will be reading at 8 pm.",
                options: ["Future Simple", "Future Continuous", "Future Perfect"],
                answer: "Future Continuous",
                hint: "Future action in progress at specific time"
            },
            {
                question: "They had completed the task.",
                options: ["Past Perfect", "Present Perfect", "Past Simple"],
                answer: "Past Perfect",
                hint: "Past of the past"
            }
        ]
    };
}

// Initialize data when loaded
initializeData();