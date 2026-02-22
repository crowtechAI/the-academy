
import { DailyScheduleEntry } from './types';

// --- WEEK 1: NUMBERS TO 10, BASIC STROKES, WHAT IS SCIENCE ---
const WEEK_1_SEQUENCE: any[] = [
  { 
    dayOffset: 0, // MONDAY
    maths: { 
      title: "Ch 1 Ex 1: Numbers to 10", duration: "20 min", 
      objective: "Match quantities 1-10 to words and digits (p1-2).", 
      script: [
        "DO: Open Dimensions Workbook 1A to Page 1.",
        "SAY: 'Look at the pictures. Match the groups to the correct number and word.'",
        "ACTION: Have her draw a line from the 3 cupcakes to '3 three'. Continue for bottles (5), books (2), etc.",
        "DO: Turn to Page 2.",
        "SAY: 'Now we are going to color specific amounts.'",
        "ACTION: Ask her to color exactly 4 radishes in the first row, then 6 toy boats in the next.",
        "CHECK: Ensure she counts them out first before coloring."
      ],
      parentTip: "If she rushes the coloring, ask her to put a small dot on each object she intends to color first."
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
      ]
    },
    handwriting: {
      title: "Page 4: Letters l t i", duration: "10 min",
      objective: "Start at the top. Come down to the line.",
      script: [
        "DO: Open Schofield & Sims Handwriting to Page 4.",
        "SAY: 'Today we are writing l, t, and i. These all start with a straight line down.'",
        "ACTION: Read the instructions: Start at the top. Come down to the line.",
        "ACTION: Have her trace and write the letters.",
        "ACTION: Now practice the words: 'it, ill, till, lit, tick, ck'.",
        "CHECK: Watch closely to ensure she doesn't start at the bottom."
      ]
    },
    science: { 
      title: "Usborne p4-5: What is science?", duration: "15 min", 
      objective: "Understand branches of science and technology.", 
      script: [
        "DO: Open Usborne Science to pages 4-5.",
        "SAY: 'Science is the study of the world around us. It answers questions about nature, space, and our bodies.'",
        "ASK: Point to the macaw and autumn leaf. 'A Zoologist studies animals. What do you think a Botanist studies?' (Plants).",
        "SAY: 'Science helps us invent new technology, like mobile phones or robots!'"
      ] 
    },
    portfolio: {
      title: "Sand Tray Evidence", duration: "15 min",
      objective: "Capture the formation of 'a'.",
      script: [
        "DO: Have her draw her best 'a' in the sand tray.",
        "ACTION: Take a photo for the portfolio.",
        "SAY: 'Tell me the 3 sounds of A while I take the picture.'"
      ]
    }
  },
  { 
    dayOffset: 1, // TUESDAY
    maths: { 
      title: "Ch 1 Ex 2: The Number 0", duration: "20 min", 
      objective: "Introduce zero and subitize 10-frames (p3-4).", 
      script: [
        "DO: Open Workbook to Page 3.",
        "SAY: 'Write how many dots are in each frame.'",
        "ACTION: Point to the empty frame at the end. 'How many dots here? Zero!'",
        "DO: Turn to Page 4 (The Beach Scene).",
        "ASK: 'Look at the busy beach. Can you write how many of each item there are?'",
        "ACTION: Find and count the seagulls (6), shrimp (7), crabs (3), and planes (2)."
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
      title: "Page 5: Letters c o a", duration: "10 min",
      objective: "Go over the top and round.",
      script: [
        "DO: Open to Page 5.",
        "SAY: 'These letters curve. Go over the top and round. Think of a clock face starting at 2 o'clock.'",
        "ACTION: Trace the connected circle loops pattern.",
        "ACTION: Trace and write c, o, a.",
        "ACTION: Write the words: 'coat, coal, cool, cat'.",
        "CHECK: Ensure she goes counter-clockwise."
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
    },
    spanish: { 
      title: "Skoldo: Basic Greetings", duration: "15 min", 
      objective: "Hola, Adios.", 
      script: [
        "SAY: 'In Spanish, we say Hola for Hello, and Adios for Goodbye.'",
        "ACTION: Practice waving and saying Hola."
      ],
      pronunciation: ["Hola", "Adios"]
    }
  },
  { 
    dayOffset: 2, // WEDNESDAY
    maths: { 
      title: "Ch 1 Ex 2: Number Words", duration: "20 min", 
      objective: "Match dot patterns to number words and digits (p5-6).", 
      script: [
        "DO: Open Workbook to Page 5.",
        "ACTION: Have her draw lines connecting the domino dot patterns to the correct word (e.g. 'nine') and digit (9).",
        "DO: Turn to Page 6.",
        "ACTION: Write the digit next to the number words (zero, eight, three, ten).",
        "ACTION: Complete the number word search puzzle."
      ] 
    },
    literacy: { 
      title: "OG Phonics: Phonogram C", duration: "20 min", 
      objective: "Hard sound of /k/ and soft /s/.", 
      script: [
        "SAY: 'This letter is C. It makes two sounds: /k/ like Cat, and /s/ like City.'",
        "DO: Use the sand tray.",
        "SAY: 'Start at 2 o'clock. Curve around to 6.'",
        "ACTION: Find 5 things in the room that start with /k/. (Cup, Cat, Car...)"
      ] 
    },
    handwriting: {
      title: "Page 6: Letters r n m p", duration: "10 min",
      objective: "Go down, back up and over.",
      script: [
        "DO: Open to Page 6.",
        "SAY: 'These letters require you to go down, back UP the same line, and over.'",
        "ACTION: Trace and write r, n, m, p.",
        "ACTION: Write the words: 'ran, man, rim, popcorn'.",
        "CHECK: Watch for pencil lifting. It should be one fluid stroke."
      ]
    },
    science: { 
      title: "Usborne p6-7: Scientists", duration: "15 min", 
      objective: "Experiments and Observing.", 
      script: [
        "DO: Open Usborne to pages 6-7.",
        "SAY: 'Scientists ask questions and do experiments to find answers.'",
        "ASK: 'Look at the plant experiment. Does music help plants grow?'",
        "SAY: 'Astronomers use telescopes to observe planets and comets.'"
      ] 
    },
    portfolio: {
        title: "Number Word Search", duration: "15 min",
        objective: "Capture completed puzzle.",
        script: [
            "DO: Take a photo of the completed word search on Page 6.",
            "ACTION: Upload to portfolio."
        ]
    }
  },
  { 
    dayOffset: 3, // THURSDAY
    maths: { 
      title: "Ch 1 Ex 3: Order Numbers", duration: "20 min", 
      objective: "Staircases, backward counting, 1 more/less (p7-8).", 
      script: [
        "DO: Open Workbook to Page 7.",
        "ACTION: Look at the staircase grid. Write the missing numbers 1 to 10 beneath the blocks.",
        "ACTION: Count backwards in the boxes starting from 10.",
        "DO: Turn to Page 8.",
        "ACTION: Complete the '1 more' and '1 less' 10-frames.",
        "ACTION: Fill in the missing numbers in the hidden box patterns (skip counting by 2s for the challenge)."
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
        "ACTION: Tap out 'M-A-T'. Thumb-Index (/m/), Thumb-Middle (/a/), Thumb-Ring (/t/)."
      ] 
    },
    handwriting: {
      title: "Page 7: Letters h b k", duration: "10 min",
      objective: "Go all the way down, half way back, then over.",
      script: [
        "DO: Open to Page 7.",
        "SAY: 'These are tall letters. Start way up high, go all the way down, half way back up, then over.'",
        "ACTION: Trace the connected arch loops.",
        "ACTION: Trace and write h, b, k.",
        "ACTION: Write the words: 'bib, kick, hob, robin'.",
        "CHECK: Ensure the ascenders are tall enough."
      ]
    },
    history: {
        title: "SOTW: Cave Paintings", duration: "Activity",
        objective: "Understand early recording of history.",
        script: [
            "ASK: 'How did Nomads tell stories if they didn't have books?'",
            "SAY: 'They painted on cave walls.'",
            "DO: Tape a piece of paper under the dining table (The Cave).",
            "ACTION: Have her lie on her back and draw a buffalo/horse with a crayon upside down."
        ]
    },
    portfolio: {
        title: "Cave Art", duration: "10 min",
        objective: "Photograph the under-table drawing.",
        script: [
            "DO: Take a photo of her cave painting.",
            "ACTION: Upload to the ledger."
        ]
    }
  },
  { 
    dayOffset: 4, 
    fridayMeeting: { 
      mathsCheck: ["Identify '1 more than 7'", "Count backward from 10"], 
      literacyCheck: ["Sounds of A (ă, ā, ä)", "Tap the word 'at'", "Form 'c' counter-clockwise"], 
      lifeSkillsCheck: ["Pack backpack for Sunday", "Identify 3 living things"], 
      speechTopic: "Why did Nomads move so much?", 
      debateTopic: "Should kids choose their own bedtime?" 
    } 
  }
];

// --- WEEK 2: COMPARING NUMBERS, SOLAR SYSTEM, C/D SHAPES ---
const WEEK_2_SEQUENCE: any[] = [
  { 
    dayOffset: 0, 
    maths: { 
      title: "Ch 1 Ex 4: Compare Numbers", duration: "20 min", 
      objective: "Concepts of more, fewer, greater, less (p9-10).", 
      script: [
        "DO: Open Workbook to Page 9.",
        "ACTION: Count the 7 strawberries and 5 blueberries. Fill in the blanks.",
        "ASK: 'Which is more? Which is fewer?'",
        "ACTION: Compare the 10-frames (4 dots vs 6 dots). Write which is greater and which is less.",
        "DO: Turn to Page 10.",
        "ACTION: Look at the sea creatures. Complete the sentences: 'There are more turtles than striped fish'."
      ] 
    }, 
    literacy: { 
      title: "Phonogram 'O'", duration: "20 min", 
      objective: "Intro the 4 sounds of O (/ŏ/, /ō/, /oo/, /ŭ/).", 
      script: [
        "SAY: 'Today we learn O. It makes four sounds: /ŏ/ (pot), /ō/ (go), /oo/ (do), /ŭ/ (love).'",
        "DO: Bring out the Sand Tray.",
        "ACTION: Draw 'o' in the sand. Start at 2 o'clock!",
        "ACTION: Have her trace it 3 times while saying the sounds."
      ] 
    },
    handwriting: {
      title: "Page 8: Letters u y j", duration: "10 min",
      objective: "Start in the middle, then go down.",
      script: [
        "DO: Open to Page 8.",
        "SAY: 'Start in the middle, go under, up, and down to the line.'",
        "ACTION: Trace the under-arch loops.",
        "ACTION: Trace and write u, y, j.",
        "ACTION: Write the words: 'jump, jug, junk, yoyo'.",
        "CHECK: Watch the descenders on y and j. They must go below the baseline."
      ]
    },
    science: { 
      title: "Usborne p8-9: Our Universe", duration: "15 min", 
      objective: "Stars, planets, and galaxies.", 
      script: [
        "DO: Open Usborne to pages 8-9.",
        "SAY: 'The Universe includes all space. Stars are burning gas. Planets are rock or gas.'",
        "ASK: 'Look at the Milky Way galaxy. We live in there!'",
        "ACTION: Look at the Solar System lineup. 'Which planet is biggest?' (Jupiter). 'Where is Earth?' (3rd)."
      ]
    },
    portfolio: {
      title: "Solar System", duration: "15 min",
      objective: "Draw Jupiter and Earth.",
      script: [
        "DO: Open the Moleskine journal.",
        "ACTION: Draw a giant Jupiter with its spot, and a smaller blue/green Earth.",
        "ACTION: Label them."
      ]
    }
  },
  { 
    dayOffset: 1, 
    maths: { 
      title: "Ch 1 Ex 5: Practice 1", duration: "20 min", 
      objective: "Review counting, ordering, 1 more/less (p11-12).", 
      script: [
        "DO: Open Workbook to Page 11.",
        "ACTION: Count the items on the desk (paperclips, pencils, tape).",
        "ACTION: Order the numbers 0, 7, 9, 2, 5 from least to greatest in the boxes.",
        "DO: Turn to Page 12.",
        "ACTION: Match each dot card on the left to the one on the right that has 1 more dot.",
        "ACTION: Fill in the sentences: '[blank] is greater than 6', using the number bank."
      ] 
    }, 
    literacy: { 
      title: "Review 'O'", duration: "20 min", 
      objective: "Reinforce sounds and read CVC words.", 
      script: [
        "ASK: 'What were the sounds for O?'",
        "DO: Write 'cot', 'dot', 'hot' on the whiteboard.",
        "ACTION: Have her tap and read each word.",
        "ASK: 'What rhymes with hot?' (cot, dot)."
      ] 
    },
    handwriting: {
      title: "Page 9: Letters d g q", duration: "10 min",
      objective: "Start like a c and go all the way round.",
      script: [
        "DO: Open to Page 9.",
        "SAY: 'These letters use the Magic C start. Start like a c, go all the way round, then up or down.'",
        "ACTION: Trace the overlapping circle loops.",
        "ACTION: Trace and write d, g, q.",
        "ACTION: Write the words: 'good, quad, ding, dong'.",
        "CHECK: Correct b/d reversals immediately by reinforcing the 'c' start for 'd'."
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
    spanish: {
        title: "Colors Review", duration: "10 min",
        objective: "Rojo, Azul, Amarillo, Verde.",
        script: [
            "ACTION: Bring out 4 crayons (Red, Blue, Yellow, Green).",
            "ASK: 'Point to Rojo. Point to Azul.'",
            "ACTION: Have her color a simple rainbow using only those colors."
        ]
    }
  },
  {
    dayOffset: 2,
    maths: {
      title: "Ch 1 Ex 5: Practice 2", duration: "20 min",
      objective: "Complex comparisons and logic puzzles (p13-14).",
      script: [
        "DO: Open Workbook to Page 13.",
        "ACTION: Look at the bugs and birds. Complete the sentences 'There are more butterflies than bees'.",
        "DO: Turn to Page 14.",
        "ACTION: Cross out the greatest number in the box. Circle all numbers less than 6.",
        "ACTION: Answer the logic questions: 'What number is 2 less than 7?' and 'What numbers are greater than 4 and less than 9?'"
      ]
    },
    literacy: {
      title: "Phonogram 'G'", duration: "20 min",
      objective: "Two sounds (/g/, /j/).",
      script: [
        "SAY: 'This letter is G. It makes two sounds: /g/ like goat, and /j/ like gem.'",
        "DO: Write a 'g' in the sand tray.",
        "SAY: 'Start at 2 o'clock, go around like a C, up, and down for a fishhook tail.'",
        "ACTION: Practice drawing 'g' in the sand 3 times."
      ]
    },
    handwriting: {
      title: "Page 10: Letters e s f", duration: "10 min",
      objective: "Continuous loops and curves.",
      script: [
        "DO: Open to Page 10.",
        "ACTION: Trace the continuous 'e' style loops.",
        "ACTION: Trace and write e, s, f.",
        "ACTION: Write the words: 'messy, feet, soft, sheep'.",
        "TIP: Ensure 'f' hits the top line and descender line if your curriculum style dictates."
      ]
    },
    science: { 
      title: "Usborne p10-11: Earth & Rocks", duration: "15 min", 
      objective: "Understand layers of the Earth.", 
      script: [
        "DO: Open Usborne to pages 10-11.",
        "SAY: 'The Earth is like a giant peach. It has a crust on the outside, a mantle inside, and a core in the middle.'",
        "ASK: 'What comes out of volcanoes?' (Magma/Lava).",
        "SAY: 'Over two-thirds of the Earth is covered by oceans!'"
      ] 
    },
    portfolio: {
        title: "Inside the Earth", duration: "15 min",
        objective: "Draw the Earth's layers.",
        script: [
            "DO: Open the journal.",
            "ACTION: Draw a circle, then smaller circles inside.",
            "ACTION: Color the crust brown, mantle orange, and core yellow/white."
        ]
    }
  },
  {
      dayOffset: 3,
      maths: {
          title: "Ch 2 Ex 1: Make 6", duration: "20 min",
          objective: "Introduction to number bonds (p15-16).",
          script: [
              "DO: Open Workbook to Page 15.",
              "SAY: 'This is a number bond. It shows how a Whole is made of Parts.'",
              "ACTION: Look at the 5 ducks split into 3 and 2. Fill in the missing bond numbers.",
              "DO: Turn to Page 16.",
              "ACTION: Match numbers in the top row to numbers in the bottom row to make 6.",
              "ACTION: Fill in the blanks: '5 and [ ] make 6'."
          ]
      },
      literacy: {
          title: "Dictation: DOG & PIG", duration: "20 min",
          objective: "Translate sound to symbol independently.",
          script: [
              "SAY: 'I am going to say a word. You tap it out, then write it.'",
              "SAY: 'DOG.'",
              "ACTION: Watch her tap /d/ /o/ /g/. Write 'dog'.",
              "SAY: 'PIG.'",
              "CHECK: Correct any b/d/p/q reversals by reminding her of the starting strokes."
          ]
      },
      handwriting: {
        title: "Page 11: Letters v w x z", duration: "10 min",
        objective: "Straight diagonal lines.",
        script: [
          "DO: Open to Page 11.",
          "SAY: 'Use straight, sharp lines to make these letters. No curves!'",
          "ACTION: Trace and write v, w, x, z.",
          "ACTION: Write the words: 'vixen, vex, whizz, wow'."
        ]
      },
      history: {
        title: "SOTW Ch 2: First Farmers Activity", duration: "15 min",
        objective: "Understand settlement.",
        script: [
            "DO: Take out Lego or blocks.",
            "ACTION: Build a small permanent house with a fence for animals.",
            "ASK: 'Why is this better than a tent?' (Safe, warm, can keep animals)."
        ]
      },
      portfolio: {
        title: "Number Bond 6", duration: "10 min",
        objective: "Draw a bond for 6.",
        script: [
            "DO: Open the journal.",
            "ACTION: Draw a number bond showing 4 and 2 makes 6."
        ]
      }
  },
  {
    dayOffset: 4,
    fridayMeeting: {
        mathsCheck: ["Solve 'What is 1 less than 8?'", "Explain Whole vs Part using 6."],
        literacyCheck: ["Read 'dog' and 'cot'.", "Write the letter 'd' correctly."],
        lifeSkillsCheck: ["Clear the desk.", "Wash hands before lunch."],
        speechTopic: "Tell me about the layers of the Earth.",
        debateTopic: "Is it better to live in the ocean or in space?"
    }
  }
];

// --- WEEK 3: NUMBER BONDS 7-10, ALPHABET REVISION, SEASONS ---
const WEEK_3_SEQUENCE: any[] = [
  { 
    dayOffset: 0, 
    maths: { 
      title: "Ch 2 Ex 2: Make 7", duration: "20 min", 
      objective: "Decompose 7 and complete complex bonds (p17-18).", 
      script: [
        "DO: Open Workbook to Page 17.",
        "ACTION: Draw the missing ladybugs to make 7, then write the numbers in the bond.",
        "DO: Turn to Page 18.",
        "ACTION: Color each set of 2 numbers next to each other that make 7 in the grid.",
        "ACTION: Solve the chained number bonds at the bottom of the page."
      ] 
    }, 
    literacy: { 
      title: "Phonogram 'D'", duration: "20 min", 
      objective: "Sound of /d/. Prevent b/d confusion.", 
      script: [
        "SAY: 'This is D. It says /d/ like Dog.'",
        "DO: Sand tray.",
        "SAY: 'Start like a C... go UP high like a helicopter... come straight down.'",
        "TIP: This 'Magic C' start stops her from confusing b and d.",
        "ACTION: Tap out 'd-a-d'."
      ] 
    },
    handwriting: { 
      title: "Page 12: Alphabet Revision", duration: "10 min", 
      objective: "Write all the letters a-z.", 
      script: [
        "DO: Open Page 12.",
        "SAY: 'This is the whole alphabet. Write every letter beautifully.'",
        "CHECK: Stop her if she rushes. Quality over speed.",
        "ACTION: Write the words: 'skirt, boots, scarf, shawl, zip, leggings, dress, vest, pyjamas'."
      ] 
    },
    science: { 
      title: "Usborne p12-13: The Seasons", duration: "15 min", 
      objective: "Four seasons and Earth's tilt.", 
      script: [
        "DO: Open Usborne to pages 12-13.",
        "SAY: 'There are four seasons. Look at the tree changing from spring to winter.'",
        "ASK: 'Why do we have seasons?' (The Earth tilts towards or away from the Sun).",
        "ACTION: Point out the equator, north pole, and south pole on the globe diagram."
      ]
    },
    portfolio: {
      title: "Season Tree", duration: "15 min",
      objective: "Draw a tree in two seasons.",
      script: [
        "DO: Open the Moleskine journal. Draw a line down the middle.",
        "ACTION: Draw a summer tree with green leaves on the left.",
        "ACTION: Draw an autumn tree with orange leaves falling on the right."
      ]
    }
  },
  { 
    dayOffset: 1, 
    maths: { 
      title: "Ch 2 Ex 3: Make 8", duration: "20 min", 
      objective: "Number bonds for 8 (p19-20).", 
      script: [
        "DO: Open Workbook to Page 19.",
        "ACTION: Match the 10-frames in the top row with the bottom row to make 8.",
        "DO: Turn to Page 20.",
        "ACTION: Complete the bee maze by coloring pairs next to each other that make 8.",
        "ACTION: Use the numbers 1,2,5,6,7,8 to create 3 different number bonds for 8."
      ] 
    }, 
    literacy: {
      title: "Reading CVC words", duration: "20 min",
      objective: "Fluency reading short O and A words.",
      script: [
        "DO: Write 'cat', 'cot', 'dad', 'dog' on the whiteboard.",
        "SAY: 'Read these words. Tap the sounds if you need to.'",
        "ACTION: Point to each letter as she sounds them out."
      ]
    },
    handwriting: { 
      title: "Page 13: Copying a Rhyme", duration: "10 min", 
      objective: "Sentence spacing and revision.", 
      script: [
        "DO: Open to Page 13.",
        "SAY: 'Now we write sentences. We need spaces between words.'",
        "ACTION: Copy the rhymes: 'one two three four five', 'bees buzz around a hive', etc.",
        "TIP: Tell her to put her finger down after each word to make a space."
      ] 
    },
    history: {
      title: "SOTW: First Cities", duration: "Audio",
      objective: "Understand why cities formed.",
      script: [
        "DO: Play SOTW Chapter 3 while in the car or having lunch.",
        "ASK: 'What did people build in the middle of their cities?' (Ziggurats/Temples).",
        "SAY: 'Cities allowed people to trade and invent writing!'"
      ]
    },
    spanish: { 
      title: "Skoldo: Counting 1-10", duration: "10 min", 
      objective: "Fluency 1-10.", 
      script: [
        "SAY: 'Let's count our fingers in Spanish.'",
        "ACTION: Count 1-10 together rapidly.",
        "ASK: 'Show me Cuatro fingers. Show me Ocho fingers.'"
      ],
      pronunciation: ["Uno", "Dos", "Tres", "Cuatro", "Cinco", "Seis", "Siete", "Ocho", "Nueve", "Diez"]
    }
  },
  { 
    dayOffset: 2, 
    maths: { 
      title: "Ch 2 Ex 4: Make 9", duration: "20 min", 
      objective: "Missing addends for 9 (p21-22).", 
      script: [
        "DO: Open Workbook to Page 21.",
        "ACTION: Color more dots on the 10-frames to make 9. Complete the bonds.",
        "DO: Turn to Page 22.",
        "ACTION: Color sets of 2 numbers that make 9 in the grid.",
        "ACTION: Complete the staircase chain of number bonds."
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
      title: "Page 14: Capital Letters 1", duration: "10 min", 
      objective: "Capitals A to O.", 
      script: [
        "DO: Open to Page 14.",
        "SAY: 'Capital letters are giants. They touch the Sky line.'",
        "ACTION: Trace and write capitals A through O.",
        "CHECK: Ensure she doesn't make them small.",
        "ACTION: Write the names: 'Ellie and Ben, Max and Jen, Dan and Amy, Geeta and Jamie'."
      ] 
    },
    science: { 
      title: "Usborne p14-15: Weather", duration: "15 min", 
      objective: "Water cycle, wind, rainbows.", 
      script: [
        "DO: Open Usborne to pages 14-15.",
        "SAY: 'Weather is made of Sun, Air, and Water.'",
        "ACTION: Trace the water cycle diagram with your finger (evaporation -> clouds -> rain).",
        "ASK: 'How many sides does a snowflake have?' (Six)."
      ] 
    },
    portfolio: {
      title: "Water Cycle", duration: "15 min",
      objective: "Draw the water cycle.",
      script: [
        "DO: Open the journal.",
        "ACTION: Draw a body of water, squiggly lines going up to a cloud, and rain falling down.",
        "ACTION: Add a sun."
      ]
    }
  },
  { 
    dayOffset: 3, 
    maths: { 
      title: "Ch 2 Ex 5: Make 10 - Pt 1", duration: "20 min", 
      objective: "Friends of 10 using 10-frames (p23-24).", 
      script: [
        "SAY: 'Making 10 is the most important magic trick in math.'",
        "DO: Open Workbook to Page 23.",
        "ACTION: Look at the 10-frames. Write the missing part to make 10.",
        "DO: Turn to Page 24.",
        "ACTION: Circle each set of 2 adjacent numbers that make 10 in the grid.",
        "ACTION: Solve the subtraction bonds: 10 is 3 and ?, 9 is 3 and ?, etc."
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
      title: "Page 15: Capital Letters 2", duration: "10 min", 
      objective: "Capitals P to Z.", 
      script: [
        "DO: Open to Page 15.",
        "ACTION: Trace the vertical and horizontal line groups.",
        "ACTION: Trace and write capitals P through Z.",
        "CHECK: Watch out for 'P'. Capital P sits ON the line. Little p falls UNDER the line.",
        "ACTION: Write names: 'Ravi and Sam, Zoe and Pam'."
      ] 
    },
    history: {
      title: "City Building Activity", duration: "15 min",
      objective: "Apply history knowledge.",
      script: [
        "DO: Use blocks or Lego.",
        "ACTION: Build a Ziggurat (stepped temple) in the center.",
        "ACTION: Build smaller houses around it."
      ]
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
    dayOffset: 4, 
    fridayMeeting: { 
      mathsCheck: ["Solve a chained bond for 9", "Name a 'Friend of 10' for 4."], 
      literacyCheck: ["Read 'sat' and 'cot'.", "Write Capital A, B, C."], 
      lifeSkillsCheck: ["Tidy Lego/blocks", "Wait turn to speak"], 
      speechTopic: "Explain the Water Cycle.", 
      debateTopic: "Is winter better than summer?" 
    } 
  }
];

// --- WEEK 4: MASTERING 10, LIVING THINGS, ADDITION INTRO ---
const WEEK_4_SEQUENCE: any[] = [
  { 
    dayOffset: 0, 
    maths: { 
      title: "Ch 2 Ex 6: Make 10 - Pt 2", duration: "20 min", 
      objective: "Systematic matching and complex chains (p25-26).", 
      script: [
        "DO: Open Workbook to Page 25.",
        "ACTION: Complete the interconnected zigzag chains making 10.",
        "ACTION: Match a number in the top row (10-5) with the bottom row (5-0) to make 10.",
        "DO: Turn to Page 26.",
        "ACTION: Find 10 pairs of adjacent/diagonal numbers that make 10 in the grid.",
        "ACTION: Solve the complex chain of 2s making 10."
      ] 
    }, 
    literacy: { 
      title: "Dictation: SAT & SAD", duration: "20 min", 
      objective: "Translate sound to symbol independently.", 
      script: [
        "SAY: 'I am going to say a word. You tap it out, then write it.'",
        "SAY: 'SAT.'",
        "ACTION: Watch her tap /s/ /a/ /t/. Write 'sat'.",
        "SAY: 'SAD.'",
        "CHECK: Correct any d reversals using the Magic C reminder."
      ] 
    },
    handwriting: { 
      title: "Page 16: Small Letters 1", duration: "10 min", 
      objective: "Letters that are all the same size.", 
      script: [
        "DO: Open to Page 16.",
        "SAY: 'These letters stay entirely between the middle lines.'",
        "ACTION: Trace and write a, c, o, i, u, r, n, m, e, s, v, w, x, z.",
        "CHECK: None of them should stick up or hang down.",
        "ACTION: Write 'six, seven, run, zoom, row, cow'."
      ] 
    },
    science: { 
      title: "Usborne p16-17: Living Things", duration: "15 min", 
      objective: "Needs of living things and sensitivity.", 
      script: [
        "DO: Open Usborne to pages 16-17.",
        "SAY: 'Living things need oxygen and food. They also move and react.'",
        "ACTION: Look at the food chain diagram (Buttercup -> Snail -> Thrush).",
        "ASK: 'Look at the Venus flytrap. Why is it moving?' (To catch food)."
      ]
    },
    portfolio: {
      title: "Food Chain", duration: "15 min",
      objective: "Draw a simple food chain.",
      script: [
        "DO: Open the journal.",
        "ACTION: Draw a plant, an arrow to a bug, and an arrow to a bird."
      ]
    }
  },
  { 
    dayOffset: 1, 
    maths: { 
      title: "Ch 2 Ex 7: Practice 1", duration: "20 min", 
      objective: "Review all bonds and list combinations (p27-28).", 
      script: [
        "DO: Open Workbook to Page 27.",
        "ACTION: Look at the animal scene. Count the specific cats/dogs/birds and create number bonds for them.",
        "DO: Turn to Page 28.",
        "ACTION: Answer the '1 more' / '1 less' prompts.",
        "ACTION: Show all possible number bonds for 6 and 7 in the blank templates."
      ] 
    }, 
    literacy: {
      title: "Phonogram 'I'", duration: "20 min",
      objective: "Two sounds (/ĭ/, /ī/).",
      script: [
        "SAY: 'This is I. It makes two sounds: /ĭ/ like igloo, and /ī/ like ice.'",
        "DO: Write 'i' in the sand tray.",
        "SAY: 'Start at the midline, straight down, dot on top.'",
        "ACTION: Find 3 things in the room with the /ĭ/ sound (e.g., ink, inside, insect)."
      ]
    },
    handwriting: { 
      title: "Page 17: Small Letters 2", duration: "10 min", 
      objective: "Making small letters the same size.", 
      script: [
        "DO: Open to Page 17.",
        "ACTION: Copy the ice cream rhyme: 'come summer sun or summer rain...'",
        "CHECK: Ensure all letters hit the midline and baseline perfectly uniformly."
      ] 
    },
    history: {
      title: "SOTW: The Nile River", duration: "Audio",
      objective: "Understand why rivers were important.",
      script: [
        "DO: Play SOTW Chapter 4.",
        "ASK: 'Why did farmers want to live next to the river?' (Water for crops).",
        "SAY: 'The river flooded and made the dirt good for growing.'"
      ]
    },
    spanish: {
        title: "Skoldo: Body Parts", duration: "10 min",
        objective: "La Cabeza, La Mano.",
        script: [
            "SAY: 'La Cabeza is head. La Mano is hand.'",
            "ACTION: Play Simon Says (Simón Dice) touching head and hand."
        ],
        pronunciation: ["La Cabeza", "La Mano"]
    }
  },
  { 
    dayOffset: 2, 
    maths: { 
      title: "Ch 2 Ex 7: Practice 2", duration: "20 min", 
      objective: "List combinations for 8/9/10 and algebraic stars (p29-30).", 
      script: [
        "DO: Open Workbook to Page 29.",
        "ACTION: Fill in all the number bonds for 8, 9, and 10 arranged in the W-shapes.",
        "DO: Turn to Page 30.",
        "ACTION: Solve the complex branching number bonds.",
        "ACTION: Solve the Star algebra: If Whole is 10 and Parts are two identical stars, what is Star?"
      ] 
    }, 
    literacy: {
      title: "Reading I words", duration: "20 min",
      objective: "Read CVC words with short I.",
      script: [
        "DO: Write 'sit', 'pig', 'dig' on the whiteboard.",
        "ACTION: Have her tap and read each word.",
        "ASK: 'What rhymes with pig?' (dig, fig, big)."
      ]
    },
    handwriting: { 
      title: "Page 18: Tall Letters 1", duration: "10 min", 
      objective: "Tall letters with ascenders.", 
      script: [
        "DO: Open to Page 18.",
        "SAY: 'These letters must reach the top sky line.'",
        "ACTION: Trace the connected 'w' shape loops.",
        "ACTION: Trace and write l, t, b, h, k, f, d.",
        "ACTION: Write the words: 'hill, fib, huff, bath, did, thick'."
      ] 
    },
    science: { 
      title: "Usborne p18-19: Cells", duration: "15 min", 
      objective: "Plant vs Animal cells.", 
      script: [
        "DO: Open Usborne to pages 18-19.",
        "SAY: 'Everything alive is made of tiny building blocks called cells.'",
        "ACTION: Compare the plant and animal cells. 'Plant cells have a tough green wall. Animal cells don't.'",
        "SAY: 'Some creatures, like bacteria, are just one single cell!'"
      ] 
    },
    portfolio: {
      title: "Plant Cell", duration: "15 min",
      objective: "Draw a cell.",
      script: [
        "DO: Open the journal.",
        "ACTION: Draw a square-ish plant cell with a thick green border.",
        "ACTION: Draw a circle inside for the nucleus."
      ]
    }
  },
  { 
    dayOffset: 3, 
    maths: { 
      title: "Ch 3 Ex 1: Putting Together", duration: "20 min", 
      objective: "Intro to '+' and '=' symbols (p31-32).", 
      script: [
        "SAY: 'Now we tell math stories with symbols.'",
        "DO: Open Workbook to Page 31.",
        "SAY: 'There are 2 big crabs and 3 little crabs.'",
        "DO: Point to the '+' sign. 'This means Add. It brings groups together.'",
        "ACTION: Complete the equation: 2 + 3 = 5.",
        "DO: Turn to Page 32.",
        "ACTION: Write addition equations for the sailboats, rabbits, and bees."
      ] 
    }, 
    literacy: { 
      title: "Dictation: DIG & BIG", duration: "20 min", 
      objective: "Spelling words with short I.", 
      script: [
        "SAY: 'I am going to say a word. You tap it out, then write it.'",
        "SAY: 'DIG.'",
        "ACTION: Watch her tap /d/ /i/ /g/. Write 'dig'.",
        "SAY: 'BIG.'",
        "CHECK: Watch out for b/d reversals!"
      ] 
    },
    handwriting: { 
      title: "Page 19: Tall Letters 2", duration: "10 min", 
      objective: "Making the tall letters tall in sentences.", 
      script: [
        "DO: Open to Page 19.",
        "ACTION: Copy the rhymes: 'blackbird in the old oak tree', 'flitter flutter butterfly'.",
        "CHECK: Ensure 'b', 'k', 'l', 't' stand out clearly taller than 'a', 'e', 'o'."
      ] 
    },
    history: {
      title: "Egyptian River Activity", duration: "15 min",
      objective: "Visualize a river settlement.",
      script: [
        "DO: Use a blue scarf or paper as the river on the floor.",
        "ACTION: Build farms and houses strictly along the edges of the river.",
        "ASK: 'Why don't we build far away from the river?' (No water)."
      ]
    },
    portfolio: {
      title: "Addition Story", duration: "15 min",
      objective: "Draw an addition equation.",
      script: [
        "DO: Open the journal.",
        "ACTION: Draw 4 circles and 2 circles.",
        "ACTION: Write the equation underneath: 4 + 2 = 6."
      ]
    }
  },
  { 
    dayOffset: 4, 
    fridayMeeting: { 
      mathsCheck: ["Solve 4 + 2 = ?", "List all bonds for 7."], 
      literacyCheck: ["Read 'big' and 'sit'.", "Explain the difference between a tall letter and a small letter."], 
      lifeSkillsCheck: ["Pencil case tidied.", "Good sitting posture."], 
      speechTopic: "What is a cell?", 
      debateTopic: "Is it better to have a tail or wings?" 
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
