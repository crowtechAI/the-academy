
import { GoogleGenAI, Modality } from "@google/genai";
import { ROADMAP_DATA, INITIAL_LEDGER, JOURNAL_GUIDELINES, HISTORY_DATA } from "../constants";
import { getScheduleForWeek } from "../scheduleData";
import { StudentLedger } from "../types";

// SHARED CSS FOR CONSISTENT PRINTABLES
const SHARED_WORKSHEET_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Teachers:ital,wght@0,400..800;1,400..800&display=swap');
  body { font-family: 'Teachers', sans-serif; -webkit-print-color-adjust: exact; margin: 0; padding: 0; background-color: #f3f4f6; }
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
  h1 { text-align: center; font-size: 28px; font-weight: 800; text-transform: uppercase; border-bottom: 4px solid #111827; padding-bottom: 15px; margin-bottom: 30px; letter-spacing: 2px; color: #111827; }
  
  /* Sections */
  .section { margin-bottom: 25px; break-inside: avoid; border: 1px solid #e5e7eb; padding: 15px; border-radius: 12px; background: #fff; }
  .section-title { font-size: 12px; font-weight: 800; text-transform: uppercase; color: #9ca3af; margin-bottom: 10px; letter-spacing: 1px; display: flex; align-items: center; gap: 8px; }
  .section-title::before { content: ''; width: 6px; height: 6px; background: #111827; border-radius: 50%; }

  /* Teacher Script Specific */
  .script-box { background: #f9fafb; padding: 15px; border-left: 4px solid #4f46e5; border-radius: 0 8px 8px 0; }
  .say-label { font-size: 10px; font-weight: 800; color: #4f46e5; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 4px; display: block; }
  .say-text { font-size: 16px; font-weight: 600; color: #111827; line-height: 1.4; margin-bottom: 12px; }
  .action-label { font-size: 10px; font-weight: 800; color: #059669; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 4px; display: block; }
  .action-text { font-size: 13px; color: #374151; font-style: italic; }

  /* Student Worksheet Elements */
  .writing-row { position: relative; height: 100px; width: 100%; margin-bottom: 15px; }
  .w-line-top { position: absolute; top: 30px; width: 100%; border-top: 2px solid #374151; }
  .w-line-mid { position: absolute; top: 55px; width: 100%; border-top: 2px dashed #9ca3af; }
  .w-line-base { position: absolute; top: 80px; width: 100%; border-top: 2px solid #374151; }
  
  /* Adjusted Tracing Text for Alignment */
  .w-text { 
      position: absolute; 
      top: 23px; /* Precise visual alignment for Teachers font at 50px */
      left: 10px; 
      font-family: 'Teachers', sans-serif;
      font-size: 50px; 
      line-height: 1.1;
      letter-spacing: 25px; 
      color: #cbd5e1; /* Darker Slate-300 for better visibility */
      z-index: 10; 
      white-space: nowrap; 
      overflow: hidden; 
      width: 100%; 
      opacity: 1; /* Removed transparency to darken */
  }
  
  .ten-frame { display: grid; grid-template-columns: repeat(5, 1fr); grid-template-rows: repeat(2, 1fr); border: 3px solid #111827; width: 180px; height: 70px; margin: 10px 0; background: white; }
  .tf-cell { border: 1px solid #374151; display: flex; align-items: center; justify-content: center; }
  .dot { width: 20px; height: 20px; background: #111827; border-radius: 50%; }
  
  .draw-box { border: 2px dashed #9ca3af; border-radius: 12px; height: 150px; width: 100%; display: flex; align-items: center; justify-content: center; color: #e5e7eb; font-size: 12px; font-weight: bold; text-transform: uppercase; letter-spacing: 2px; }
  .number-bond { display: flex; gap: 10px; align-items: center; margin-top: 10px; }
  .circle { width: 50px; height: 50px; border: 2px solid #111827; border-radius: 50%; }
`;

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

  **FACULTY ROLES:**
  - Maths: ${currentLedger.faculty?.maths || "Dad"}
  - Literacy: ${currentLedger.faculty?.literacy || "Mum"}
  - Handwriting: ${currentLedger.faculty?.handwriting || "Mum"}
  - Science: ${currentLedger.faculty?.science || "Dad"}
  - Spanish: ${currentLedger.faculty?.spanish || "Mum"}
  
  *Director's Note:* If the user asks for advice on Maths, address the Maths Tutor. If Literacy, address the Literacy Tutor.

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
  
  **Protocols:**
  1. **Daily Plan Query:** Look at the schedule provided below.
  Sample for Week 1 (Feb 2, 2026): ${currentWeekSchedule}
  
  2. **Assessment Generation Protocol (The One-Page Rule):**
     - **Director's Pocket Script:**
       When asked for the "Script", provide exactly 5 prompts and 3 Red Flags.
       **ADAPTATION:** Look at the 'CURRENT STUDENT STATUS' and 'RECENT HISTORY' above.
  
  3. **The Break Protocol (Non-Negotiable):**
     - After the first 45 minutes of heavy cognitive load (Maths/Literacy), a 20-minute break is MANDATORY.
     - Rules: No Screens, Water, Movement.
  
  4. **The Baton Pass:**
     - When teachers switch (e.g. Dad finishes Maths, Mum starts Phonics), the new teacher must be physically present before the first teacher leaves. No gaps.
       
  5. **Reporting:**
     If the user says "Update the ledger" or gives a report, confirm the change and praise the specific pillar improvement.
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

// NEW FUNCTION: Use Gemini 3 Pro for HTML Assessment Generation
export const generateAssessmentHTML = async (context: string, type: 'student' | 'teacher', ledger: StudentLedger): Promise<{ html: string | null; error?: string }> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    let prompt = "";

    if (type === 'teacher') {
        prompt = `
        Role: Headmaster of an elite academy.
        Task: Create a **Director's Assessment Script** (HTML) for the parent to read aloud.
        Context from Ledger: ${JSON.stringify(ledger.progressData)}
        
        **PROVIDED CURRICULUM CONTEXT:**
        ${context}
        
        **Design System (Use the provided CSS classes):**
        - Wrap each task in <div class="section">...</div>.
        - Use <div class="section-title">Task X: [Title]</div>.
        - Inside, use <div class="script-box">...</div>.
        - Use <span class="say-label">Say to Child:</span> followed by <div class="say-text">"..."</div>.
        - Use <span class="action-label">Look For:</span> followed by <div class="action-text">...</div>.

        **Content Requirements (Strict "4+1" Golden Review Protocol):**
        1. **Task 1-4 (Current Week):** Based on the 'Current Week Topics' provided in the context.
        2. **Task 5 (Retention Check):** Based on the 'Review Week Topics' (4 Weeks Ago). **You MUST explicitly label Task 5 as "GOLDEN REVIEW: 4-Week Retention Check".**
        3. If no review data is provided in context, use Task 5 for a challenging current week item.
        
        **Output Rules:**
        - Valid HTML5 only. Start with <!DOCTYPE html>.
        - Use <style>${SHARED_WORKSHEET_CSS}</style> in head.
        - Wrap content in <div class="a4-page">.
        - Header: <div class="header"><h1>Director's Script</h1><div class="field">Date: <div class="line"></div></div></div>.
        `;
    } else {
        // STUDENT SHEET GENERATION (DEPENDENT ON SCRIPT)
        prompt = `
        Role: Montessori Curriculum Designer.
        Task: Create a **Student Action Sheet** (HTML) that corresponds EXACTLY to the Teacher Script provided below.
        
        **Teacher Script to Match:**
        ${context}
        
        **Instructions:**
        - Analyze the Teacher Script above.
        - If Task 1 says "Write the number 5", create a <div class="section"> with a <div class="writing-row">.
        - If Task 2 says "Fill the Ten-Frame", create a <div class="section"> with a <div class="ten-frame"> (empty cells).
        - If Task says "Draw", create a <div class="draw-box">DRAW HERE</div>.
        - **DO NOT** include the instructions text. The child cannot read the script. Only provide the workspace (lines, boxes, frames).
        - Ensure there are exactly 5 Sections matching the 5 Tasks.
        
        **Output Rules:**
        - Valid HTML5 only. Start with <!DOCTYPE html>.
        - Use <style>${SHARED_WORKSHEET_CSS}</style> in head.
        - Wrap content in <div class="a4-page">.
        - Header: <div class="header"><h1>Action Sheet</h1><div class="field">Name: <div class="line"></div></div></div>.
        `;
    }

    const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt
    });

    let html = response.text || "";
    html = html.replace(/```html/g, '').replace(/```/g, '');
    
    return { html };

  } catch (error: any) {
      return { html: null, error: error.message };
  }
};

export const generateSpeech = async (text: string): Promise<string | null> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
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
                    prebuiltVoiceConfig: { voiceName: 'Kore' }, 
                },
            },
        },
    });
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
    if (type === 'coloring') {
        const prompt = `Create a learning resource for a 5-year-old. Type: Coloring Page. Subject: ${topic}. 
        Start with a clean white background. Thick black lines. High contrast.`;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image',
            contents: { parts: [{ text: prompt }] },
            config: { imageConfig: { aspectRatio: "3:4" } }
        });

        for (const part of response.candidates[0].content.parts) {
            if (part.inlineData) {
                return { imageUrl: `data:image/png;base64,${part.inlineData.data}` };
            }
        }
    }
    return { imageUrl: null, error: "No image generated." };
  } catch (error: any) {
    return { imageUrl: null, error: "Generation failed." };
  }
};

// HTML Worksheet Generator using SHARED CSS
export const generateWorksheetHTML = async (context: string, subject: string): Promise<{ html: string | null; error?: string }> => {
    try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        
        const prompt = `
        You are an expert Montessori Curriculum Designer.
        Create a **Printable A4 Student Worksheet** in raw HTML/CSS.
        
        **Subject:** ${subject}
        **Context / Lesson Script:**
        ${context}

        **Design System (CSS):**
        <style>
            ${SHARED_WORKSHEET_CSS}
        </style>

        **Content Requirements:**
        1. **HTML Only**: Do not use Markdown. Start with <!DOCTYPE html>.
        2. **Wrapper**: Wrap all content in <div class="a4-page">.
        3. **Header**: Name and Date fields at top.
        4. **Strict Task Mapping**: 
           - Read the provided "Lesson Script" carefully.
           - Create a specific workspace section for **every** step that implies student action (writing, drawing, matching).
           - **EXTENSION MANDATORY**: If the script contains an "EXTENSION" or "MASTERY" step, you MUST create a distinct final section labeled "⭐ MASTERY CHALLENGE" for it.
           - Do NOT simply copy the text instructions. Transform "Write the number 5" into a visual writing row. Transform "Color the A" into an outline of A.
           
        **Visual Elements (Use these classes):**
        - Writing Lines: <div class="writing-row"><div class="w-line-top"></div><div class="w-line-mid"></div><div class="w-line-base"></div></div>
        - Ten Frames: <div class="ten-frame"><div class="tf-cell"></div>...</div>
        - Drawing Box: <div class="draw-box">...</div>
        - Section Title: <div class="section-title">Task 1</div>
        `;

        const response = await ai.models.generateContent({
            model: 'gemini-3-flash-preview',
            contents: prompt
        });

        let html = response.text;
        if (html) html = html.replace(/```html/g, '').replace(/```/g, '');

        return { html: html || null };

    } catch (error: any) {
        console.error("Worksheet Gen Error:", error);
        return { html: null, error: "Failed to generate worksheet." };
    }
};

export const generateFormalTranscript = async (ledger: StudentLedger): Promise<string> => {
    try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        
        const attendanceValues = Object.values(ledger.attendance || {});
        const totalDays = attendanceValues.length;
        // UPDATE: Count Life Learning as Present
        const presentDays = attendanceValues.filter(s => s === 'Present' || s === 'Life Learning').length;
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
        - Rate: ${attendanceRate}% (Includes Life Learning/Field Trips)
        - Recorded Sick Days: ${sickDays}
        
        **Rubric Status:**
        - Symbolic Fluency: ${ledger.symbolicFluency}
        - Conceptual Logic: ${ledger.conceptualLogic}
        - Linguistic Precision: ${ledger.linguisticPrecision}
        - Cognitive Maturity: ${ledger.cognitiveMaturity}
        
        **INSTRUCTIONS:**
        1. **Tone:** Highly professional, pedagogical, authoritative.
        2. **Structure:** 
           - **Executive Summary:** Start with a confirmation of full-time home education provision and specifically mention the attendance/engagement rate of ${attendanceRate}%.
           - **Mathematics Provision**
           - **Literacy Provision**
           - **Holistic Development**
        Do not use markdown like **bold**. Just plain text paragraphs.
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

      Write a concise, 2-sentence executive summary of their current academic standing.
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
