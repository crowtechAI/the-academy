
import { DailyScheduleEntry } from './types';

// Generic Templates (Day 0 = Monday, Day 6 = Sunday)
const WEEK_1_TEMPLATE: any[] = [
  { // MONDAY
    dayOffset: 0,
    maths: {
      title: "Match Quantities 1–5", duration: "20 min",
      objective: "Match dot quantities 1–5 to numerals; begin fixing 5 reversal.",
      script: [
        "Open Dimensions 1A Textbook to pages 9–10. *Goal: Connect abstract symbols (numbers) to real quantities.*",
        "Layout the Dot Cards (1–5) in a random order. Ask: 'Can you find the card with 3 dots?' (Subitizing Check).",
        "Have Mia match the plastic Number Cards to the Dot Cards.",
        "Focus on Number 5. It is the hardest to write. Model it: 'Start at the top. Go down the neck, around the fat tummy, then lift your pencil and give him a hat.'",
        "Watch her hand: Does she go up from the bottom? Stop her. 'Neck first, then tummy.'",
        "Resources: Dimensions Math 1A Textbook pages 9–10, Dot Cards 1–5, Number Cards 1–5"
      ],
      parentTip: "WHY WE DO THIS: Young children often view numbers as just 'words' like a nursery rhyme. We need to ground them in reality. By matching the dots to the number, we prove that '5' isn't just a sound, it is a specific amount. If she reverses the 5, do not say 'No'. Just gently guide her hand to do it correctly 3 times to build muscle memory."
    },
    literacy: {
      title: "Phonogram A", duration: "20 min",
      objective: "Introduce LoE phonogram A with its 3 sounds (/ă/, /ā/, /ä/).",
      script: [
        "Show the 'A' Phonogram Card. Do not say the letter name 'Ay'.",
        "Say clearly: 'This letter makes three sounds: /ă/ as in apple, /ā/ as in acorn, /ä/ as in father.'",
        "Have her repeat the 3 sounds while looking at your mouth: /ă/ - /ā/ - /ä/.",
        "Sand Tray Protocol: Pour the salt. Have her trace 'a' with her index finger while saying the sounds aloud.",
        "Auditory Game: 'Close your eyes. I will say a word. Clap if you hear /ă/.' (Words: Cat, Map, Sit, Sat).",
        "Resources: LoE card A, Sand tray"
      ],
      parentTip: "THE SCIENCE: English is complex. 'A' doesn't just say 'Apple'. It says 'Angel' and 'Father' too. By teaching all 3 sounds now, we prevent confusion later when she tries to read words like 'Was' or 'Baby'. We use the Sand Tray because the friction on her finger sends a stronger signal to the brain than a pencil on paper."
    },
    handwriting: {
      title: "Path of Motion 'a'", duration: "10 min",
      objective: "Begin LoE 'path of motion' for lowercase a.",
      script: [
        "Use the large whiteboard or sky-writing (arm in air).",
        "Teacher Chant: 'Start at the midpoint. Roll around like a clock to the 2... past 10 and 4... touch bottom... close at 2... straight line down.'",
        "Have her sky-write it 3 times with you.",
        "Move to paper: Write three 'a's. Circle the one that sits perfectly on the baseline."
      ],
      parentTip: "Handwriting is not art; it is mechanics. We use the 'Clock Face' analogy (2 o'clock, 10 o'clock) to help them orient their circle. If she starts at the bottom, stop her immediately. Bad habits are hard to break later."
    },
    rotation: {
      title: "Spanish: Greetings", duration: "15 min",
      objective: "Learn Hola and Adiós.",
      pronunciation: ["Hola", "Adiós"],
      script: [
        "Explain: 'In Spain, people say Hello differently.'",
        "Practise saying 'Hola' (silent H) and 'Adiós' 3–5 times.",
        "Physical Action: Stand up. Look each other in the eye. Shake hands. Say 'Hola'.",
        "Role-play with toys: Make the teddy bear say 'Hola' to the doll."
      ]
    },
    portfolio: {
      title: "First Entry", duration: "15 min",
      objective: "Self-portrait with traced title.",
      script: [
        "Open the Moleskine Journal to the first page.",
        "Write the date and location at the top (Teacher does this).",
        "Prompt: 'Draw a picture of yourself starting The Academy.'",
        "Teacher writes 'Day 1' in yellow highlighter. Student traces over it in pencil.",
        "Resources: Moleskine journal"
      ]
    }
  },
  { // TUESDAY
    dayOffset: 1,
    maths: {
      title: "Counting Groups", duration: "20 min",
      objective: "Count objects; strengthen 5 formation.",
      script: [
        "Dimensions 1A Textbook page 11: Look at the picture. Ask: 'How many ducks? How many flowers?'",
        "Watch her counting finger. Does she count one object twice? If so, teach her to 'Touch and Say'.",
        "Subitizing Practice: Show 3 dots on a card. Hide it. Ask 'How many?' (Train the brain to see the group, not count 1-2-3).",
        "Workbook Exercise: Complete the matching activity.",
        "Resources: Dimensions Math 1A page 11, Dot Cards"
      ],
      parentTip: "THE WHY: We want to move from 'Counting 1-by-1' (which is slow) to 'Subitizing' (instantly seeing a group of 3 or 4). This is the foundation of mental math. If she counts 1-2-3, that's fine for now, but gently encourage her to 'take a picture with her eyes'."
    },
    literacy: {
      title: "Writing 'a'", duration: "20 min",
      objective: "Practise writing 'a' with path-of-motion; reinforce 3 sounds.",
      script: [
        "Review: Show the A card. Ask 'What are the 3 sounds?' (/ă/-/ā/-/ä/).",
        "Writing Practice: On lined paper, model the 'a' again.",
        "Script: 'Midpoint... roll around... close at 2... straight down to baseline.'",
        "Listening Game: 'I will say a word. If it has the /ă/ sound, stand up. If not, sit down.' (Words: Apple, Bee, Cat, Dog, Sat).",
        "Resources: LoE materials, Lined paper"
      ]
    },
    handwriting: {
      title: "Neat 'a'", duration: "10 min",
      objective: "Reinforce 'a' path with controlled practice.",
      script: [
        "Goal: Quality over Quantity. We only want 5 perfect letters, not 20 messy ones.",
        "Write a line of 'a's on lined paper.",
        "Self-Assessment: Ask her 'Which one is the King of the letters?'",
        "Circle the best one together. Discuss WHY it is the best (e.g., 'Look, it sits right on the line')."
      ]
    },
    rotation: {
      title: "Science: Plants", duration: "15 min",
      objective: "What is a plant? Hypothesis model.",
      script: [
        "Read Usborne page 4: 'What is a plant?'",
        "Go outside and find a real leaf.",
        "Observation: 'Look at the lines on the leaf. Those are like veins in your arm.'",
        "Hypothesis: 'I wonder... if we put this leaf in a dark box, what will happen?' (Don't answer yet, just ask)."
      ]
    },
    portfolio: {
      title: "Leaf Sketch", duration: "15 min",
      objective: "Sketch real leaf and label.",
      script: [
        "Tape the real leaf into the Moleskine (or draw it).",
        "Teacher writes 'Leaf' in highlighter.",
        "Student traces 'Leaf'.",
        "Discuss: 'It is green because it drinks sunlight.'"
      ]
    }
  },
  { // WEDNESDAY
    dayOffset: 2,
    maths: {
      title: "Ten-Frames", duration: "20 min",
      objective: "Use ten-frames to visualise 5.",
      script: [
        "Dimensions 1A Textbook page 12.",
        "Introduce the 'Ten-Frame' (the 2x5 grid). This is our magic tool.",
        "Place 5 counters in the top row. 'Look, the top row is full. That means 5.'",
        "Clear the board. Ask her to 'Show me 3'.",
        "Ask: 'How many empty spaces are there?' (This prepares her for addition later).",
        "Resources: Dimensions page 12, Ten-frame card, Counters"
      ],
      parentTip: "VISUAL MATHS: The Ten-Frame is essential. It helps children 'see' numbers in relation to 10. If we fill the top row, she instantly knows it's 5 without counting. This visual anchor prevents finger-counting in Year 2."
    },
    literacy: {
      title: "Oral Blending", duration: "20 min",
      objective: "Develop oral blending using short-a words.",
      script: [
        "Game: The Robot Voice.",
        "Say: 'I am going to talk like a robot. Can you guess my word?'",
        "Say sounds with a 1-second pause: /m/ ... /ă/ ... /p/. (Map).",
        "Repeat: /c/ ... /ă/ ... /t/ (Cat). /s/ ... /ă/ ... /t/ (Sat).",
        "Switch roles: Let her say the sounds for 'Dad' (/d/-/ă/-/d/) and you guess.",
        "Resources: None needed"
      ],
      parentTip: "This skill (Auditory Synthesis) must happen BEFORE reading. If she can't blend sounds in her ear, she won't be able to blend them from the page. Keep it playful."
    },
    handwriting: {
      title: "Control 'a'", duration: "10 min",
      objective: "Reinforce control and spacing.",
      script: [
        "Write 'a a a' on the paper with finger-spaces between them.",
        "Check: Are they floating like balloons? Or sitting on the line?",
        "Remind: 'Letters are heavy. They sit on the ground (baseline).'"
      ]
    },
    rotation: {
      title: "Spanish: Names", duration: "15 min",
      objective: "Me llamo Mia.",
      pronunciation: ["Me llamo Mia"],
      script: [
        "Review Hola/Adiós.",
        "Teach the phrase: 'Me llamo [Name]' (My name is...).",
        "Role-play: You be the puppet. 'Hola! Me llamo Puppet. How about you?'",
        "Resources: Puppet or Soft Toy"
      ]
    },
    portfolio: {
      title: "Introductions", duration: "15 min",
      objective: "Draw self introducing in Spanish.",
      script: [
        "Draw a picture of yourself speaking.",
        "Draw a speech bubble.",
        "Teacher writes 'Me llamo Mia' in the bubble.",
        "Student traces the letters."
      ]
    }
  },
  { // THURSDAY
    dayOffset: 3,
    maths: {
      title: "Concept of Zero", duration: "20 min",
      objective: "Introduce number 0 concretely.",
      script: [
        "Dimensions 1A Textbook page 13.",
        "Place 3 sweets on a plate. Ask 'How many?'",
        "Eat one. 'Now how many?' (2).",
        "Eat another. 'Now?' (1).",
        "Eat the last one. 'Now?' (None).",
        "Explain: 'In math, we have a number for none. It is called Zero (0).'",
        "Practice writing 0: 'Start at 2 o'clock, roll all the way around.'",
        "Resources: Dimensions page 13, 3 sweets"
      ],
      parentTip: "Zero is a difficult abstract concept. It represents the 'absence' of quantity. Using food is highly effective because the disappearance is real and memorable."
    },
    literacy: {
      title: "Dictation & Tapping", duration: "20 min",
      objective: "Dictation of simple short-a words (AT, AM).",
      script: [
        "Explain 'Finger Tapping': Hold up non-writing hand. Touch thumb to index for first sound, thumb to middle for second.",
        "Teacher says: 'The word is AT.'",
        "Student Taps: /ă/ (index) ... /t/ (middle).",
        "Student Writes: Write the sounds she just heard.",
        "Repeat with 'AM'.",
        "Resources: Moleskine or paper"
      ],
      parentTip: "Tapping is the 'Physical Keyboard' for the brain. It separates the sounds so she doesn't miss one. If she misspells, ask: 'Tap it again. What was the second sound?'"
    },
    handwriting: {
      title: "Copy Words", duration: "10 min",
      objective: "Copy 'at' and 'am'.",
      script: [
        "Write 'at' and 'am' clearly at the top of the page.",
        "Have her copy them below.",
        "Focus on the 'connector' (spacing). The letters should be close but not touching."
      ]
    },
    rotation: {
      title: "Science: Roots", duration: "15 min",
      objective: "Observe tree roots.",
      script: [
        "Look at a picture of a tree with roots (or go outside).",
        "Analogy: 'Roots are like straws. They sit in the dirt and drink the water for the tree.'",
        "Ask: 'Why don't trees fall over in the wind?' (Roots hold them like anchors).",
        "Resources: Tree/Root photos"
      ]
    },
    portfolio: {
      title: "Roots", duration: "15 min",
      objective: "Draw tree roots.",
      script: [
        "Draw a tree.",
        "Draw the roots going deep underground.",
        "Color the roots brown and the leaves green.",
        "Trace label: 'Roots.'"
      ]
    }
  },
  { // FRIDAY
    dayOffset: 4,
    maths: {
      title: "Friday Quiz", duration: "20 min",
      objective: "Check counting and writing 1–10.",
      script: [
        "This is the 'Director's Check'. Keep it low pressure.",
        "Task 1: 'Write numbers 1 to 5.' (Watch for 5 reversal).",
        "Task 2: Place 4 counters. 'Write the number that matches.'",
        "Task 3: 'What number means none?' (Zero).",
        "Resources: Blank paper, Counters"
      ],
      parentTip: "Do not correct her during the quiz. This is for your data. If she reverses the 5, mark it in the Ledger as 'Developing', then fix it next week."
    },
    literacy: {
      title: "Review A", duration: "10 min",
      objective: "Confirm knowledge of 3 sounds of A.",
      script: [
        "Show the A card.",
        "Ask: 'What are the 3 sounds?'",
        "She should say: /ă/ - /ā/ - /ä/.",
        "Ask: 'Write the word AT.'",
        "Resources: LoE card A"
      ]
    },
    fridayMeeting: {
      mathsCheck: ["Write 1-5 correctly", "Identify Zero"],
      literacyCheck: ["Recite 3 sounds of A", "Spell AT"],
      lifeSkillsCheck: ["Pack Academy Bag (Water/Journal)", "Put on shoes independently"], // New Critical Check
      speechTopic: "Tell us two things about plants.",
      debateTopic: "Would you rather have a pet dog or a pet dragon?"
    },
    portfolio: {
      title: "Week 1 Memory", duration: "15 min",
      objective: "Capture memory.",
      script: [
        "Ask: 'What was your favorite thing we did this week?'",
        "Glue in a photo or draw a picture of that moment.",
        "Trace: 'My first week.'"
      ]
    }
  }
];

// Helper to generate dynamic dates
export const getScheduleForWeek = (startDate: string): DailyScheduleEntry[] => {
  const schedule: DailyScheduleEntry[] = [];
  const start = new Date(startDate);
  
  // Ensure we start on a Monday if possible, or just respect the passed start date
  // For this logic, we will simply generate 7 days from the provided date
  
  for (let i = 0; i < 7; i++) {
    const current = new Date(start);
    current.setDate(start.getDate() + i);
    const dateStr = current.toISOString().split('T')[0];
    
    // Find matching template day (0 = Mon, 4 = Fri)
    // Note: getDay() returns 0 for Sunday, 1 for Monday.
    // We want Monday (1) to map to index 0.
    const dayOfWeek = current.getDay(); 
    // Convert to 0-based index starting Monday. Mon=0, Tue=1... Sun=6
    const adjustedIndex = dayOfWeek === 0 ? 6 : dayOfWeek - 1;

    const templateDay = WEEK_1_TEMPLATE.find(t => t.dayOffset === adjustedIndex);
    
    if (templateDay) {
      schedule.push({
        ...templateDay,
        date: dateStr,
        day: current.toLocaleDateString('en-US', { weekday: 'long' }),
        isRestDay: false
      });
    } else {
      // Rest Day (Sat/Sun)
      schedule.push({
        date: dateStr,
        day: current.toLocaleDateString('en-US', { weekday: 'long' }),
        isRestDay: true
      });
    }
  }
  
  return schedule;
};
