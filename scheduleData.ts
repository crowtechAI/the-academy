
import { DailyScheduleEntry } from './types';

// --- WEEK 1: THE FOUNDATIONS (Dimensions p1-10) ---
// RHYTHM: Maths -> Literacy -> Hand -> Rotation -> Portfolio
const WEEK_1_SEQUENCE: any[] = [
  { 
    dayOffset: 0, // MONDAY
    maths: { 
      title: "CPA: Numbers to 10", duration: "20 min", 
      objective: "Connect concrete sets to pictorial numerals (p1-2).", 
      script: [
        "DO: Place a mixed pile of pasta/counters on the table.",
        "ASK: 'Can you show me 3 pasta shells?'",
        "CHECK: Does she count 1-by-1 (touching each) or does she try to grab a group?",
        "DO: Open Dimensions Workbook 1A to Page 1.",
        "ASK: Point to the cupcakes. 'How many cupcakes can you see?'",
        "DO: Guide her hand to touch each cupcake as she counts. Don't let her just nod.",
        "DO: Turn to Page 2.",
        "ACTION: Have her color exactly 4 radishes. Use a distinct color for each one."
      ],
      parentTip: "If she counts too fast and makes mistakes, hold her hand and make her touch the object while saying the number."
    }, 
    literacy: { 
      title: "OG Phonics: Phonogram A", duration: "20 min", 
      objective: "Master the 3 sounds of A using multi-sensory tools.", 
      script: [
        "SAY: 'Today we are learning the sound /a/.' (Make the short 'a' sound like Apple).",
        "DO: Pour sand into the tray.",
        "SAY: 'Watch me write it first.'",
        "DO: Draw 'a' in the sand. Narrate: 'Start at 2 o'clock. Go round to 10, 8, 6... up to connect... and down to the line.'",
        "ACTION: Have her trace your line in the sand 3 times.",
        "SAY: 'A makes three sounds: /ă/ like apple, /ā/ like lake, /ä/ like father.'",
        "ASK: 'Can you say the three sounds back to me?'"
      ],
      parentTip: "Orton-Gillingham focus: Never use the letter name 'Ay'. Only the sounds."
    },
    handwriting: {
      title: "Page 4: Straight Lines (l, t, i)", duration: "10 min",
      objective: "Vertical control: Start at top, down to line.",
      script: [
        "DO: Open Schofield & Sims to Page 4.",
        "SAY: 'We are making rain. Rain falls straight down.'",
        "DO: Draw a vertical line on a scrap paper. 'Start at the top. Fall down to the line.'",
        "ACTION: Have her complete the row of 'l'.",
        "CHECK: Did she start at the bottom? Stop her immediately. 'Oh! Rain doesn't fall up. Start at the top.'",
        "ACTION: Complete 't' and 'i'."
      ]
    },
    spanish: { 
      title: "Skoldo: Page 1 Colors", duration: "15 min", 
      objective: "Vocabulary: Rojo, Verde, Amarillo, Azul.", 
      script: [
        "DO: Open Skoldo Elementary to Page 1.",
        "ASK: Point to the Poppy. 'What color is this?'",
        "SAY: 'In Spanish, Red is Rojo.' (Row-Ho).",
        "ASK: Point to the Sun. 'Amarillo.' (Am-a-ree-yo).",
        "ACTION: Have her use crayons to match the Spanish words to the pictures."
      ],
      pronunciation: ["Rojo", "Verde", "Amarillo", "Azul"]
    },
    portfolio: {
      title: "Sand Tray Evidence", duration: "15 min",
      objective: "Capture the formation of 'a'.",
      script: [
        "DO: Have her draw her best 'a' in the sand tray.",
        "ACTION: Take a photo for the portfolio.",
        "SAY: 'Tell me the 3 sounds of A while I take the picture.'"
      ]
    },
    history: {
        title: "SOTW: The Earliest People", duration: "Audio",
        objective: "Understand the concept of a Nomad.",
        script: [
            "SAY: 'Thousands of years ago, people didn't have houses. They followed the herds.'",
            "DO: Play SOTW Vol 1 Chapter 1 (Nomads) while driving/cooking.",
            "ASK: 'Why did they live in tents instead of brick houses?' (Answer: To move easily)."
        ]
    }
  },
  { 
    dayOffset: 1, // TUESDAY
    maths: { 
      title: "CPA: The Concept of 0", duration: "20 min", 
      objective: "Identify zero as an empty set; subitize 10-frames (p3-6).", 
      script: [
        "DO: Show an empty plate.",
        "ASK: 'How many cookies are on this plate?'",
        "SAY: 'Zero. Zero means nothing is there.'",
        "DO: Open Workbook to Page 3.",
        "ASK: Point to the empty jar card. 'Which number matches this?'",
        "DO: Page 4 (Beach Scene).",
        "ASK: 'Find 6 seagulls. Count them out loud.'",
        "CHECK: Verify she touches each bird as she counts."
      ] 
    }, 
    literacy: { 
      title: "OG Review: Phonogram A", duration: "20 min", 
      objective: "Recalling the 3 sounds.", 
      script: [
        "SAY: 'What was our sound from yesterday?'",
        "ACTION: Air-write 'a' with big arm movements.",
        "SAY: 'Start at 2 o'clock... round to 6... up to 12... down.'",
        "DO: Play 'I Spy'. Find 3 things in the room that have an /a/ sound."
      ] 
    },
    handwriting: {
      title: "Page 5: Curves (c, o, a)", duration: "10 min",
      objective: "Anti-clockwise motion: Over the top and round.",
      script: [
        "SAY: 'Now we make curves. Think of a clock.'",
        "DO: Draw a clock face. specificy 2 o'clock.",
        "SAY: 'Start at 2. Go up and over to 10, then round to 6.'",
        "ACTION: Practice the letter 'c' on Page 5.",
        "CHECK: Ensure she goes ANTI-CLOCKWISE (Left). Correct immediately if she goes clockwise."
      ]
    },
    science: { 
      title: "Usborne: Living Things (p16)", duration: "15 min", 
      objective: "Biology Intro: Living vs Non-Living.", 
      script: [
        "DO: Open Usborne Encyclopedia to Page 16.",
        "ASK: Point to the Barracuda. 'Is this fish alive?'",
        "SAY: 'Living things do 3 things: They move, they grow, and they eat.'",
        "ASK: 'Is a car alive? It moves.' (Answer: No, it doesn't grow).",
        "ACTION: Go to the window. Find 3 living things outside."
      ] 
    },
    portfolio: {
      title: "Living vs Non-Living", duration: "15 min",
      objective: "Categorization.",
      script: [
        "DO: Draw a line down the middle of the Moleskine page.",
        "ACTION: Draw one living thing on the left (e.g. a Tree).",
        "ACTION: Draw one non-living thing on the right (e.g. a Ball)."
      ]
    }
  },
  { 
    dayOffset: 2, // WEDNESDAY
    maths: { 
      title: "CPA: Order & Staircases", duration: "20 min", 
      objective: "Sequence numbers 1-10 and identify +1/-1 (p7-8).", 
      script: [
        "DO: Build a staircase with Lego (1 block, then a stack of 2, then 3).",
        "ASK: 'Walk your fingers up the stairs. Count 1, 2, 3...'",
        "DO: Open Workbook to Page 7.",
        "ACTION: Fill in the missing numbers on the staircase grid.",
        "DO: Page 8.",
        "ASK: Point to the 7. 'What is 1 more than 7?'",
        "SAY: 'Blast off! Count backwards from 10 to 0.'"
      ] 
    },
    literacy: { 
      title: "OG Phonics: Phonogram C", duration: "20 min", 
      objective: "Hard sound of /k/.", 
      script: [
        "SAY: 'This letter is C. It makes the sound /k/ like Cat.'",
        "TIP: Do not teach the soft 's' sound yet (like City). Just /k/.",
        "DO: Use the sand tray.",
        "SAY: 'Start at 2 o'clock. Curve around to 6.'",
        "ACTION: Find 5 things in the room that start with /k/. (Cup, Cat, Car...)",
        "ACTION: Tap out /k/ - /a/ - /t/."
      ] 
    },
    handwriting: {
      title: "Page 6: Down-Up-Over (r, n, m, p)", duration: "10 min",
      objective: "One-stroke flow without lifting pencil.",
      script: [
        "SAY: 'These letters are special. We do not lift the pencil.'",
        "DO: Demo 'r' on paper. 'Down, UP the same line, and hook.'",
        "ACTION: Have her trace 'r' in the air with her finger.",
        "ACTION: Complete the row of 'r' and 'n' on Page 6.",
        "CHECK: Watch for 'lifting'. The pencil must stay on the paper."
      ]
    },
    spanish: { 
      title: "Skoldo: Page 1 Review", duration: "15 min", 
      objective: "Recall Colors.", 
      script: [
        "DO: Point to things in the room.",
        "ASK: 'Is this Rojo or Azul?'",
        "ACTION: Color the flag on Skoldo Page 1.",
        "SAY: 'The top stripe is Rojo. The middle is Amarillo.'"
      ],
      pronunciation: ["Rojo", "Verde", "Amarillo", "Azul"]
    },
    portfolio: {
        title: "Number Staircase", duration: "15 min",
        objective: "Visualizing quantity.",
        script: [
            "DO: Take a photo of the Lego staircase you built in Maths.",
            "ACTION: Upload to portfolio."
        ]
    }
  },
  { 
    dayOffset: 3, // THURSDAY
    maths: { 
      title: "CPA: Comparing Numbers", duration: "20 min", 
      objective: "Identify 'more' vs 'fewer' using language of comparison (p9-10).", 
      script: [
        "DO: Put 7 cars in one pile, 3 in another.",
        "ASK: 'Which pile has MORE?'",
        "DO: Open Workbook to Page 9.",
        "ACTION: Count the strawberries. Count the blueberries.",
        "SAY: '7 is GREATER than 3. 3 is LESS than 7.'",
        "ACTION: Complete the Sea Creature challenge on Page 10."
      ] 
    }, 
    literacy: { 
      title: "OG Blending: Tapping", duration: "20 min", 
      objective: "Begin auditory blending of CVC words.", 
      script: [
        "SAY: 'I am going to speak in robot code. Can you guess the word?'",
        "SAY: '/c/ - /a/ - /t/.' (Pause between sounds).",
        "ASK: 'What did I say?'",
        "DO: Show her the 'Tapping' technique. Left hand up. Touch thumb to index finger for first sound.",
        "ACTION: Tap out 'M-A-T'. Thumb-Index (/m/), Thumb-Middle (/a/), Thumb-Ring (/t/).",
        "ACTION: Sky-write the letter 'a' while saying /a/."
      ] 
    },
    handwriting: {
      title: "Page 7: Tall Starts (h, b, k)", duration: "10 min",
      objective: "Ascenders starting from the top line.",
      script: [
        "SAY: 'These are tall letters. They start way up high.'",
        "DO: Draw lines on paper. Mark the 'Sky' (top line).",
        "ACTION: Draw 'h'. Start at Sky, go down to Ground, up to Middle, and hump.",
        "ACTION: Complete Page 7 rows.",
        "CHECK: Is the stick tall enough? It must touch the top line."
      ]
    },
    science: {
        title: "Nature Walk", duration: "15 min",
        objective: "Observation.",
        script: [
            "DO: Go into the garden.",
            "ASK: 'Find me one thing that is growing.'",
            "ASK: 'Find me one thing that is NOT alive (a stone).'",
            "ACTION: Bring the stone back to the desk."
        ]
    },
    portfolio: {
        title: "Tapping Video", duration: "15 min",
        objective: "Capture blending technique.",
        script: [
            "DO: Record a 10s video of her tapping out 'C-A-T'.",
            "CHECK: Is she using her non-writing hand?"
        ]
    },
    history: {
        title: "SOTW: Cave Paintings", duration: "Audio",
        objective: "Understand how early people recorded history.",
        script: [
            "ASK: 'How did Nomads tell stories if they didn't have books?'",
            "SAY: 'They painted on cave walls.'",
            "DO: Tape a piece of paper under the dining table (The Cave).",
            "ACTION: Have her lie on her back and draw a buffalo/horse with a crayon upside down.",
            "TIP: This is great for shoulder stability!"
        ]
    }
  },
  { 
    dayOffset: 4, 
    fridayMeeting: { 
      mathsCheck: ["Identify '1 more than 7'", "Count backward from 10", "Subitize a 5-dot pattern"], 
      literacyCheck: ["Sounds of A (ă, ā, ä)", "Tap the word 'at'", "Form 'a' clockwise (No! Catch errors)"], 
      lifeSkillsCheck: ["Pack backpack for Sunday", "Identify 3 living things"], 
      speechTopic: "Why did Nomads move so much?", 
      debateTopic: "Should kids choose their own bedtime?" 
    } 
  }
];

// --- WEEK 2: THE LOGIC OF "C" & NUMBER ORDER ---
const WEEK_2_SEQUENCE: any[] = [
  { 
    dayOffset: 0, 
    maths: { 
      title: "Lesson 1: Numbers to 10", duration: "20 min", 
      objective: "Counting 6-10. Fix the number 5 reversal.", 
      script: [
        "DO: Put out 10 counters. Have her count them one by one.",
        "SAY: 'Let's look at the numbers 6 to 10.'",
        "ACTION: Practice writing 5, 6, 7 on the whiteboard.",
        "CHECK: Is she reversing the number 5? If so, stop. 'Hat, neck, big fat tummy.'",
        "DO: Complete Dimensions 1A Lesson 1 (6-10 review)."
      ] 
    }, 
    literacy: { 
      title: "Phonogram 'C'", duration: "20 min", 
      objective: "Intro the 2 sounds: /k/ and /s/.", 
      script: [
        "SAY: 'Today we learn C. It makes two sounds: /k/ like cat, and /s/ like city.'",
        "DO: Bring out the Sand Tray.",
        "ACTION: Draw 'c' in the sand. Say '/k/, /s/' as you draw it.",
        "ACTION: Have her trace it 3 times while saying the sounds."
      ] 
    },
    handwriting: {
      title: "Trace 'c'", duration: "10 min",
      objective: "Midpoint, roll around, stop.",
      script: [
        "SAY: 'We are going to write our new sound on paper.'",
        "DO: Draw a starting dot just below the top line.",
        "SAY: 'Start at the dot. Roll up, around, and stop at the bottom.'",
        "ACTION: Complete a row of 'c' on lined paper.",
        "CHECK: Ensure she goes counter-clockwise."
      ]
    },
    spanish: { 
      title: "Skoldo Page 3 (Numbers 1-5)", duration: "15 min", 
      objective: "Learn to count to 5 in Spanish.", 
      script: [
        "DO: Open Skoldo to Page 3.",
        "SAY: 'Uno, Dos, Tres, Cuatro, Cinco.'",
        "ACTION: Have her repeat each number.",
        "DO: Place 5 items on the table.",
        "ACTION: Count them together in Spanish."
      ],
      pronunciation: ["Uno", "Dos", "Tres", "Cuatro", "Cinco"]
    },
    portfolio: {
      title: "Cinco Apples", duration: "15 min",
      objective: "Draw 5 red apples and label them.",
      script: [
        "DO: Open the Moleskine journal.",
        "ACTION: Draw 5 red apples.",
        "ACTION: Underneath, trace or copy the word 'Cinco'."
      ]
    }
  },
  { 
    dayOffset: 1, 
    maths: { 
      title: "Lesson 2: The Number 0", duration: "20 min", 
      objective: "Concept: 'None'.", 
      script: [
        "DO: Hold an empty plate.",
        "ASK: 'How many cookies are on this plate?'",
        "SAY: 'Zero. Zero means none. It is a real number!'",
        "ACTION: Complete Dimensions 1A Lesson 2.",
        "CHECK: Ensure she can identify an empty set as '0' on paper."
      ] 
    }, 
    literacy: { 
      title: "Review 'C'", duration: "20 min", 
      objective: "Reinforce sounds and recognition.", 
      script: [
        "ASK: 'What were the two sounds for C?' (/k/, /s/).",
        "DO: Walk around the room.",
        "ACTION: Find 3 things that start with the /k/ sound (Cup, Cat, Car, Coat).",
        "ACTION: Air-write 'c' with big arm movements."
      ] 
    },
    handwriting: {
      title: "Trace '0' and 'c'", duration: "10 min",
      objective: "Reinforce circular counter-clockwise motion.",
      script: [
        "SAY: 'Zero and C start the exact same way.'",
        "DO: Show how '0' is just a 'c' that closes at the top.",
        "ACTION: Write a row of alternating 'c' and '0'.",
        "CHECK: Watch the starting point. It must be at 2 o'clock, going left."
      ]
    },
    science: { 
      title: "Usborne p.16 (Living Things)", duration: "15 min", 
      objective: "Am I living? Is the table living?", 
      script: [
        "DO: Open Usborne Encyclopedia to Page 16.",
        "SAY: 'Living things grow, need food, and reproduce.'",
        "ASK: 'Am I living?' (Yes). 'Is the table living?' (No).",
        "ASK: 'How do we know the table isn't living?' (It doesn't eat or grow)."
      ] 
    },
    portfolio: {
      title: "Living vs Non-Living", duration: "15 min",
      objective: "Draw a living thing and a non-living thing.",
      script: [
        "DO: Draw a line down the middle of the page.",
        "ACTION: On the left, draw a living thing (e.g., a Cat).",
        "ACTION: On the right, draw a non-living thing (e.g., a Car)."
      ]
    }
  },
  {
    dayOffset: 2,
    maths: {
      title: "Lesson 3: Order Numbers", duration: "20 min",
      objective: "Staircase 1-10. Use Number Cards.",
      script: [
        "DO: Give her physical number cards 1 to 10 mixed up.",
        "ACTION: Have her order them from smallest to largest on the floor.",
        "DO: Use Lego blocks to build a staircase underneath the numbers (1 block under 1, 2 under 2...).",
        "SAY: 'Look how it goes up by one each time.'",
        "ACTION: Complete Dimensions 1A Lesson 3."
      ]
    },
    literacy: {
      title: "Blending CAT, CAP, CAN", duration: "20 min",
      objective: "Tap the sounds.",
      script: [
        "DO: Write C - A - T on the whiteboard.",
        "SAY: 'Let's tap the sounds.'",
        "ACTION: Tap thumb-to-index (/k/), thumb-to-middle (/a/), thumb-to-ring (/t/).",
        "ACTION: Blend it together: 'CAT'.",
        "ACTION: Erase T, write P. Tap and blend 'CAP'. Repeat for 'CAN'."
      ]
    },
    handwriting: {
      title: "Write 'cat'", duration: "10 min",
      objective: "Connect letters into a word.",
      script: [
        "SAY: 'Now we write the word we just read.'",
        "DO: Write 'cat' clearly on the line.",
        "SAY: 'Notice how c and a stay in the middle, but t reaches up high.'",
        "ACTION: Have her copy 'cat' three times."
      ]
    },
    spanish: {
        title: "Skoldo Page 4 (Numbers 6-10)", duration: "15 min",
        objective: "Numbers 6-10.",
        script: [
            "DO: Open Skoldo to Page 4.",
            "SAY: 'Seis, Siete, Ocho, Nueve, Diez.'",
            "ACTION: Match the numbers to the pictures on the page.",
            "ACTION: Count all 10 fingers in Spanish."
        ],
        pronunciation: ["Seis", "Siete", "Ocho", "Nueve", "Diez"]
    },
    portfolio: {
        title: "Number Staircase", duration: "15 min",
        objective: "Draw a number staircase 1 to 10.",
        script: [
            "DO: Open the journal.",
            "ACTION: Draw the Lego staircase you built earlier.",
            "ACTION: Write the numbers 1-10 inside the steps."
        ]
    }
  },
  {
      dayOffset: 3,
      maths: {
          title: "Lesson 4: Comparing Numbers", duration: "20 min",
          objective: "More vs Fewer.",
          script: [
              "DO: Make a pile of 8 counters and a pile of 3 counters.",
              "ASK: 'Which pile has MORE?'",
              "SAY: '8 is greater than 3.'",
              "ASK: 'Which pile has FEWER?'",
              "ACTION: Complete Dimensions 1A Lesson 4."
          ]
      },
      literacy: {
          title: "Dictation: CAP", duration: "20 min",
          objective: "Translate sound to symbol independently.",
          script: [
              "SAY: 'I am going to say a word. You tap it out, then write it.'",
              "SAY: 'CAP.'",
              "ACTION: Watch her tap /k/ - /a/ - /p/.",
              "CHECK: Did she write it correctly? If she wrote C-A-T, say 'Check the last sound.'"
          ]
      },
      handwriting: {
        title: "Write 'cap'", duration: "10 min",
        objective: "Reinforce descender in 'p'.",
        script: [
          "DO: Draw guidelines on the whiteboard.",
          "SAY: 'Watch the letter p. Its tail hangs under the water.'",
          "ACTION: Have her write 'cap' twice, ensuring the 'p' goes below the baseline."
        ]
      },
      science: {
        title: "Nature Walk", duration: "15 min", 
        objective: "Find 'Living Things' outside.", 
        script: [
            "DO: Go into the garden or park.",
            "ASK: 'Find me two living things.' (e.g., a tree, a bird, a bug).",
            "ASK: 'Find me two non-living things.' (e.g., a rock, a bench).",
            "ACTION: Collect one safe natural item to take back inside."
        ]
      },
      history: {
        title: "SOTW Ch 1", duration: "Audio",
        objective: "Nomads and Cave Paintings.",
        script: [
            "DO: Play SOTW Volume 1, Chapter 1 while in transit or eating.",
            "SAY: 'Listen to how the first people didn't have houses.'",
            "ASK: 'What did they paint on the cave walls?'"
        ]
      },
      portfolio: {
        title: "Nature Walk Find", duration: "15 min",
        objective: "Glue in a leaf or feather.",
        script: [
            "DO: Take the item found on the walk.",
            "ACTION: Tape or glue it into the Moleskine journal.",
            "ACTION: Label it (e.g., 'Leaf' or just 'L')."
        ]
      }
  },
  {
    dayOffset: 4,
    fridayMeeting: {
        mathsCheck: ["Order cards 1-10 independently.", "Write the number 0."],
        literacyCheck: ["Write the word 'CAT'.", "Write 'A' and say its 3 sounds."],
        lifeSkillsCheck: ["Pack backpack for Sunday.", "Sharpen pencils."],
        speechTopic: "Tell us the difference between Living and Non-Living things.",
        debateTopic: "Is it better to be a Nomad (move house every day) or live in a Cave (stay still)? Why?"
    }
  }
];

// --- WEEK 3: MASTERING BONDS (Pages 19-30) ---
const WEEK_3_SEQUENCE: any[] = [
  { 
    dayOffset: 0, // MONDAY
    maths: { 
      title: "Ex 3: Make 8", duration: "20 min", 
      objective: "Number bonds for 8 (p19-20).", 
      script: [
        "DO: Open Workbook to Page 19.",
        "ACTION: Match the 10-frames. If you see 6 dots, find the one with 2 dots.",
        "SAY: '6 and 2 make 8.'",
        "DO: Page 20 (The Bee Maze).",
        "SAY: 'Help the bee find the hive. Only pass through numbers that equal 8.'",
        "CHECK: Watch her use her fingers. If she struggles, get the counters out."
      ] 
    }, 
    literacy: { 
      title: "Phonogram O", duration: "20 min", 
      objective: "Two sounds (/ŏ/, /ō/).", 
      script: [
        "SAY: 'O has a second sound. It can say its name: /O/.'",
        "SAY: 'Like in NO, or GO.'",
        "ASK: 'Does FOX have the first sound or the second sound?' (Answer: First /o/).",
        "ACTION: Write 'cot', 'pot', 'top' on the whiteboard. Have her read them."
      ] 
    },
    handwriting: { 
      title: "Page 12: Alphabet Revision", duration: "10 min", 
      objective: "Flow and consistency.", 
      script: [
        "DO: Open Page 12.",
        "SAY: 'This is the whole alphabet. Write every letter beautifully.'",
        "CHECK: Stop her if she rushes. Quality over speed.",
        "ACTION: Write the words: 'skirt', 'boots', 'zip'."
      ] 
    },
    spanish: { 
      title: "Skoldo: Page 5 Review", duration: "15 min", 
      objective: "Colors & Numbers review.", 
      script: [
        "DO: Open Skoldo to Page 5.",
        "ACTION: Color the objects as instructed.",
        "ASK: 'What color is the dog?' (e.g. Rojo).",
        "ACTION: Practice counting 1-10 in Spanish together."
      ],
      pronunciation: ["Rojo", "Verde", "Azul"]
    },
    portfolio: {
      title: "Make 8 Mastery", duration: "15 min",
      objective: "Draw a number bond for 8.",
      script: [
        "DO: Open the Moleskine journal.",
        "ACTION: Draw a large circle with the number 8.",
        "ACTION: Draw two smaller circles branching off it. Write 5 and 3.",
        "ACTION: Draw 5 red dots and 3 blue dots to match."
      ]
    }
  },
  { 
    dayOffset: 1, // TUESDAY
    maths: { 
      title: "Ex 4: Make 9", duration: "20 min", 
      objective: "Missing addends (p21-22).", 
      script: [
        "DO: Give her 9 counters.",
        "ASK: 'Hide some in your hand. Show me the rest. I will guess how many you hid.'",
        "DO: Workbook Page 21.",
        "ACTION: Color the dots to make 9.",
        "DO: Page 22 (Chain Bond).",
        "SAY: 'This is a staircase. 9 breaks into 1 and...?' (8)."
      ] 
    }, 
    literacy: {
      title: "Reading CVC words", duration: "20 min",
      objective: "Fluency reading short O words.",
      script: [
        "DO: Write 'cot', 'dot', 'hot' on the whiteboard.",
        "SAY: 'Read these words. Tap the sounds if you need to.'",
        "ACTION: Point to each letter as she sounds them out.",
        "ASK: 'What rhymes with hot?' (cot, dot)."
      ]
    },
    handwriting: { 
      title: "Page 13: Copying a Rhyme", duration: "10 min", 
      objective: "Sentence spacing.", 
      script: [
        "SAY: 'Now we write a sentence. We need spaces between words.'",
        "ACTION: Copy: 'one two three four five'.",
        "TIP: Tell her to put her finger down after each word to make a space.",
        "ACTION: Copy: 'bees buzz around a hive'."
      ] 
    },
    science: { 
      title: "Usborne: Seeds (p21)", duration: "15 min", 
      objective: "Germination & Growth.", 
      script: [
        "DO: Open Usborne to Page 21.",
        "SAY: 'Every plant starts as a tiny seed.'",
        "ASK: 'How do seeds travel?' (Wind, Animals).",
        "DO: Wet a paper towel. Put it in a glass jar. Slide a bean between the glass and towel.",
        "SAY: 'We will watch this bean wake up.'",
        "CHECK: Place it in a sunny window."
      ] 
    },
    portfolio: {
      title: "Seed Diary", duration: "15 min",
      objective: "Draw the bean in the jar.",
      script: [
        "DO: Open the journal.",
        "ACTION: Draw the jar with the paper towel and bean.",
        "ACTION: Label it: 'Day 1'."
      ]
    }
  },
  { 
    dayOffset: 2, // WEDNESDAY
    maths: { 
      title: "Ex 5: Make 10 - Pt 1", duration: "20 min", 
      objective: "Friends of 10 (p23-24).", 
      script: [
        "SAY: 'Making 10 is the most important magic trick in math.'",
        "DO: Hold up 10 fingers. Put down 1.",
        "ASK: 'How many represent?' (9). 'So 1 and 9 make 10.'",
        "DO: Workbook Page 23.",
        "ACTION: Complete the 10-frames.",
        "DO: Page 24. Circle the pairs that make 10."
      ] 
    }, 
    literacy: {
      title: "Phonogram G", duration: "20 min",
      objective: "Two sounds (/g/, /j/).",
      script: [
        "SAY: 'This letter is G. It makes two sounds: /g/ like goat, and /j/ like gem.'",
        "DO: Write a 'g' in the sand tray.",
        "SAY: 'Start at 2 o'clock, go around like a C, up, and down for a fishhook tail.'",
        "ACTION: Practice drawing 'g' in the sand 3 times."
      ]
    },
    handwriting: { 
      title: "Page 14: Capitals A-O", duration: "10 min", 
      objective: "Capital heights.", 
      script: [
        "SAY: 'Capital letters are giants. They touch the Sky line.'",
        "ACTION: Trace A to O.",
        "CHECK: Ensure she doesn't make them small. They must be tall.",
        "ACTION: Write 'Ellie and Ben'. Capital E, Capital B."
      ] 
    },
    spanish: { 
      title: "Skoldo: Page 6 Animals", duration: "15 min", 
      objective: "Learn basic animal words.", 
      script: [
        "DO: Open Skoldo to Page 6.",
        "SAY: 'El Perro is dog. El Gato is cat.'",
        "ACTION: Have her point to the animals as you name them.",
        "ACTION: Sing the animal song from the CD/app."
      ],
      pronunciation: ["El Perro", "El Gato", "El Pájaro"]
    },
    portfolio: {
      title: "Friends of 10", duration: "15 min",
      objective: "Draw a rainbow of bonds to 10.",
      script: [
        "DO: Open the journal.",
        "ACTION: Draw a large rainbow arch.",
        "ACTION: Write 0 on one side, 10 on the other. Connect them with the top arc.",
        "ACTION: Repeat for 1 and 9, 2 and 8, etc."
      ]
    }
  },
  { 
    dayOffset: 3, // THURSDAY
    maths: { 
      title: "Ex 6: Make 10 - Pt 2", duration: "20 min", 
      objective: "Systematic matching (p25-26).", 
      script: [
        "DO: Open Page 25.",
        "ACTION: Connect the zig-zag chains. 2 connects to 8. 3 connects to 7.",
        "TIP: Use the phrase 'Friends of 10'.",
        "DO: Page 26.",
        "ACTION: Find diagonal pairs in the grid that equal 10."
      ] 
    }, 
    literacy: { 
      title: "Reading G words", duration: "20 min", 
      objective: "Read and spell CVC words with G.", 
      script: [
        "DO: Write 'got', 'gap', 'pig' on the whiteboard.",
        "ACTION: Have her read them aloud. Tap sounds if stuck.",
        "SAY: 'I am going to say a word. You write it: DOG.'",
        "CHECK: Make sure she writes 'd' starting like a 'c', not a stick first."
      ] 
    },
    handwriting: { 
      title: "Page 15: Capitals P-Z", duration: "10 min", 
      objective: "Capital consistency.", 
      script: [
        "ACTION: Trace P to Z on Page 15.",
        "CHECK: Watch out for 'P'. Capital P sits ON the line. Little p falls UNDER the line.",
        "ACTION: Write names: 'Ravi and Sam'."
      ] 
    },
    science: {
      title: "Plant Review", duration: "15 min",
      objective: "Check on the seed experiment.",
      script: [
        "DO: Look at the bean in the jar.",
        "ASK: 'What has changed? Are there roots yet?'",
        "ACTION: Compare the bean to the drawing from Day 1."
      ]
    },
    history: {
      title: "SOTW: First Farmers", duration: "Audio",
      objective: "Transition to agriculture.",
      script: [
        "DO: Play SOTW Chapter 2 while driving/eating.",
        "ASK: 'Why did people stop moving around?' (To grow food).",
        "SAY: 'When they stayed in one place, they built houses.'"
      ]
    },
    portfolio: {
      title: "The First Village", duration: "15 min",
      objective: "Draw a farming village.",
      script: [
        "DO: Open the journal.",
        "ACTION: Draw a house next to a river.",
        "ACTION: Draw some wheat or crops growing.",
        "ACTION: Label it: 'Farm'."
      ]
    }
  },
  { 
    dayOffset: 4, // FRIDAY
    fridayMeeting: { 
      mathsCheck: ["Pairs to 10", "Chained bonds to 9"], 
      literacyCheck: ["Sounds of C, O, G", "Read 'cot' and 'gap'"], 
      lifeSkillsCheck: ["Wash paint brush", "Wait turn to speak"], 
      speechTopic: "What does a seed need to grow?", 
      debateTopic: "Is Bluey better than Peppa Pig?" 
    } 
  }
];

// --- WEEK 4: ADDITION INTRO (Pages 31-40) ---
const WEEK_4_SEQUENCE: any[] = [
  { 
    dayOffset: 0, // MONDAY
    maths: { 
      title: "Ex 1: Putting Together", duration: "20 min", 
      objective: "Story and Equation (p31-32).", 
      script: [
        "SAY: 'Now we tell math stories.'",
        "DO: Open Page 31.",
        "SAY: 'There are 2 big crabs. There are 3 small crabs.'",
        "ASK: 'How many crabs altogether?'",
        "DO: Introduce the '+' sign. 'This means Add.'",
        "ACTION: Write 2 + 3 = 5."
      ] 
    }, 
    literacy: { 
      title: "Phonogram D", duration: "20 min", 
      objective: "Sound of /d/.", 
      script: [
        "SAY: 'This is D. It says /d/ like Dog.'",
        "DO: Sand tray.",
        "SAY: 'Start like a C... go UP high like a helicopter... come straight down.'",
        "TIP: This 'Magic C' start stops her from confusing b and d.",
        "ACTION: Tap out 'd-a-d'."
      ] 
    },
    handwriting: { 
      title: "Page 16: Small Letters", duration: "10 min", 
      objective: "Uniform sizing (x-height).", 
      script: [
        "SAY: 'These are the small letters. They stay between the middle lines.'",
        "ACTION: Practice a, c, o, i, u.",
        "CHECK: None of them should stick up or hang down.",
        "ACTION: Write 'six', 'seven', 'run'."
      ] 
    },
    spanish: { 
      title: "Skoldo: Page 11 Clothes", duration: "15 min", 
      objective: "La Ropa (The Clothes).", 
      script: [
        "DO: Open Skoldo to Page 11.",
        "ASK: Point to the Jumper. 'In Spanish, this is El Jersey.'",
        "ASK: Point to the Shirt. 'La Camisa.'",
        "ACTION: Color the jersey green (verde).",
        "ACTION: Color the jeans blue (azul)."
      ],
      pronunciation: ["El Jersey", "La Camisa", "Azul"]
    },
    portfolio: {
      title: "Addition Story", duration: "15 min",
      objective: "Draw an addition equation.",
      script: [
        "DO: Open the journal.",
        "ACTION: Draw 2 red apples and 3 green apples.",
        "ACTION: Write the equation underneath: 2 + 3 = 5."
      ]
    }
  },
  { 
    dayOffset: 1, // TUESDAY
    maths: { 
      title: "Ex 2: Adding More", duration: "20 min", 
      objective: "Dynamic Addition (p33-34).", 
      script: [
        "DO: Open Page 33.",
        "SAY: 'Look, 4 bats are hanging. 3 more are flying in.'",
        "ASK: 'How many bats now?'",
        "ACTION: Write the equation: 4 + 3 = 7.",
        "DO: Page 34. Ladybugs flying to the leaf.",
        "CHECK: Ensure she counts the total at the end to check."
      ] 
    }, 
    literacy: {
      title: "Tapping D words", duration: "20 min",
      objective: "Read and write words with D.",
      script: [
        "SAY: 'I will say a word, you tap it, then spell it.'",
        "SAY: 'Dad.'",
        "ACTION: Tap /d/ /a/ /d/. Write 'dad'.",
        "SAY: 'Dog.' (Write 'dog').",
        "SAY: 'Dig.' (Write 'dig')."
      ]
    },
    handwriting: { 
      title: "Page 18: Tall Letters", duration: "10 min", 
      objective: "Ascenders reaching the top line.", 
      script: [
        "SAY: 'These are tall letters again.'",
        "ACTION: Practice l, t, b, h, k.",
        "CHECK: Are the sticks touching the Sky line?",
        "ACTION: Write 'hill', 'huff', 'bath'."
      ] 
    },
    science: { 
      title: "Usborne: Animals (p22)", duration: "15 min", 
      objective: "Herbivores & Carnivores.", 
      script: [
        "DO: Open Usborne to Page 22.",
        "SAY: 'Some animals only eat plants (Herbivores). Some eat meat (Carnivores).'",
        "ASK: Point to the Eagle. 'Is he a herbivore or carnivore?' (Carnivore, he has a fish).",
        "ACTION: Sort her toy animals into 'Meat Eaters' and 'Plant Eaters'."
      ] 
    },
    portfolio: {
      title: "Meat vs Plants", duration: "15 min",
      objective: "Categorize animals by diet.",
      script: [
        "DO: Draw a line down the middle of the page.",
        "ACTION: Draw a leaf on the left, a bone on the right.",
        "ACTION: Draw a horse under the leaf. Draw a lion under the bone."
      ]
    }
  },
  { 
    dayOffset: 2, // WEDNESDAY
    maths: { 
      title: "Ex 3: Addition with 0", duration: "20 min", 
      objective: "Identity Property (p35-36).", 
      script: [
        "DO: Open Page 35.",
        "SAY: '5 ants + 0 ants = ?'",
        "ASK: 'If I give you 0 cookies, do you have more cookies?'",
        "SAY: 'Adding 0 changes nothing.'",
        "ACTION: Complete Page 36.",
        "SAY: '2 + 0 is still 2.'"
      ] 
    }, 
    literacy: {
      title: "Phonogram S", duration: "20 min",
      objective: "Two sounds (/s/, /z/).",
      script: [
        "SAY: 'This letter is S. It makes two sounds: /s/ like snake, and /z/ like bugs.'",
        "DO: Write 's' in the sand tray.",
        "SAY: 'Start just below the middle line, curve left, curve right like a snake.'",
        "ACTION: Practice tracing 's' in the sand."
      ]
    },
    handwriting: { 
      title: "Page 20: Tail Letters", duration: "10 min", 
      objective: "Descenders going under the line.", 
      script: [
        "SAY: 'These letters have tails.'",
        "ACTION: Practice g, q, j, y, p.",
        "CHECK: Ensure the tails hang UNDER the line.",
        "ACTION: Write 'yap', 'gap', 'jig'."
      ] 
    },
    spanish: { 
      title: "Skoldo: Page 12 Body Parts", duration: "15 min", 
      objective: "Learn basic body parts.", 
      script: [
        "DO: Open Skoldo to Page 12.",
        "SAY: 'La Cabeza is head. La Mano is hand.'",
        "ACTION: Play Simon Says (Simón Dice) touching head and hand.",
        "ACTION: Color the monster on the page."
      ],
      pronunciation: ["La Cabeza", "La Mano"]
    },
    portfolio: {
      title: "Alien Addition", duration: "15 min",
      objective: "Creative math application.",
      script: [
        "DO: Open the journal.",
        "ACTION: Draw an alien with 3 eyes.",
        "ACTION: Draw another alien with 0 eyes.",
        "ACTION: Write the equation: 3 + 0 = 3."
      ]
    }
  },
  { 
    dayOffset: 3, // THURSDAY
    maths: { 
      title: "Ex 4: Bonds to Equations", duration: "20 min", 
      objective: "Commutative Property (p37-40).", 
      script: [
        "DO: Open Page 37.",
        "SAY: '2 + 3 is 5. What is 3 + 2?'",
        "ACTION: Show with counters. Swap the piles. 'It is still 5!'",
        "DO: Page 40 (Brick Pyramid).",
        "SAY: 'The two bricks at the bottom make the brick on top.'",
        "ACTION: Solve the pyramid."
      ] 
    }, 
    literacy: { 
      title: "Reading S words", duration: "20 min", 
      objective: "Read CVC words starting with S.", 
      script: [
        "DO: Write 'sat', 'sip', 'sun' on the whiteboard.",
        "ACTION: Have her tap and read each word.",
        "ASK: 'Can you use the word sun in a sentence?'",
        "CHECK: Ensure she reads smoothly without guessing."
      ] 
    },
    handwriting: { 
      title: "Page 22: Tricky Shapes", duration: "10 min", 
      objective: "Preventing b/d reversals.", 
      script: [
        "SAY: 'Watch out. B starts high. P starts middle.'",
        "DO: Draw them side by side.",
        "ACTION: Practice r, p, h, b.",
        "ACTION: Write 'rip', 'pip', 'hip', 'bib'."
      ] 
    },
    science: {
      title: "Animal Sorting Game", duration: "15 min",
      objective: "Review Herbivore vs Carnivore.",
      script: [
        "DO: Print or draw a few animals (Cow, Shark, Rabbit, T-Rex).",
        "ACTION: Have her sort them into two piles quickly.",
        "ASK: 'Why does a shark have sharp teeth?' (To eat meat)."
      ]
    },
    history: {
      title: "SOTW: First Cities", duration: "Audio",
      objective: "Understand why cities formed.",
      script: [
        "DO: Play SOTW Chapter 3 while in the car.",
        "ASK: 'What did people build in the middle of their cities?' (Ziggurats/Temples).",
        "SAY: 'We will build one with Lego later.'"
      ]
    },
    portfolio: {
      title: "The Brick Pyramid", duration: "15 min",
      objective: "Draw a math pyramid.",
      script: [
        "DO: Open the journal.",
        "ACTION: Draw a pyramid with 3 blocks on the bottom, 2 in the middle, 1 on top.",
        "ACTION: Fill in the bottom blocks with 1, 2, 3.",
        "ACTION: Solve the rest of the pyramid by adding the blocks below."
      ]
    }
  },
  { 
    dayOffset: 4, // FRIDAY
    fridayMeeting: { 
      mathsCheck: ["Solve Pyramid p40", "Commutative 2+3"], 
      literacyCheck: ["Sound of D and S", "Spell 'dad'"], 
      lifeSkillsCheck: ["Pencil case tidied", "No whining during math"], 
      speechTopic: "What is a mammal?", 
      debateTopic: "Is it better to eat cake or fruit?" 
    } 
  }
];

export const getScheduleForWeek = (startDate: string): DailyScheduleEntry[] => {
  const schedule: DailyScheduleEntry[] = [];
  const start = new Date(startDate);
  
  const academyStart = new Date("2026-02-16");
  const diffTime = start.getTime() - academyStart.getTime();
  const diffWeeks = Math.max(0, Math.floor(diffTime / (1000 * 60 * 60 * 24 * 7)));

  const weekBatches = [
      WEEK_1_SEQUENCE,
      WEEK_2_SEQUENCE,
      WEEK_3_SEQUENCE,
      WEEK_4_SEQUENCE
  ];
  
  const TEMPLATE_TO_USE = weekBatches[diffWeeks % weekBatches.length];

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
