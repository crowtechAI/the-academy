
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
      model: 'gemini-3-flash-preview', // Using Flash for speed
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
    let prompt = "";
    
    // IMAGE GEN LOGIC (Coloring Pages only)
    if (type === 'coloring') {
        prompt = `Create a learning resource for a 5-year-old. Type: Coloring Page. Subject: ${topic}. 
        Start with a clean white background. Thick black lines. High contrast.
        Requirements: Simple, distraction-free, thick outlines suitable for crayons.`;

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
    }
    
    return { imageUrl: null, error: "No image generated." };

  } catch (error: any) {
    console.error("Gemini Image Gen Error:", error);
    let message = "Generation failed. Please try again.";
    if (error.status === 429 || (error.message && error.message.includes('429'))) {
        message = "Quota limit reached. Please wait 1 minute before trying again.";
    }
    return { imageUrl: null, error: message };
  }
};

// NEW: HTML Worksheet Generator
export const generateWorksheetHTML = async (topic: string, subject: string): Promise<{ html: string | null; error?: string }> => {
    try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        
        const prompt = `
        You are an expert Montessori Curriculum Designer.
        Create a **Printable A4 Worksheet** in raw HTML/CSS for a 5-year-old student.
        
        **Lesson Topic:** ${topic}
        **Subject:** ${subject}

        **Design System (CSS):**
        <style>
            @import url('https://fonts.googleapis.com/css2?family=Lexend:wght@300;400;500;600;700&display=swap');
            body { font-family: 'Lexend', sans-serif; -webkit-print-color-adjust: exact; margin: 0; padding: 0; background-color: #f3f4f6; }
            .a4-page { 
                width: 210mm; min-height: 297mm; margin: 20px auto; background: white; 
                padding: 20mm; box-sizing: border-box; position: relative;
                box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
            }
            @media print { 
                body { background: white; margin: 0; } 
                .a4-page { margin: 0; box-shadow: none; width: 100%; height: 100%; padding: 15mm; } 
                .no-print { display: none; }
            }
            /* Header */
            .header { display: flex; justify-content: space-between; margin-bottom: 40px; }
            .field { display: flex; align-items: baseline; gap: 10px; font-size: 16px; font-weight: 600; color: #374151; }
            .line { border-bottom: 2px dashed #9ca3af; width: 150px; display: inline-block; }
            
            /* Titles */
            h1 { text-align: center; font-size: 32px; font-weight: 800; text-transform: uppercase; border-bottom: 4px solid #111827; padding-bottom: 15px; margin-bottom: 40px; letter-spacing: 2px; color: #111827; }
            
            /* Instructions */
            .section { margin-bottom: 50px; break-inside: avoid; }
            .instruction { font-size: 20px; font-weight: 700; margin-bottom: 25px; display: flex; gap: 15px; align-items: center; color: #1f2937; }
            .badge { background: #111827; color: #fff; width: 28px; height: 28px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 16px; flex-shrink: 0; }
            
            /* Math Elements */
            .row-center { display: flex; justify-content: center; gap: 40px; align-items: center; flex-wrap: wrap; }
            .ten-frame { display: grid; grid-template-columns: repeat(5, 1fr); grid-template-rows: repeat(2, 1fr); border: 3px solid #111827; width: 200px; height: 80px; background: white; }
            .tf-cell { border: 1px solid #374151; display: flex; align-items: center; justify-content: center; }
            .dot { width: 24px; height: 24px; background: #111827; border-radius: 50%; }
            .answer-box { border: 3px dashed #9ca3af; border-radius: 12px; width: 80px; height: 80px; display: flex; align-items: center; justify-content: center; font-size: 32px; color: #d1d5db; }
            
            /* 
             * HANDWRITING LINE SYSTEM
             * Height: 100px block.
             * Top Line: @25px.
             * Mid Line: @55px (Dashed).
             * Base Line: @85px.
             * Writing Height: 60px (Top to Base).
             * Text Alignment: Top @19px with 65px font = Baseline @~84px.
             */
            .writing-row {
                position: relative;
                height: 100px; 
                margin-bottom: 20px;
                width: 100%;
                break-inside: avoid;
            }
            .w-line-top {
                position: absolute;
                top: 25px; left: 0; right: 0;
                border-top: 2px solid #374151;
            }
            .w-line-mid {
                position: absolute;
                top: 55px; left: 0; right: 0;
                border-top: 2px dashed #9ca3af;
            }
            .w-line-base {
                position: absolute;
                top: 85px; left: 0; right: 0;
                border-top: 2px solid #374151;
            }
            .w-text {
                position: absolute;
                top: 19px; /* Tuned for Lexend alignment */
                left: 10px;
                font-family: 'Lexend', sans-serif;
                font-size: 65px; 
                line-height: 1;
                letter-spacing: 25px;
                color: #e5e7eb;
                z-index: 10;
                white-space: nowrap;
                overflow: hidden;
                width: 100%;
            }
            
            /* Matching */
            .match-row { display: flex; justify-content: space-between; align-items: center; padding: 10px 40px; }
            .match-item { border: 2px solid #1f2937; padding: 15px 30px; border-radius: 12px; font-size: 24px; font-weight: bold; min-width: 60px; text-align: center; }
        </style>

        **Content Requirements:**
        1. **HTML Only**: Do not use Markdown. Start with <!DOCTYPE html>.
        2. **Wrapper**: Wrap all content in <div class="a4-page">.
        3. **Header**: Name and Date fields at top.
        4. **Sections**: Create 3-4 tasks tailored to: "${topic}".
           - If Math: Use Ten-Frames (fill .tf-cell with <div class="dot"></div>) and Answer Boxes.
           - If Literacy/Writing: Use the .writing-row structure STRICTLY:
             <div class="writing-row">
                <div class="w-line-top"></div>
                <div class="w-line-mid"></div>
                <div class="w-line-base"></div>
                <div class="w-text">t t t t t</div>
             </div>
        5. **Strictly**: Do not put explanation text outside the HTML.
        `;

        const response = await ai.models.generateContent({
            model: 'gemini-3-flash-preview',
            contents: prompt
        });

        let html = response.text;
        
        // Clean up markdown code blocks if Gemini adds them despite instructions
        if (html) {
            html = html.replace(/```html/g, '').replace(/```/g, '');
        }

        return { html: html || null };

    } catch (error: any) {
        console.error("Worksheet Gen Error:", error);
        return { html: null, error: "Failed to generate worksheet." };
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
            model: 'gemini-3-flash-preview', // Using Flash for speed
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
