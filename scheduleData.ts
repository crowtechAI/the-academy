import { DailyScheduleEntry } from './types';

// --- STANDARD BOOK-BASED CURRICULUM (STARTS WEEK 3) ---
const BOOK_BASED_TEMPLATE: any[] = [
  { // MONDAY - SPANISH DAY
    dayOffset: 0,
    maths: {
      title: "Match Quantities 1–5", duration: "20 min",
      objective: "Match dot quantities 1–5 to numerals; master Open 4 and Number 5.",
      script: [
        "1. Open Dimensions 1A Textbook to pages 9–10. Sit next to her, not opposite.",
        "2. Point to the pond picture. Ask: 'Can you count the ducks for me?' Watch her finger. Does she touch each duck as she says the number?",
        "3. Lay out the Plastic Number Cards (1-5) on the table.",
        "4. Ask: 'Find the number 3 card. Place it on the group of 3 flowers.' Repeat for 4 and 5.",
        "5. FOCUS: Number 4. It must be the 'Open 4'. Teach the chant: 'Down and over, lift off, down some more.' It is two separate strokes. Do not make the triangle shape.",
        "6. FOCUS: Number 5. Model it: 'Short neck, fat tummy, lift off, put on the hat.'",
        "7. Have her write '4' and '5' three times. If she reverses 5 or closes 4, gently guide her hand to do it correctly.",
        "8. EXTENSION (If quick): 'The Clap Game'. You clap a number (e.g., 3 times). She must count the claps in her head and hold up the correct number card instantly."
      ],
      parentTip: "WHY WE DO THIS: We teach the 'Open 4' (looks like an L with a line) because the 'Closed 4' (triangle top) often ends up looking like a 9 when written quickly by a child. Number 5 is the most commonly reversed number; the 'Hat' must always go on last."
    },
    literacy: {
      title: "Phonogram A", duration: "20 min",
      objective: "Introduce LoE phonogram A with its 3 sounds (/ă/, /ā/, /ä/).",
      script: [
        "1. Hold up the 'A' Phonogram Card. Do NOT say 'This is the letter Ay'.",
        "2. Say clearly: 'This letter makes three sounds: /ă/ as in apple, /ā/ as in acorn, /ä/ as in father.'",
        "3. Ask her to look at your mouth and repeat the 3 sounds: /ă/ - /ā/ - /ä/.",
        "4. Get the Sand Tray. Trace an 'a' in the sand while saying the sounds aloud.",
        "5. Shake the tray to erase. Have HER trace it with her index finger while saying '/ă/-/ā/-/ä/'. Repeat 5 times.",
        "6. Auditory Game: 'Close your eyes. I will say a word. Clap if you hear /ă/.' (Words: Cat, Map, Sit, Sat).",
        "7. EXTENSION (If quick): 'Sound Hunt'. Give her a magazine page. Set a timer for 1 minute. She must circle every 'a' she can find."
      ],
      parentTip: "THE SCIENCE: English is complex. 'A' doesn't just say 'Apple'. It says 'Angel' and 'Father' too. By teaching all 3 sounds now, we prevent confusion later when she tries to read words like 'Was' or 'Baby'. We use the Sand Tray because the friction on her finger sends a stronger signal to the brain than a pencil on paper."
    },
    handwriting: {
      title: "Path of Motion 'a'", duration: "10 min",
      objective: "Begin LoE 'path of motion' for lowercase a.",
      script: [
        "1. Stand up. We are going to 'Sky Write'. Hold your arm out straight.",
        "2. Teacher Chant: 'Start at 2 o'clock. Roll up and around to 10... down to 4... touch the bottom... curve up to close... straight line down.'",
        "3. Have her Sky Write it 3 times with you. Watch her direction (Must be Anti-Clockwise).",
        "4. Sit down. On lined paper, write three 'a's. Ask her to circle the one that sits perfectly on the line."
      ],
      parentTip: "Handwriting is not art; it is mechanics. We use the 'Clock Face' analogy (2 o'clock, 10 o'clock) to help them orient their circle. If she starts at the bottom, stop her immediately. Bad habits are hard to break later."
    },
    spanish: {
      title: "Spanish: Greetings", duration: "15 min",
      objective: "Learn Hola and Adiós.",
      pronunciation: ["Hola", "Adiós"],
      script: [
        "1. Explain: 'In Spain, people say Hello differently. They say Hola. The H is silent.'",
        "2. Practice saying 'Hola' and 'Adiós' 3–5 times.",
        "3. Stand up. Look each other in the eye. Shake hands. Say 'Hola'.",
        "4. Grab two toys (e.g. Teddy and Doll). Make Teddy say 'Hola' to the Doll.",
        "5. Ask her to make the Doll say 'Adiós' back."
      ]
    },
    portfolio: {
      title: "First Entry", duration: "15 min",
      objective: "Self-portrait with traced title.",
      script: [
        "1. Open the Moleskine Journal to the very first page.",
        "2. Teacher: Write the date and 'Day 1' at the top in yellow highlighter.",
        "3. Prompt: 'Draw a picture of yourself starting The Academy.' Use coloured pencils.",
        "4. Have her trace over your yellow 'Day 1' with a lead pencil."
      ]
    }
  },
  { // TUESDAY - SCIENCE DAY
    dayOffset: 1,
    maths: {
      title: "Counting Groups", duration: "20 min",
      objective: "Count objects; strengthen 5 formation.",
      script: [
        "1. Open Dimensions 1A Textbook to page 11.",
        "2. Point to the flowers. Ask: 'How many red flowers? How many yellow flowers?'",
        "3. Watch her counting finger. Does she count one object twice? If so, teach her to 'Touch and Say'.",
        "4. Subitizing Check: Show 3 fingers quickly, then hide them. Ask 'How many?' (Train the brain to see the group, not count 1-2-3).",
        "5. Workbook Exercise: Do the matching activity on the page using a pencil.",
        "6. EXTENSION (If quick): 'One More'. Place 3 counters. Ask 'What is one more?'. Have her add a counter to prove it's 4."
      ],
      parentTip: "THE WHY: We want to move from 'Counting 1-by-1' (which is slow) to 'Subitizing' (instantly seeing a group of 3 or 4). This is the foundation of mental math. If she counts 1-2-3, that's fine for now, but gently encourage her to 'take a picture with her eyes'."
    },
    literacy: {
      title: "Writing 'a'", duration: "20 min",
      objective: "Practise writing 'a' with path-of-motion; reinforce 3 sounds.",
      script: [
        "1. Review: Show the 'A' card. Ask 'What are the 3 sounds?' (/ă/-/ā/-/ä/).",
        "2. Get lined paper. Model the 'a' again. 'Start at 2 o'clock... roll around... up to close... straight down.'",
        "3. Have her write a row of 5 'a's.",
        "4. Stop her if she lifts her pencil before the end. It is one continuous stroke.",
        "5. Listening Game: 'I will say a word. If it has the /ă/ sound, stand up.' (Words: Apple, Bee, Cat, Dog, Sat).",
        "6. EXTENSION (If quick): 'Rainbow Letters'. Have her choose 3 different coloured pencils and trace over her single best 'a' three times to make a rainbow."
      ]
    },
    handwriting: {
      title: "Neat 'a'", duration: "10 min",
      objective: "Reinforce 'a' path with controlled practice.",
      script: [
        "1. Goal: Quality over Quantity. We only want 5 perfect letters, not 20 messy ones.",
        "2. Write a line of 'a's on lined paper.",
        "3. Self-Assessment: Ask her 'Which one is the King of the letters?'",
        "4. Circle the best one together. Discuss WHY it is the best (e.g., 'Look, it sits right on the line')."
      ]
    },
    science: {
      title: "Science: Plants", duration: "15 min",
      objective: "What is a plant? Hypothesis model.",
      script: [
        "1. Open Usborne Science Encyclopedia to page 4: 'What is a plant?'",
        "2. Read the intro text together.",
        "3. Go outside to the garden/park. Find a real leaf.",
        "4. Observation: 'Look at the lines on the leaf. Those are like veins in your arm.'",
        "5. Hypothesis: 'I wonder... if we put this leaf in a dark box, what will happen?' (Don't answer yet, just ask)."
      ]
    },
    portfolio: {
      title: "Leaf Sketch", duration: "15 min",
      objective: "Sketch real leaf and label.",
      script: [
        "1. Tape the real leaf into the Moleskine Journal.",
        "2. Teacher writes 'Leaf' in yellow highlighter next to it.",
        "3. Student traces 'Leaf' with pencil.",
        "4. Discuss: 'It is green because it drinks sunlight.'"
      ]
    }
  },
  { // WEDNESDAY - SPANISH DAY
    dayOffset: 2,
    maths: {
      title: "Ten-Frames", duration: "20 min",
      objective: "Use ten-frames to visualise 5.",
      script: [
        "1. Dimensions 1A Textbook page 12.",
        "2. Get out the Ten-Frame (the 2x5 grid card) and counters.",
        "3. Place 5 counters in the top row. Say: 'Look, the top row is full. That means 5.'",
        "4. Clear the board. Ask her to 'Show me 3'. Check if she fills from left to right.",
        "5. Ask: 'How many empty spaces are there?' (This prepares her for addition: 3+2=5).",
        "6. EXTENSION (If quick): 'Flash'. Show a ten-frame card (e.g., 4 dots) for exactly 1 second, then hide it. Ask 'How many?'. This builds visual speed."
      ],
      parentTip: "VISUAL MATHS: The Ten-Frame is essential. It helps children 'see' numbers in relation to 10. If we fill the top row, she instantly knows it's 5 without counting. This visual anchor prevents finger-counting in Year 2."
    },
    literacy: {
      title: "Oral Blending", duration: "20 min",
      objective: "Develop oral blending using short-a words.",
      script: [
        "1. Game: The Robot Voice. Explain you will speak like a robot.",
        "2. Say sounds with a 1-second pause: '/m/ ... /ă/ ... /p/'. Ask: 'What is the word?' (Map).",
        "3. Repeat for: /c/ ... /ă/ ... /t/ (Cat). /s/ ... /ă/ ... /t/ (Sat).",
        "4. Switch roles: Tell her to say 'Dad' like a robot (/d/-/ă/-/d/) and you guess it.",
        "5. EXTENSION (If quick): 'I Spy'. Look around the room. 'I spy with my little eye something beginning with /b/'. She has to point to a Book or Bag."
      ],
      parentTip: "This skill (Auditory Synthesis) must happen BEFORE reading. If she can't blend sounds in her ear, she won't be able to blend them from the page. Keep it playful."
    },
    handwriting: {
      title: "Control 'a'", duration: "10 min",
      objective: "Reinforce control and spacing.",
      script: [
        "1. Write 'a a a' on the paper with finger-spaces between them.",
        "2. Check: Are they floating like balloons? Or sitting on the line?",
        "3. Remind: 'Letters are heavy. They sit on the ground (baseline).'",
        "4. If she struggles, draw a highlighted line for her to trace over."
      ]
    },
    spanish: {
      title: "Spanish: Names", duration: "15 min",
      objective: "Me llamo Mia.",
      pronunciation: ["Me llamo Mia"],
      script: [
        "1. Review Hola/Adiós from Monday.",
        "2. Teach the phrase: 'Me llamo [Name]' (My name is...).",
        "3. Role-play: You be the puppet. 'Hola! Me llamo Puppet. How about you?'",
        "4. Have her respond: 'Hola, me llamo Mia.'"
      ]
    },
    portfolio: {
      title: "Introductions", duration: "15 min",
      objective: "Draw self introducing in Spanish.",
      script: [
        "1. Draw a picture of herself speaking.",
        "2. Draw a speech bubble coming from her mouth.",
        "3. Teacher writes 'Me llamo Mia' inside the bubble.",
        "4. Student traces the letters carefully."
      ]
    }
  },
  { // THURSDAY - SCIENCE DAY
    dayOffset: 3,
    maths: {
      title: "Concept of Zero", duration: "20 min",
      objective: "Introduce number 0 concretely.",
      script: [
        "1. Dimensions 1A Textbook page 13.",
        "2. Place 3 sweets/counters on a plate. Ask 'How many?'",
        "3. Eat/Remove one. 'Now how many?' (2).",
        "4. Eat another. 'Now?' (1).",
        "5. Eat the last one. 'Now?' (None).",
        "6. Explain: 'In math, we have a number for none. It is called Zero (0).'",
        "7. Practice writing 0 on paper: 'Start at 2 o'clock, roll all the way around.'",
        "8. EXTENSION (If quick): 'Empty Hands'. Hold out two closed fists. Ask her to pick one. Open it. If empty, she must shout 'Zero!'. If it has a coin, she counts it."
      ],
      parentTip: "Zero is a difficult abstract concept. It represents the 'absence' of quantity. Using food is highly effective because the disappearance is real and memorable."
    },
    literacy: {
      title: "Dictation & Tapping", duration: "20 min",
      objective: "Dictation of simple short-a words (AT, AM).",
      script: [
        "1. Explain 'Finger Tapping': Hold up non-writing hand. Touch thumb to index for first sound, thumb to middle for second.",
        "2. Teacher says: 'The word is AT.'",
        "3. Student Taps: /ă/ (index) ... /t/ (middle).",
        "4. Student Writes: Write the sounds she just heard on lined paper.",
        "5. Repeat with 'AM'.",
        "6. EXTENSION (If quick): 'Switch Roles'. Ask her to tap the sounds for 'AM' and see if YOU can write it. Make a mistake on purpose (write 'om') and see if she catches it."
      ],
      parentTip: "Tapping is the 'Physical Keyboard' for the brain. It separates the sounds so she doesn't miss one. If she misspells, ask: 'Tap it again. What was the second sound?'"
    },
    handwriting: {
      title: "Copy Words", duration: "10 min",
      objective: "Copy 'at' and 'am'.",
      script: [
        "1. Write 'at' and 'am' clearly at the top of the page.",
        "2. Have her copy them below.",
        "3. Focus on the 'connector' (spacing). The letters should be close but not touching."
      ]
    },
    science: {
      title: "Science: Roots", duration: "15 min",
      objective: "Observe tree roots.",
      script: [
        "1. Look at a picture of a tree with roots (or go outside to a big tree).",
        "2. Analogy: 'Roots are like straws. They sit in the dirt and drink the water for the tree.'",
        "3. Ask: 'Why don't trees fall over in the wind?' (Roots hold them like anchors).",
        "4. Show her a picture of a carrot. Explain that a carrot is actually a big root."
      ]
    },
    portfolio: {
      title: "Roots", duration: "15 min",
      objective: "Draw tree roots.",
      script: [
        "1. Draw a tree in the Journal.",
        "2. Draw the roots going deep underground.",
        "3. Color the roots brown and the leaves green.",
        "4. Trace the label: 'Roots' (Teacher writes first)."
      ]
    }
  },
  { // FRIDAY - ASSESSMENT DAY ONLY
    dayOffset: 4,
    fridayMeeting: {
      mathsCheck: ["Write 1-5 correctly", "Identify Zero"],
      literacyCheck: ["Recite 3 sounds of A", "Spell AT"],
      lifeSkillsCheck: ["Pack Academy Bag (Water/Journal)", "Put on shoes independently"], // Added Executive Function tracking
      speechTopic: "Tell us two things about plants.",
      debateTopic: "Would you rather have a pet dog or a pet dragon?"
    }
  }
];

// --- INTERIM BOOTCAMP CURRICULUM (NO BOOKS - DEFAULT FOR WEEK 1 & 2) ---
const INTERIM_TEMPLATE: any[] = [
  { // MONDAY - SPANISH DAY
    dayOffset: 0,
    maths: {
      title: "Bootcamp: Pasta Method", duration: "20 min",
      objective: "Establishing Quantity without Workbooks.",
      script: [
        "1. Go to the kitchen. Get a handful of dried pasta (penne or fusilli).",
        "2. Ask Mia to count out exactly 5 pieces. '1, 2, 3, 4, 5'.",
        "3. Open the app's 'Prep Station' (in the lesson card).",
        "4. Click 'Create Worksheet' -> In the prompt, ensure it says 'Number 1-5 Tracing'.",
        "5. While it generates, ask her to arrange the pasta in a line, then in a circle. Ask: 'Is it still 5?' (Conservation of Number).",
        "6. Print the worksheet. Have her complete it with a pencil.",
        "7. EXTENSION (If quick): 'Pasta Patterns'. Arrange pasta in a pattern (Vertical, Horizontal, Vertical...). Ask her to finish the sequence."
      ],
      parentTip: "This is pure 'Concrete' learning. The physical sensation of holding 5 pasta shapes builds a stronger brain connection than looking at a book."
    },
    literacy: {
      title: "Bootcamp: Sound of A", duration: "20 min",
      objective: "Phonemic Awareness (Oral Only).",
      script: [
        "1. No flashcards needed. Just your voice.",
        "2. Say /a/ (apple). Ask: 'Can you find something in this room that starts with /a/?' (Apple, Ant, Arm).",
        "3. Pour salt onto a baking tray (or use the Art Sand).",
        "4. Draw a large 'a' in the salt with your finger. Say '/a/'.",
        "5. Shake the tray to erase. Have her do it 5 times, saying the sound each time.",
        "6. Check: Does she start at 2 o'clock (the side) or the top? Correct her if she starts at the bottom.",
        "7. EXTENSION (If quick): 'Tickle Trace'. Draw the letter 'a' on her back with your finger. Can she guess what letter you are writing?"
      ],
      parentTip: "The salt tray is actually better than a pencil for beginners. The friction creates a memory in the fingertip."
    },
    handwriting: {
      title: "Bootcamp: Circles", duration: "10 min",
      objective: "Anti-Clockwise Motion.",
      script: [
        "1. Use the 'Prep Station' to generate a 'Circle Tracing' sheet.",
        "2. Watch her direction carefully. She MUST go anti-clockwise (start at 2 o'clock, go up to 12).",
        "3. If she goes clockwise, stop her gently. 'No, we go the other way. Like a racing car going backwards.'",
        "4. Most letters (a, c, d, g, o, q) are anti-clockwise circles. This unlocks them all."
      ]
    },
    spanish: {
      title: "Bootcamp: Hola", duration: "15 min",
      objective: "Oral Confidence.",
      pronunciation: ["Hola", "Gracias"],
      script: [
        "1. No book needed. Just interaction.",
        "2. Teach 'Hola' (Hello) and 'Gracias' (Thank you).",
        "3. Rule: For the next 10 minutes, we can only speak Spanish words or use hand signals.",
        "4. Play a game of 'pass the ball'. You must say 'Hola' when you catch it.",
        "5. If she drops it, say 'Gracias' when she picks it up."
      ]
    },
    portfolio: {
      title: "Bootcamp Launch", duration: "15 min",
      objective: "Start the journey.",
      script: [
        "1. Use a blank piece of paper if the Journal hasn't arrived.",
        "2. Draw a picture of 'My School' (It can be the kitchen table).",
        "3. Adult writes: 'Bootcamp Day 1' at the top.",
        "4. Child traces over the adult writing with a colored pencil."
      ]
    }
  },
  { // TUESDAY - SCIENCE DAY
    dayOffset: 1,
    maths: {
      title: "Bootcamp: Making 5", duration: "20 min",
      objective: "Introduction to Number Bonds.",
      script: [
        "1. Get the pasta again. Count 5 pieces.",
        "2. Get two small bowls.",
        "3. Put 3 pasta shapes in one bowl, 2 in the other.",
        "4. Ask: 'Do we still have 5 altogether?' (Yes).",
        "5. Move them: 4 in one, 1 in the other. 'Still 5?'",
        "6. Click 'Prep Station' -> Generate 'Number Bonds to 5 Worksheet'. Print and complete.",
        "7. EXTENSION (If quick): 'The Hiding Game'. Hide 2 of the 5 pasta pieces under a napkin. Show her the 3 remaining. Ask: 'How many are hiding?'"
      ]
    },
    literacy: {
      title: "Bootcamp: Sound of B", duration: "20 min",
      objective: "Phonemic Awareness /b/.",
      script: [
        "1. Salt Tray: Draw 'b'. 'Start at the top, dive down, swim up and over.'",
        "2. Have her trace it 5 times in the salt.",
        "3. Oral Game: 'I spy with my little eye something starting with /b/.' (Ball, Bed, Book).",
        "4. Prep Station: Generate 'Letter B Coloring Page'. Allow her to color it in while listening to music.",
        "5. EXTENSION (If quick): 'Bounce B'. Bounce a ball back and forth. Every time you catch it, you have to say a word starting with B."
      ]
    },
    handwriting: {
      title: "Bootcamp: Lines", duration: "10 min",
      objective: "Vertical Control.",
      script: [
        "1. Generate 'Straight Line Tracing' via Prep Station.",
        "2. Focus: Start at the top, go down. Never start at the bottom.",
        "3. Analogy: 'Rain falls down. It doesn't fall up.'",
        "4. Check her grip. Is she holding the pencil like a fist? Use the 'Pinch and Flip' trick."
      ]
    },
    science: {
      title: "Bootcamp: Nature Walk", duration: "15 min",
      objective: "Observation Skills.",
      script: [
        "1. Go outside. Find 3 different leaves.",
        "2. Bring them inside to the table.",
        "3. Talk about how they are different (Shape, Color, Size).",
        "4. No writing, just looking and talking. Ask: 'Which one is the biggest?'"
      ]
    },
    portfolio: {
      title: "Leaf Rubbing", duration: "15 min",
      objective: "Art/Science overlap.",
      script: [
        "1. Put the leaf under a piece of paper.",
        "2. Take a crayon (remove the wrapper).",
        "3. Rub the side of the crayon over the paper to see the veins appear.",
        "4. Explain: 'Veins carry water, like straws.'"
      ]
    }
  },
  { // WEDNESDAY - SPANISH DAY
    dayOffset: 2,
    maths: {
      title: "Bootcamp: Ten Frames", duration: "20 min",
      objective: "Visualizing numbers.",
      script: [
        "1. Draw a 2x5 grid on paper (or generate 'Ten Frame' via Prep Station).",
        "2. Place 3 pasta shapes in the grid, starting from the top left.",
        "3. Ask: 'How many empty spots in the top row?'",
        "4. Fill it to 5. 'Now the top row is full.'",
        "5. Repeat with numbers 1 to 5. Always fill top row first, left to right.",
        "6. EXTENSION (If quick): 'Fill the Bus'. Pretend the Ten-Frame is a bus. 3 people get on. Then 2 more get on. How many people on the bus? (Use pasta as people)."
      ]
    },
    literacy: {
      title: "Bootcamp: Sound of C", duration: "20 min",
      objective: "Hard C /k/ sound.",
      script: [
        "1. Salt Tray: 'c' is a curly caterpillar. Start at 2 o'clock, curl around.",
        "2. Note: We teach the Hard C sound (/k/ as in Cat) first.",
        "3. Ask: 'Can you say /k/?'",
        "4. Prep Station: Generate 'Letter C Worksheet'.",
        "5. Check: Ensure she starts at the top, not the bottom.",
        "6. EXTENSION (If quick): 'Crunchy C'. Go to the kitchen. Find crunchy foods (Carrot, Cracker, Cucumber). Eat them while saying /k/ /k/ /k/."
      ]
    },
    handwriting: {
      title: "Bootcamp: Name", duration: "10 min",
      objective: "Writing own name.",
      script: [
        "1. Write her name in yellow highlighter on blank paper.",
        "2. Have her trace it with a pencil.",
        "3. Watch the grip. 'Pinch and tuck.'",
        "4. Repeat 5 times.",
        "5. Don't worry about size yet, just the shape."
      ]
    },
    spanish: {
      title: "Bootcamp: Numbers", duration: "15 min",
      objective: "Uno, Dos, Tres.",
      pronunciation: ["Uno", "Dos", "Tres"],
      script: [
        "1. Stand up.",
        "2. Count 3 jumps. 'Uno, Dos, Tres!'",
        "3. Count 3 pasta shapes in Spanish.",
        "4. Video: If allowed, find a 'Spanish Numbers Song' on YouTube (just 2 mins)."
      ]
    },
    portfolio: {
      title: "My Name", duration: "15 min",
      objective: "Pride in identity.",
      script: [
        "1. Generate 'Name Tracing' worksheet in Prep Station (Type her name in the prompt).",
        "2. Decorate the first letter with colors.",
        "3. Paste into journal (or keep in folder)."
      ]
    }
  },
  { // THURSDAY - SCIENCE DAY
    dayOffset: 3,
    maths: {
      title: "Bootcamp: Zero", duration: "20 min",
      objective: "The concept of nothing.",
      script: [
        "1. Put 3 pasta shapes on the table.",
        "2. Take away 1. 'How many?' (2).",
        "3. Take away 1. 'How many?' (1).",
        "4. Take away 1. 'How many?' (Zero).",
        "5. Draw a big '0' on paper. It looks like an empty hole.",
        "6. Prep Station: Generate 'Number 0 Worksheet' and complete.",
        "7. EXTENSION (If quick): 'Blast Off'. Crouch down. Count backwards: 5, 4, 3, 2, 1... Zero! Jump up and yell 'Blast Off!'."
      ]
    },
    literacy: {
      title: "Bootcamp: Review", duration: "20 min",
      objective: "A, B, C Consolidation.",
      script: [
        "1. Lay out 3 pieces of paper on the floor. Write A, B, C on them.",
        "2. Say a sound (e.g. /b/). Have her jump on the B paper.",
        "3. Say /a/. Jump on A.",
        "4. Kinesthetic learning anchors the memory.",
        "5. Go faster!",
        "6. EXTENSION (If quick): 'Letter Race'. Put the letter papers at the other end of the room. Call out a sound. She has to run, grab the correct paper, and bring it back."
      ]
    },
    handwriting: {
      title: "Bootcamp: Grip Check", duration: "10 min",
      objective: "Fixing the Fist.",
      script: [
        "1. This session is purely about holding the pencil.",
        "2. Do not worry about what she writes.",
        "3. Teach the 'Pinch and Flip' trick: Pinch the sharp end, then flip it back onto the hand.",
        "4. Scribble freely, but stop every time the grip slips to a fist."
      ]
    },
    science: {
      title: "Bootcamp: Sink/Float", duration: "15 min",
      objective: "Physics intro.",
      script: [
        "1. Fill a large bowl with water.",
        "2. Find random objects (Lego, Spoon, Leaf, Rock).",
        "3. Guess: Will it sink or float?",
        "4. Test it.",
        "5. Sort them into two piles: Sinkers and Floaters."
      ]
    },
    portfolio: {
      title: "Sink or Float", duration: "15 min",
      objective: "Recording data.",
      script: [
        "1. Draw a line down the middle of a page.",
        "2. Draw the 'Floaters' on top (like water).",
        "3. Draw the 'Sinkers' at the bottom.",
        "4. Label 'Float' and 'Sink' (Trace over adult writing)."
      ]
    }
  },
  { // FRIDAY
    dayOffset: 4,
    // REMOVED STANDARD LESSONS FOR ASSESSMENT FOCUS
    fridayMeeting: {
      mathsCheck: ["Count to 5 objects", "Write 1-3 correctly"],
      literacyCheck: ["Say sounds for a, b, c", "Recognize Name"],
      lifeSkillsCheck: ["Tidy up pasta", "Push chair in"],
      speechTopic: "What sinks and what floats?",
      debateTopic: "Is blue a better color than red?"
    }
  }
];

// Helper to generate dynamic dates
export const getScheduleForWeek = (startDate: string): DailyScheduleEntry[] => {
  const schedule: DailyScheduleEntry[] = [];
  const start = new Date(startDate);
  
  // DEFAULT TO BOOTCAMP FOR THE FIRST 2 WEEKS (Weeks 1 & 2 of Feb)
  // Book Curriculum starts from Week 3 (Feb 16, 2026 onwards)
  const isBookWeek = new Date(startDate) >= new Date("2026-02-16");
  
  const TEMPLATE_TO_USE = isBookWeek ? BOOK_BASED_TEMPLATE : INTERIM_TEMPLATE;

  for (let i = 0; i < 7; i++) {
    const current = new Date(start);
    current.setDate(start.getDate() + i);
    const dateStr = current.toISOString().split('T')[0];
    
    const dayOfWeek = current.getDay(); 
    const adjustedIndex = dayOfWeek === 0 ? 6 : dayOfWeek - 1;

    const templateDay = TEMPLATE_TO_USE.find(t => t.dayOffset === adjustedIndex);
    
    if (templateDay) {
      schedule.push({
        ...templateDay,
        date: dateStr,
        day: current.toLocaleDateString('en-US', { weekday: 'long' }),
        isRestDay: false
      });
    } else {
      schedule.push({
        date: dateStr,
        day: current.toLocaleDateString('en-US', { weekday: 'long' }),
        isRestDay: true
      });
    }
  }
  
  return schedule;
};