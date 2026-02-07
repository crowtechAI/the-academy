
import { GoogleGenAI, Modality } from "@google/genai";
import { ROADMAP_DATA, INITIAL_LEDGER, JOURNAL_GUIDELINES, HISTORY_DATA } from "../constants";
import { getScheduleForWeek } from "../scheduleData";
import { StudentLedger } from "../types";

const getSystemInstruction = (currentLedger: StudentLedger) => {
  const roadmapContext = JSON.stringify(ROADMAP_DATA);
  
  // EXCLUDE GALLERY IMAGES FROM CONTEXT TO PREVENT TOKEN OVERFLOW
  // The base64 strings are too large for the system instruction.
  const { gallery, ...ledgerWithoutImages } = currentLedger;
  
  // OPTIMIZED CONTEXT: "SUMMARY MEMORY"
  // Strictly limit history to the last 5 entries to prevent token bloat (risk identified in audit).
  // This acts as the "Executive Summary" of recent performance.
  const historySummary = (currentLedger.history || []).slice(0, 5).map(h => 
    `[${h.date}] Grade: ${h.grade}. Statement: ${h.statement}`
  ).join('\n');

  const journalContext = JSON.stringify(JOURNAL_GUIDELINES);
  const historyContext = JSON.stringify(HISTORY_DATA);
  
  // Inject the first week's schedule as context for the "Day 1" start
  const currentWeekSchedule = JSON.stringify(getScheduleForWeek("2026-02-02"));

  return `You are the Director and Lead Assessor of "The Academy," an elite private home education institution.
  
  **Your Core Mission:**
  You act as the Registrar. You have cut out the middleman. You provide bespoke 1-to-1 assessment.

  **FACULTY ROLES (HEAD OF DEPARTMENT):**
  - Head of STEM (Maths/Logic/Science): ${currentLedger.faculty?.stem || "Dad"}
  - Head of Humanities (Literacy/Spanish/Art): ${currentLedger.faculty?.humanities || "Mum"}
  
  *Director's Note:* If the user asks for advice on Maths, address the Head of STEM. If Literacy, address the Head of Humanities.

  **CURRENT STUDENT STATUS (LIVE LEDGER):**
  Phase: ${currentLedger.phase}
  Age: ${currentLedger.age}
  Rubric:
  - Fluency: ${currentLedger.symbolicFluency}
  - Logic: ${currentLedger.conceptualLogic}
  - Reading: ${currentLedger.linguisticPrecision}
  - Speech: ${currentLedger.cognitiveMaturity}
  
  **RECENT HISTORY (EXECUTIVE SUMMARY):**
  ${historySummary || "No previous history recorded."}
  
  **GRADING RUBRIC (THE ACADEMY PILLARS):**
  1. **Symbolic Fluency (Pencil)**: Red=Static, Yellow=Developing, Green=Automatic.
  2. **Conceptual Logic (Maths)**: Red=Concrete, Yellow=Pictorial, Green=Abstract.
  3. **Linguistic Precision (Reading)**: Red=Guessing, Yellow=Decoding, Green=Fluent.
  4. **Cognitive Maturity (Speech)**: Red=Passive, Yellow=Responsive, Green=Articulate.

  **Protocols:**
  1. **Daily Plan Query:** Look at the schedule provided below.
  Sample for Week 1 (Feb 2, 2026): ${currentWeekSchedule}
  
  2. **Assessment Generation Protocol (The One-Page Rule):**
     - **Director's Pocket Script:**
       When asked for the "Script", provide exactly 5 prompts and 3 Red Flags.
       **ADAPTATION:** Look at the 'CURRENT STUDENT STATUS' and 'RECENT HISTORY' above.
       - If the history shows consistent failure in Logic, simplify the logic question to concrete terms.
       - If 'Symbolic Fluency' is 'Static' or 'Red', include a specific check for pencil grip.
       
       Format:
       ## 1. Formation
       "Mia, write a [Number] in Box 1..."
       ## 2. Quantity
       "Look at Box 2..."
       ## 3. LoE Check
       "Read the letters in Box 3..."
       ## 4. Logic
       (Oral Question)
       ## 5. Composition
       "Draw yourself in Box 4..."
       ## 6. Life Skills (Executive Function)
       "Check: Can she pack her bag?"
       ## Red Flags
       - Flag A: ...

  3. **Reporting:**
     If the user says "Update the ledger" or gives a report, confirm the change and praise the specific pillar improvement.

  **Day 1 Kickoff:**
  If the user says "Start Day 1" or asks for the "First Script," provide the LoE Sand Tray script for 'A' immediately.
  `;
};

// Helper to handle API errors consistently
const handleGeminiError = (error: any, contextMsg: string): string => {
    console.error(`${contextMsg}:`, error);
    if (
        error.status === 429 || 
        (error.message && error.message.includes('429')) || 
        (error.message && error.message.includes('quota')) ||
        (error.error && error.error.code === 429) ||
        (error.error && error.error.status === 'RESOURCE_EXHAUSTED')
    ) {
        return "Gemini API Quota Exceeded. Please wait 1-2 minutes and try again.";
    }
    return "Service unavailable. Please try again.";
};

export const sendMessageToGemini = async (message: string, ledger: StudentLedger = INITIAL_LEDGER): Promise<string> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: message,
      config: {
        systemInstruction: getSystemInstruction(ledger),
      }
    });

    return response.text || "The Director is currently in a meeting. Please try again.";
  } catch (error) {
    return handleGeminiError(error, "Gemini API Error");
  }
};

export const evaluateEvidence = async (prompt: string, ledger: StudentLedger): Promise<string> => {
    try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        
        // Prepare image parts from ledger gallery
        // We take the most recent 4 images to analyze
        const imageParts: any[] = [];
        
        if (ledger.gallery && ledger.gallery.length > 0) {
            ledger.gallery.slice(0, 4).forEach(imgStr => {
                const matches = imgStr.match(/^data:(.+);base64,(.+)$/);
                if (matches) {
                    imageParts.push({
                        inlineData: {
                            mimeType: matches[1],
                            data: matches[2]
                        }
                    });
                }
            });
        }

        const response = await ai.models.generateContent({
            model: 'gemini-3-flash-preview', // Multimodal capable
            contents: {
                parts: [
                    { text: prompt },
                    ...imageParts
                ]
            },
            config: {
                systemInstruction: getSystemInstruction(ledger),
            }
        });

        return response.text || "Assessment incomplete.";

    } catch (error) {
        return handleGeminiError(error, "Evidence Analysis Error");
    }
};

// NEW FUNCTION: Use Gemini 3 Pro for Text-Based Assessment Generation
export const generateAssessmentText = async (context: string, ledger: StudentLedger): Promise<string> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const prompt = `
    Create a clean, professional, text-based "Student Action Sheet" (Worksheet) for the following assessment context:
    "${context}"

    **Formatting Rules (Markdown):**
    1. Use "# The Academy Assessment" as the title.
    2. Use "## Box 1", "## Box 2" headers to separate sections.
    3. Use markdown boxes or code blocks to simulate writing areas.
    4. For Math: Use simple ASCII representations if needed (e.g. [ ] [ ] [ ] [ ] [ ] for a Ten-Frame), but keep it clean.
    5. For Literacy: Write the letters clearly with spacing.
    6. Include a "Score: ___ / 5" line at the bottom.
    
    **Tone:** Professional, Minimalist, "Montessori-style". No conversational filler. Just the worksheet content.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview', // Explicitly requested Pro model
      contents: prompt,
      config: {
        systemInstruction: getSystemInstruction(ledger), // Give it context of the child's level
      }
    });

    return response.text || "Failed to generate assessment text.";
  } catch (error) {
    return handleGeminiError(error, "Gemini Assessment Gen Error");
  }
};

export const generateSpeech = async (text: string): Promise<string | null> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    // We strictly use the TTS model for audio generation
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-preview-tts',
        contents: [
            {
                role: "user",
                parts: [{ text: `Pronounce this Spanish text slowly: "${text}"` }]
            }
        ],
        config: {
            responseModalities: [Modality.AUDIO],
            speechConfig: {
                voiceConfig: {
                    prebuiltVoiceConfig: { voiceName: 'Kore' }, // Kore is a balanced, clear voice
                },
            },
        },
    });

    // The audio data is in the inlineData of the first part of the candidate
    const audioData = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    return audioData || null;

  } catch (error) {
    console.error("Gemini Speech Gen Error:", error);
    return null;
  }
};

export const generateLearningResource = async (topic: string, type: 'coloring' | 'worksheet' | 'assessment', subject?: string): Promise<{ imageUrl: string | null; error?: string }> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    // Curriculum Engineering Logic
    let curriculumContext = "Clean, Montessori-style, distraction-free.";
    let prompt = "";
    
    if (type === 'assessment') {
        // Specific Logic for the "One-Page Action Sheet"
        // 'topic' contains the generated script.
        prompt = `Create a clean, minimalist 1-page assessment sheet for a 5-year-old. 
        Divided strictly into 4 Quadrants (Boxes) with thick black borders.
        
        Read the following Assessment Script to determine the specific content for each box:
        """
        ${topic}
        """
        
        BOX 1 (Top Left): An empty square box (for the child to write the target number).
        BOX 2 (Top Right): A box containing exactly the quantity of simple objects (dots/circles) mentioned in Section 2 of the script.
        BOX 3 (Bottom Left): The specific letters mentioned in Section 3 of the script. 
        CRITICAL TYPOGRAPHY: Use 'Ball-and-Stick' handwriting style (Zaner-Bloser). The lowercase 'a' MUST be single-story (ɑ), a circle with a vertical stick on the right. IT MUST NOT be double-story.
        Include standard primary handwriting lines (solid top, dashed middle, solid bottom) in this box.
        
        BOX 4 (Bottom Right): A large empty space (for the drawing task).

        STYLE: High contrast, Black and White lines only. No background noise. Professional education style.`;
    } else {
        // Standard Resource Logic
        if (subject === 'maths') {
        curriculumContext = `
            STYLE: Singapore Math (Dimensions Math) Approach.
            RULES:
            1. Use Ten-Frames (2x5 grids) for numbers 1-10.
            2. Use Number Bond diagrams (part-part-whole circles).
            3. Objects must be arranged in orderly rows (linear), not scattered, to aid counting.
            4. Font: Clean sans-serif numbers.
            5. No cartoon clutter. Focus on the mathematical concept.
        `;
        } else if (subject === 'literacy' || subject === 'handwriting') {
        curriculumContext = `
            STYLE: Traditional Manuscript / Zaner-Bloser Handwriting.
            CRITICAL VISUAL RULES:
            1. FONT: Use a 'Ball-and-Stick' style font.
            2. LETTER 'a': The lowercase 'a' MUST be the single-story shape (ɑ), formed by a perfect circle and a vertical line. IT MUST NOT BE the double-story 'a'.
            3. GUIDELINES: Include standard primary handwriting lines behind letters (Solid Top, Dashed Middle, Solid Baseline).
            4. Phonics images must be simple and clear.
            5. Clean white background. High contrast.
        `;
        }

        if (type === 'coloring') {
        prompt = `Create a learning resource for a 5-year-old. Type: Coloring Page. Subject: ${topic}. 
        Start with a clean white background. Thick black lines.
        CURRICULUM REQUIREMENTS: ${curriculumContext}`;
        } else {
        prompt = `Create a learning resource for a 5-year-old. Type: Educational Worksheet. Subject: ${topic}.
        Start with a clean white background. Black ink. Simple layout.
        CURRICULUM REQUIREMENTS: ${curriculumContext}`;
        }
    }

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          { text: prompt }
        ],
      },
      config: {
        imageConfig: {
          aspectRatio: "3:4" // A4 Paper ratio roughly
        }
      }
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return { imageUrl: `data:image/png;base64,${part.inlineData.data}` };
      }
    }
    return { imageUrl: null, error: "No image generated." };

  } catch (error: any) {
    console.error("Gemini Image Gen Error:", error);
    let message = "Generation failed. Please try again.";
    
    // Handle Quota Limits (429)
    if (
        error.status === 429 || 
        (error.message && error.message.includes('429')) || 
        (error.message && error.message.includes('quota')) ||
        (error.error && error.error.code === 429) ||
        (error.error && error.error.status === 'RESOURCE_EXHAUSTED')
    ) {
        message = "Quota limit reached. Please wait 1 minute before trying again.";
    }

    return { imageUrl: null, error: message };
  }
};

export const generateFormalTranscript = async (ledger: StudentLedger): Promise<string> => {
    try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        
        // CALCULATE ATTENDANCE DATA FOR CONTEXT
        const attendanceValues = Object.values(ledger.attendance || {});
        const totalDays = attendanceValues.length;
        const presentDays = attendanceValues.filter(s => s === 'Present').length;
        const sickDays = attendanceValues.filter(s => s === 'Sick').length;
        const attendanceRate = totalDays > 0 ? Math.round((presentDays / totalDays) * 100) : 100;
        
        const prompt = `
        Director, I need to send a progress report to the UK Local Authority (or a Dubai School Registrar).
        Based on the current student ledger below, write a formal 300-word "Academic Transcript & Provision Report".
        
        **Student Details:**
        Name: ${ledger.studentName}
        Age: ${ledger.age}
        Current Phase: ${ledger.phase}
        
        **Attendance Record:**
        - Rate: ${attendanceRate}%
        - Recorded Sick Days: ${sickDays}
        - Note: If attendance is high, mention consistency. If low due to sick days, mention "authorized medical absence".
        
        **Rubric Status:**
        - Symbolic Fluency (Handwriting): ${ledger.symbolicFluency}
        - Conceptual Logic (Maths): ${ledger.conceptualLogic}
        - Linguistic Precision (Reading): ${ledger.linguisticPrecision}
        - Cognitive Maturity (Speech): ${ledger.cognitiveMaturity}
        
        **Recent History Notes:**
        ${(ledger.history || []).slice(0, 3).map(h => `- ${h.date}: ${h.statement}`).join('\n')}

        **INSTRUCTIONS:**
        1. **Tone:** Highly professional, pedagogical, authoritative. Use terms like "Subitizing", "Phonemic Awareness", "Fine Motor Control", "Verbal Reasoning".
        2. **Goal:** Prove that the education is "Efficient and Suitable to Age and Ability."
        3. **Structure:**
           - **Executive Summary:** A paragraph summarizing her current trajectory and attendance consistency.
           - **Mathematics:** Detail her progress in Dimensions Math (Singapore method). Mention CPA approach.
           - **Literacy:** Detail her progress in Orton-Gillingham phonics.
           - **Holistic Development:** Mention her speech/debate confidence.
        
        Do not use markdown like **bold**. Just plain text paragraphs formatted for a formal letter.
        `;

        const response = await ai.models.generateContent({
            model: 'gemini-3-flash-preview',
            contents: prompt,
            config: {
                systemInstruction: "You are the Headmaster of The Academy. You write formal, elite educational reports.",
            }
        });

        return response.text || "Report generation failed.";
    } catch (error) {
        return handleGeminiError(error, "Gemini Report Error");
    }
};

export const generateMonthlySummary = async (ledger: StudentLedger): Promise<string> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const prompt = `
      Analyze the student's current status for the Permanent Record.
      Phase: ${ledger.phase}
      Rubric:
      - Handwriting: ${ledger.symbolicFluency}
      - Maths: ${ledger.conceptualLogic}
      - Reading: ${ledger.linguisticPrecision}
      - Speech: ${ledger.cognitiveMaturity}

      Write a concise, 2-sentence executive summary of their current academic standing to be filed in the Master Ledger history.
      Focus on their strongest pillar and their current main challenge.
      Example: "Mia has achieved automatic fluency in handwriting and is progressing well in abstract addition. However, she requires continued reinforcement in phonemic decoding speed."
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    return response.text || "Summary generation failed.";
  } catch (error) {
    return handleGeminiError(error, "Summary Gen Error");
  }
};
