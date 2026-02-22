
import { RoadmapPhase, WeeklyTask, StudentLedger, HistoryChapter, ProcurementWave } from './types';

export const INITIAL_LEDGER: StudentLedger = {
  lastModified: Date.now(),
  studentName: "Mia",
  age: "5.x",
  phase: "Phase 1: Foundations",
  heads: {
    stem: "Dad",
    humanities: "Mum"
  },
  faculty: {
    maths: "Dad",
    literacy: "Mum",
    handwriting: "Mum",
    science: "Dad",
    spanish: "Mum",
    history: "Mum", // Default history to humanities
    portfolio: "Mum"
  },
  symbolicFluency: "Static",        
  conceptualLogic: "Concrete",      
  linguisticPrecision: "Decoding",  
  cognitiveMaturity: "Responsive",  
  directorGrade: "Pending W1 Report",
  portfolioEntries: 0,
  gallery: [],
  dailyEvidence: {},
  progressData: {},
  attendance: {},
  history: [],
  inventory: [],
  currentCurriculum: {
    maths: {
      book: "Dimensions 1A",
      chapter: "Chapter 1: Numbers to 10",
      nextLesson: "Lesson 1: Numbers to 10 (Page 2)",
      notes: "Follow CPA Protocol: Objects -> Workbook -> Digit."
    },
    literacy: {
      phase: "Phase 1: Single Phonograms",
      completed: [],
      nextFocus: "Phonogram A (3 sounds)",
      notes: "Ensure she starts at 2 o'clock for circular letters."
    },
    enrichment: {
      spanish: "Hola / Adios",
      science: "Usborne Biology Ch 1"
    }
  }
};

// ... Rest of the file remains same ...
export const RICH_RUBRIC_DEFINITIONS = {
  1: { // PHASE 1: FOUNDATIONS (Months 1-3)
    symbolicFluency: [
        { label: 'Static', criteria: ['Fist grip (palmar).', 'Reverses 3, 5, 7.', 'Presses too hard/soft.'] },
        { label: 'Developing', criteria: ['Tripod grip but tense.', 'Inconsistent sizing.', 'Self-corrects reversals.'] },
        { label: 'Automatic', criteria: ['Relaxed dynamic tripod.', 'Fluid "Neck-Tummy-Hat".', 'Letters sit on baseline.'] }
    ],
    conceptualLogic: [
        { label: 'Concrete', criteria: ['Needs objects to count.', 'Counts 1-by-1.', 'Cannot do 3+2 in head.'] },
        { label: 'Pictorial', criteria: ['Uses fingers or dots.', 'Recognizes 5 instantly.', 'Needs visual aid.'] },
        { label: 'Abstract', criteria: ['Knows bonds to 10.', 'Subitizes small groups.', 'Mental math simple sums.'] }
    ],
    linguisticPrecision: [
        { label: 'Guessing', criteria: ['Guesses based on picture.', 'Only reads first sound.', 'Cannot blend c-a-t.'] },
        { label: 'Decoding', criteria: ['Sounds out every letter.', 'Robotic blending.', 'Taps out sounds correctly.'] },
        { label: 'Fluent', criteria: ['Reads CVC words instantly.', 'Knows sounds of a-z.', 'Smooth blending.'] }
    ],
    cognitiveMaturity: [
        { label: 'Passive', criteria: ['One-word answers.', 'No eye contact.', 'Needs constant prompting.'] },
        { label: 'Responsive', criteria: ['Full sentences when asked.', 'Good eye contact.', 'Follows simple instruction.'] },
        { label: 'Articulate', criteria: ['Initiates conversation.', 'Asks "Why?".', 'Projects voice clearly.'] }
    ]
  },
  2: { // PHASE 2: THE BRIDGE (Months 4-6)
    symbolicFluency: [
        { label: 'Static', criteria: ['Words float off line.', 'No spaces between words.', 'Mixes Upper/Lower case.'] },
        { label: 'Developing', criteria: ['Uses finger spacing.', 'Mostly on line.', 'Some reversals remain.'] },
        { label: 'Automatic', criteria: ['Consistent spacing.', 'Punctuation used (. ?).', 'Neat "Ball & Stick" style.'] }
    ],
    conceptualLogic: [
        { label: 'Concrete', criteria: ['Relies on fingers for >10.', 'Confuses teen numbers.', 'Cannot count back.'] },
        { label: 'Pictorial', criteria: ['Draws lines to solve.', 'Knows doubles (3+3).', 'Counts on from largest.'] },
        { label: 'Abstract', criteria: ['Knows bonds to 20.', 'Mental addition to 20.', 'Understands Place Value.'] }
    ],
    linguisticPrecision: [
        { label: 'Guessing', criteria: ['Confuses b/d/p/q.', 'Guesses end of word.', 'Struggles with sh/ch/th.'] },
        { label: 'Decoding', criteria: ['Sounds out digraphs.', 'Slow with "Red Words".', 'Self-corrects errors.'] },
        { label: 'Fluent', criteria: ['Reads blends (st, bl).', 'Recognizes high-freq words.', 'Reads simple sentences.'] }
    ],
    cognitiveMaturity: [
        { label: 'Passive', criteria: ['Confused by 2-step tasks.', 'Gives up easily.', 'Low frustration tolerance.'] },
        { label: 'Responsive', criteria: ['Completes 2-step tasks.', 'Asks for help specificially.', 'Narrates own actions.'] },
        { label: 'Articulate', criteria: ['Retells story in order.', 'Explains feelings clearly.', 'Persists through hard tasks.'] }
    ]
  },
  3: { // PHASE 3: ACCELERATION (Months 7-9)
    symbolicFluency: [
        { label: 'Static', criteria: ['Slow writing speed.', 'Descenders (g,y) float.', 'Messy erasures.'] },
        { label: 'Developing', criteria: ['Good formation.', 'Learning capitalization.', 'Spelling affects neatness.'] },
        { label: 'Automatic', criteria: ['Standardized sizing.', 'Proper capitalization.', 'Writing flows with thought.'] }
    ],
    conceptualLogic: [
        { label: 'Concrete', criteria: ['Needs counters for 20+.', 'Struggles with tens/units.', 'Guesses at patterns.'] },
        { label: 'Pictorial', criteria: ['Uses 100-square.', 'Draws bar models.', 'Skip counts by 2, 5, 10.'] },
        { label: 'Abstract', criteria: ['Mental math to 40.', 'Quickly adds/subs 10.', 'Sees patterns in grid.'] }
    ],
    linguisticPrecision: [
        { label: 'Guessing', criteria: ['Stumbles on Long Vowels.', 'Ignores Magic E.', 'Guesses context.'] },
        { label: 'Decoding', criteria: ['Applies Magic E rule.', 'Decodes vowel teams (oa, ea).', 'Reads slowly aloud.'] },
        { label: 'Fluent', criteria: ['Reads with expression.', 'Self-corrects pitch.', 'Handles multi-syllable words.'] }
    ],
    cognitiveMaturity: [
        { label: 'Passive', criteria: ['Needs tasks broken down.', 'Avoids new challenges.', 'Passive listening.'] },
        { label: 'Responsive', criteria: ['Attempts logic puzzles.', 'Justifies answers ("Because...").', 'Asks clarifying questions.'] },
        { label: 'Articulate', criteria: ['Debates preferences.', 'Summarizes key points.', 'Teaches concept back to you.'] }
    ]
  },
  4: { // PHASE 4: DUBAI PREP (Months 10-12)
    symbolicFluency: [
        { label: 'Static', criteria: ['Drifts on blank paper.', 'Inconsistent paragraphing.', 'Hand tires quickly.'] },
        { label: 'Developing', criteria: ['Structure emerging.', 'Uses margins.', 'Dictation is readable.'] },
        { label: 'Automatic', criteria: ['Perfect "Exam Ready" print.', 'Intro to cursive.', 'Formatting is automatic.'] }
    ],
    conceptualLogic: [
        { label: 'Concrete', criteria: ['Cannot visualize groups.', 'Confuses +/-.', 'Time telling is guess work.'] },
        { label: 'Pictorial', criteria: ['Draws arrays for multiply.', 'Understands halves/quarters.', 'Reads hour/half-hour.'] },
        { label: 'Abstract', criteria: ['Knows 2x, 5x, 10x tables.', 'Mental math to 100.', 'Solves word problems.'] }
    ],
    linguisticPrecision: [
        { label: 'Guessing', criteria: ['Monotone reading.', 'Skips small words.', 'Fears chapter books.'] },
        { label: 'Decoding', criteria: ['Reads complex suffixes (-tion).', 'Pauses for punctuation.', 'Good comprehension.'] },
        { label: 'Fluent', criteria: ['Reads early novels.', '"Storyteller" voice.', 'Infers hidden meaning.'] }
    ],
    cognitiveMaturity: [
        { label: 'Passive', criteria: ['Shy public speaking.', 'Disorganized thoughts.', 'Relies on adult logic.'] },
        { label: 'Responsive', criteria: ['Presents to group.', 'Organizes items logically.', 'Plans own work.'] },
        { label: 'Articulate', criteria: ['Persuasive speech.', 'Critical analysis.', 'Independent scholar.'] }
    ]
  }
};

export const JOURNAL_GUIDELINES = {
  title: "Narrative Composition (Moleskine)",
  goal: "Move from 'Thinking a thought' to 'Writing a thought'.",
  steps: [
    { name: "A. The Interview (2 min)", action: "Ask: 'What was the best thing you saw today?' Expand her answer orally." },
    { name: "B. The Drawing (10 min)", action: "Coloured pencils only. Encourage detail (visual memory)." },
    { name: "C. The Writing (3 min)", action: "Execute based on the current Level." }
  ],
  levels: {
    1: "The Trace (Months 1-3): You write in light pencil. She traces.",
    2: "The Copy (Months 4-6): You write on scrap paper. She copies.",
    3: "Independent (Months 7-12): She taps sounds and writes. You only help with red words."
  }
};

export const HISTORY_DATA: Record<string, HistoryChapter> = {
  "SOTW Vol 1 Ch 1": {
    title: "The Earliest People",
    topic: "Nomads (Hunter-Gatherers)",
    summary: [
      "Thousands of years ago, people didn't have houses.",
      "They were Nomads who followed herds of animals to get food.",
      "They lived in tents made of animal skins or in caves.",
      "They hunted animals and gathered berries/nuts."
    ],
    teachingGuide: [
      { step: "Press Play", action: "Play Audiobook (~5-8 mins) while travelling." },
      { step: "The Hook", action: "Say: 'Did you know the first people didn't have houses? They were travelers like us!'" },
      { step: "The Listen", action: "Just let her listen. No pressure." }
    ],
    narrationQuestions: [
      { q: "What were the first people called?", a: "Nomads" },
      { q: "Why did they move all the time?", a: "To follow animals/find food" },
      { q: "Where did they sleep?", a: "Tents or Caves" }
    ],
    journalTask: {
      drawing: "Nomad tent or picking berries",
      sentence: "Nomads moved to find food."
    }
  }
};

export const ROADMAP_DATA: RoadmapPhase[] = [
  {
    id: 1,
    title: "The Foundation",
    months: "Months 1–3",
    mission: "To build the physical habits of a scholar. Perfect pencil grip, letter formation, and 'seeing' numbers as groups (not just counting).",
    mathsTarget: "Numbers to 10",
    literacyTarget: "Single Sounds (a-z)",
    enrichment: "Plants & Greetings",
    color: "bg-emerald-100 text-emerald-800 border-emerald-200",
    details: {
      maths: [
        "Bootcamp: Using physical objects to understand 'How many?'",
        "Number Formation: Writing 1-10 correctly without reversing them.",
        "Number Bonds: Understanding that 5 is made of 3 and 2."
      ],
      literacy: [
        "Phonograms: Learning the sounds of single letters (a says /a/, not 'Ay').",
        "Handwriting: Mastering the 'Clock Face' motion for circular letters.",
        "Oral Blending: Hearing that c-a-t makes 'cat'."
      ],
      rotation: [
        "Spanish: Basic Greetings (Hola, Adios) & Numbers.",
        "Science: Observing plants and leaves (Biology)."
      ]
    }
  },
  {
    id: 2,
    title: "The Bridge",
    months: "Months 4–6",
    mission: "Moving from concrete objects to mental pictures. She will start reading simple 3-letter words and subtracting numbers.",
    mathsTarget: "Subtraction & Teens",
    literacyTarget: "Reading Words",
    enrichment: "Animals & Family",
    color: "bg-blue-100 text-blue-800 border-blue-200",
    details: {
      maths: [
        "Subtraction: Taking away objects to find what is left.",
        "Numbers to 20: Understanding that 15 is '10 and 5'.",
        "Shapes: Recognizing and naming 2D and 3D shapes."
      ],
      literacy: [
        "Digraphs: Two letters making one sound (sh, ch, th).",
        "Reading: Blending sounds to read simple books (Bob Books).",
        "Writing: Constructing a simple sentence (e.g. 'The cat sat')."
      ],
      rotation: [
        "Spanish: Family members, Colors, and Pets.",
        "Science: Animals, Mammals, and Reptiles."
      ]
    }
  },
  {
    id: 3,
    title: "The Acceleration",
    months: "Months 7–9",
    mission: "Introduction to complex rules. Magic E, long vowels, and adding larger numbers. This is where 'school work' begins.",
    mathsTarget: "Numbers to 40",
    literacyTarget: "Complex Vowels",
    enrichment: "Space & Weather",
    color: "bg-indigo-100 text-indigo-800 border-indigo-200",
    details: {
      maths: [
        "Big Numbers: Comparing numbers up to 40.",
        "Addition: Adding two-digit numbers (20 + 5).",
        "Graphs: Reading simple charts and data."
      ],
      literacy: [
        "Magic E: How 'a_e' turns 'cap' into 'cape'.",
        "Vowel Teams: Sounds like 'ea' (tea) and 'oa' (boat).",
        "Fluency: Reading without sounding out every single letter."
      ],
      rotation: [
        "Spanish: Clothes, The House, Days of the Week.",
        "Science: Weather, Seasons, and Gravity."
      ]
    }
  },
  {
    id: 4,
    title: "The Dubai Prep",
    months: "Months 10–12",
    mission: "Exam readiness. We focus on speed, neatness, and the ability to work independently to prepare for entrance assessments.",
    mathsTarget: "Multiplication & Time",
    literacyTarget: "Fluency & Suffixes",
    enrichment: "Human Body & Logic",
    color: "bg-amber-100 text-amber-800 border-amber-200",
    details: {
      maths: [
        "Multiplication: Intro to 'groups of' (2 x 5).",
        "Fractions: Understanding halves and quarters.",
        "Time: Reading a clock (O'clock and Half-past)."
      ],
      literacy: [
        "Suffixes: Adding endings like -ing, -ed, -s.",
        "Comprehension: Answering questions about a story.",
        "Presentation: Perfect handwriting for assessment days."
      ],
      rotation: [
        "Spanish: Food, Emotions, Action Verbs.",
        "Science: The Human Body and Space."
      ]
    }
  }
];

export const INITIAL_WEEKLY_BEAT: WeeklyTask[] = [
  { day: "Monday", focus: "New Item", description: "Introduce new sum, sound, or Spanish word.", completed: false },
  { day: "Tuesday", focus: "Sand Tray / Drawing", description: "Kinesthetic learning day.", completed: false },
  { day: "Wednesday", focus: "Mastery Day", description: "Complete workbook pages.", completed: false },
  { day: "Thursday", focus: "Application Day", description: "Real world usage & Moleskine entry.", completed: false },
  { day: "Friday", focus: "Data & Board Meeting", description: "Atom Assessment, Dinner Speech, Debate.", completed: false },
];

export const PROCUREMENT_DATA: ProcurementWave[] = [
  {
    id: 1,
    title: "The Launch Kit",
    timing: "Day 1 / Now",
    description: "The core essentials to start Phase 1. Everything fits in one backpack.",
    items: [
      { 
          id: "dim_1a_wb", 
          name: "Dimensions Math Workbook 1A", 
          category: "Maths",
          usage: "Daily written practice for Months 1-3."
      },
      { 
          id: "dim_1a_tb_dig", 
          name: "Dimensions Math Textbook 1A (Digital)", 
          category: "Digital",
          usage: "Teacher's reference for colorful conceptual explanations."
      },
      { 
          id: "skoldo_elem", 
          name: "Skoldo Spanish Elementary", 
          category: "Literacy",
          usage: "The 'pink book' for basic oral Spanish and songs."
      },
      { 
          id: "schofield_1", 
          name: "Schofield & Sims Handwriting 1", 
          category: "Literacy",
          usage: "Strict letter formation practice (Phase 1 focus)."
      },
      { 
          id: "usborne_sci", 
          name: "Usborne First Encyc. of Science", 
          category: "Science",
          usage: "The primary source for biological and physical science concepts."
      },
      { 
          id: "dotted_journal", 
          name: "Dotted Journal (120gsm)", 
          category: "Essentials", 
          notes: "The Portfolio",
          usage: "The 'Permanent Record'. All history, art, and evidence goes here."
      },
      { 
          id: "stabilo_pencils", 
          name: "STABILO EASYgraph Pencils", 
          category: "Essentials",
          usage: "Ergonomic triangular grip to force the correct tripod hold."
      },
      { 
          id: "ten_frames", 
          name: "Magnetic Ten-frames", 
          category: "Maths",
          usage: "Critical for 'subitizing' (seeing 7 as 5+2 instantly)."
      },
      { 
          id: "counters", 
          name: "Two-color counters", 
          category: "Maths",
          usage: "Used with Ten-frames for all addition/subtraction."
      },
      { 
          id: "sand_tray", 
          name: "Art Sand + Tray", 
          category: "Essentials", 
          notes: "For tactile literacy",
          usage: "Muscle memory training for letter shapes before holding a pencil."
      },
      { 
          id: "sotw_audio", 
          name: "Story of the World Vol 1 (Audio)", 
          category: "Digital",
          usage: "Passive history learning during car rides or quiet time."
      },
      { 
          id: "a4_paper", 
          name: "A4 White Paper", 
          category: "Essentials",
          usage: "For 'rough work', calculations, and drawing before journaling."
      },
      { 
          id: "lined_paper", 
          name: "Lined Handwriting Paper", 
          category: "Literacy",
          usage: "For dictation and perfecting letter formation lines."
      },
      { 
          id: "whiteboard", 
          name: "A4 Whiteboard & Markers", 
          category: "Essentials",
          usage: "For mistake-free practice. Reduces anxiety compared to permanent paper."
      }
    ]
  },
  {
    id: 2,
    title: "The Mid-Year Refill",
    timing: "Month 4 (Start of Phase 2)",
    description: "Order 4 weeks before finishing Workbook 1A.",
    items: [
      { 
          id: "dim_1b_wb", 
          name: "Dimensions Math Workbook 1B", 
          category: "Maths",
          usage: "Daily practice for Months 4-6 (Numbers to 40)."
      },
      { 
          id: "dim_1b_tb_dig", 
          name: "Dimensions Math Textbook 1B (Digital)", 
          category: "Digital",
          usage: "Reference for Phase 2 concepts."
      },
      { 
          id: "journal_2", 
          name: "Second Dotted Journal", 
          category: "Essentials", 
          notes: "Archive Vol 1",
          usage: "Fresh portfolio. Vol 1 should be stored safely."
      },
      { 
          id: "bob_set2", 
          name: "Bob Books - Set 2", 
          category: "Literacy", 
          notes: "Advancing Beginners",
          usage: "First independent reading books."
      },
      { 
          id: "glue_eraser", 
          name: "Glue Sticks & Erasers", 
          category: "Essentials",
          usage: "Refilling consumables."
      },
      { 
          id: "atom_sub", 
          name: "Atom Learning Subscription", 
          category: "Digital", 
          notes: "Start Key Stage 1 Data",
          usage: "Standardized testing practice to benchmark against UK peers."
      }
    ]
  },
  {
    id: 3,
    title: "The Acceleration",
    timing: "Month 8 (Start of Phase 3)",
    description: "Transition to Year 2 standards.",
    items: [
      { 
          id: "skoldo_1", 
          name: "Skoldo Spanish Book 1", 
          category: "Literacy",
          usage: "The 'red book'. Moves from songs to written Spanish."
      },
      { 
          id: "schofield_2", 
          name: "Skoldo Spanish Book 1", 
          category: "Literacy", 
          notes: "Joining letters",
          usage: "Transitioning from print to cursive joins."
      },
      { 
          id: "grammar_1", 
          name: "First Language Lessons Level 1", 
          category: "Literacy",
          usage: "Oral grammar rules (nouns, verbs) via poem memorization."
      },
      { 
          id: "dim_2a_wb", 
          name: "Dimensions Math Workbook 2A", 
          category: "Maths",
          usage: "Advanced Grade 1 / Early Grade 2 math."
      }
    ]
  },
  {
    id: 4,
    title: "The Dubai Entry",
    timing: "Month 12 (On Arrival)",
    description: "Final prep and local resources.",
    items: [
      { 
          id: "dim_2b_wb", 
          name: "Dimensions Math Workbook 2B", 
          category: "Maths",
          usage: "Final workbook before Year 2 assessment."
      },
      { 
          id: "arabic_beg", 
          name: "Local Arabic Beginner Books", 
          category: "Literacy", 
          notes: "Buy locally",
          usage: "Mandatory requirement for UAE schools."
      },
      { 
          id: "interview_fit", 
          name: "Interview Outfit", 
          category: "Essentials",
          usage: "Formal attire for assessment days."
      }
    ]
  }
];
