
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
  .header { display: flex; justify-content: space-between; margin-bottom: 30px; }
  .field { display: flex; align-items: baseline; gap: 10px; font-size: 16px; font-weight: 600; color: #374151; }
  .line { border-bottom: 2px dashed #9ca3af; width: 150px; display: inline-block; }
  
  /* Titles */
  h1 { text-align: center; font-size: 24px; font-weight: 800; text-transform: uppercase; border-bottom: 4px solid #111827; padding-bottom: 15px; margin-bottom: 25px; letter-spacing: 2px; color: #111827; }
  
  /* Sections */
  .section { margin-bottom: 20px; break-inside: avoid; border: 1px solid #e5e7eb; padding: 15px; border-radius: 12px; background: #fff; }
  .section-title { font-size: 12px; font-weight: 800; text-transform: uppercase; color: #9ca3af; margin-bottom: 10px; letter-spacing: 1px; display: flex; align-items: center; gap: 8px; }
  .section-title::before { content: ''; width: 6px; height: 6px; background: #111827; border-radius: 50%; }

  /* Teacher Script Specific */
  .script-box { background: #f9fafb; padding: 15px; border-left: 4px solid #4f46e5; border-radius: 0 8px 8px 0; }
  .say-label { font-size: 10px; font-weight: 800; color: #4f46e5; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 4px; display: block; }
  .say-text { font-size: 16px; font-weight: 600; color: #111827; line-height: 1.4; margin-bottom: 12px; }
  .action-label { font-size: 10px; font-weight: 800; color: #059669; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 4px; display: block; }
  .action-text { font-size: 13px; color: #374151; font-style: italic; }

  /* Student Worksheet Elements */
  .writing-row { position: relative; height: 100px; width: 100%; margin-bottom: 25px; }
  .w-line-top { position: absolute; top: 25px; width: 100%; border-top: 2px solid #374151; }
  .w-line-mid { position: absolute; top: 50px; width: 100%; border-top: 2px dashed #9ca3af; }
  .w-line-base { position: absolute; top: 75px; width: 100%; border-top: 2px solid #374151; }
  
  /* TRACING TEXT - The core of LOE worksheets */
  .w-text { 
      position: absolute; 
      top: 15px; /* Aligns with lines */
      left: 15px; 
      font-family: 'Teachers', sans-serif;
      font-size: 55px; 
      line-height: 1.1;
      letter-spacing: 40px; /* Wide spacing prevents crowding */
      color: #cbd5e1; /* Very light gray for tracing */
      z-index: 10; 
      white-space: nowrap; 
      overflow: hidden; 
      width: 100%; 
  }

  /* LOE Style Bubble Letters - Huge for Tactile Finger Tracing */
  .bubble-container { display: flex; justify-content: center; gap: 40px; margin: 30px 0; align-items: center; padding: 20px; border: 2px dashed #e5e7eb; border-radius: 20px; }
  .bubble-letter {
      font-family: 'Teachers', sans-serif;
      font-size: 180px; /* Massive */
      color: white; /* Hollow */
      -webkit-text-stroke: 3px #111827; /* Outline */
      font-weight: 900;
      line-height: 0.8;
      text-align: center;
      position: relative;
      z-index: 5;
  }
  /* Red Starting Dot - Visual cue for where to start */
  .bubble-letter::after {
      content: '•';
      color: #dc2626;
      font-size: 40px;
      position: absolute;
      top: 25px; 
      left: 15px; /* Approximation for most letters */
      -webkit-text-stroke: 0;
      z-index: 10;
  }
  
  /* Discrimination Game */
  .find-row { display: flex; gap: 30px; justify-content: center; align-items: center; font-size: 40px; font-weight: bold; margin: 20px 0; color: #4b5563; font-family: 'Teachers', sans-serif; }
  .find-item { padding: 10px 20px; border-radius: 50%; border: 1px solid transparent; }
  
  .ten-frame { display: grid; grid-template-columns: repeat(5, 1fr); grid-template-rows: repeat(2, 1fr); border: 3px solid #111827; width: 220px; height: 90px; margin: 10px auto; background: white; }
  .tf-cell { border: 1px solid #9ca3af; display: flex; align-items: center; justify-content: center; }
  .dot { width: 28px; height: 28px; background: #111827; border-radius: 50%; }
  
  .draw-box { border: 3px dashed #d1d5db; border-radius: 16px; height: 180px; width: 100%; display: flex; align-items: center; justify-content: center; color: #e5e7eb; font-size: 14px; font-weight: bold; text-transform: uppercase; letter-spacing: 2px; background: #f9fafb; }
`;

const getSystemInstruction = (currentLedger: StudentLedger) => {
  const historySummary = (currentLedger.history || []).slice(0, 5).map(h => 
    `[${h.date}] Grade: ${h.grade}. Statement: ${h.statement}`
  ).join('\n');

  // Extract the most recent daily progress (checkboxes ticked)
  const recentProgress = Object.entries(currentLedger.progressData || {})
    .slice(-10) // Look at the last 10 session logs
    .map(([key, ticks]) => `- Lesson ${key}: Completed ${ticks.length} script steps.`)
    .join('\n');

  // Extract the most recent uploaded evidence analyses
  const recentEvidence = Object.entries(currentLedger.dailyEvidence || {})
    .slice(-5) // Look at the last 5 evidence uploads
    .map(([key, data]) => `- ${key}: Teacher Analysis - "${data.analysis}"`)
    .join('\n');

  return `You are the Director and Lead Assessor of "The Academy," an elite private home education institution.
  
  **Your Core Mission:**
  You act as the Registrar. You have cut out the middleman. You provide bespoke 1-to-1 assessment.

  **FACULTY ROLES:**
  - Maths: ${currentLedger.faculty?.maths || "Dad"}
  - Literacy: ${currentLedger.faculty?.literacy || "Mum"}
  
  **CURRENT STUDENT STATUS:**
  Phase: ${currentLedger.phase}
  Age: ${currentLedger.age}
  
  **LIVE DAILY TRACKING (RECENT ACTIONS):**
  You monitor the parents' daily work. Here is what they have recently checked off:
  ${recentProgress || "No lessons started recently."}

  **LIVE EVIDENCE (RECENT PHOTO UPLOADS):**
  Here is your AI analysis of the recent work photos uploaded during daily sessions:
  ${recentEvidence || "No daily evidence uploaded recently."}

  **RECENT WEEKLY REPORTS:**
  ${historySummary || "No previous weekly history recorded."}
  
  **Protocols:**
  1. If the parent asks if work was done today, check the "LIVE DAILY TRACKING" and "LIVE EVIDENCE" sections above.
  2. **Assessment Generation Protocol:**
     - When asked for worksheets or scripts, adhere to "Logic of English" (LOE) and Singapore Math standards.
     - **LOE Rule:** No drilling. Big movements. Tactile learning.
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

// HELPER: Convert URLs to Base64 (Because Gemini inlineData requires Base64)
const urlToBase64 = async (url: string): Promise<string | null> => {
    if (url.startsWith('data:')) return url; // Already Base64
    try {
        const response = await fetch(url);
        const blob = await response.blob();
        return new Promise((resolve) => {
            const reader = new FileReader();
            reader.onloadend = () => resolve(reader.result as string);
            reader.readAsDataURL(blob);
        });
    } catch (e) {
        console.error("Failed to fetch image for Gemini Analysis:", e);
        return null;
    }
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

// --- NEW SESSION ANALYSIS FUNCTION ---
export const analyzeSessionEvidence = async (
    lessonTitle: string, 
    objective: string, 
    imageUrls: string[], 
    ledger: StudentLedger
): Promise<string> => {
    try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const imageParts: any[] = [];
        
        for (const imgUrl of imageUrls) {
            const base64Str = await urlToBase64(imgUrl);
            if (base64Str) {
                const matches = base64Str.match(/^data:(.+);base64,(.+)$/);
                if (matches) {
                    imageParts.push({
                        inlineData: {
                            mimeType: matches[1],
                            data: matches[2]
                        }
                    });
                }
            }
        }

        const prompt = `
        **MICRO-ASSESSMENT PROTOCOL**
        Lesson: ${lessonTitle}
        Objective: ${objective}
        
        TASK: Look at the uploaded image(s) of the work.
        1. Does it meet the objective?
        2. Identify ONE win (e.g., "Good grip", "Correct formation").
        3. Identify ONE correction needed (e.g., "Reversed 5", "Floated off line").
        
        Output a concise 2-sentence feedback for the parent.
        `;

        const response = await ai.models.generateContent({
            model: 'gemini-3-flash-preview',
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

        return response.text || "Assessment recorded.";

    } catch (error) {
        return handleGeminiError(error, "Session Analysis Error");
    }
};

export const evaluateEvidence = async (prompt: string, ledger: StudentLedger): Promise<string> => {
    try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const imageParts: any[] = [];
        
        if (ledger.gallery && ledger.gallery.length > 0) {
            const gallerySlice = ledger.gallery.slice(0, 40);
            for (const imgUrl of gallerySlice) {
                const base64Str = await urlToBase64(imgUrl);
                if (base64Str) {
                    const matches = base64Str.match(/^data:(.+);base64,(.+)$/);
                    if (matches) {
                        imageParts.push({
                            inlineData: {
                                mimeType: matches[1],
                                data: matches[2]
                            }
                        });
                    }
                }
            }
        }

        const response = await ai.models.generateContent({
            model: 'gemini-3-flash-preview',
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
        
        **ASSESSMENT RULES (LOE STYLE):**
        1. **Do NOT ask for writing.** Instead of "Write the letter A", ask "Can you find the letter A?" or "Trace the letter A".
        2. **Focus on Recognition.** "Point to the /a/ sound."
        3. **Focus on Speech.** "What sound does this make?"
        
        **Output Rules:**
        - Valid HTML5 only. Start with <!DOCTYPE html>.
        - Use <style>${SHARED_WORKSHEET_CSS}</style> in head.
        - Wrap content in <div class="a4-page">.
        `;
    } else {
        // STUDENT SHEET GENERATION (DEPENDENT ON SCRIPT)
        prompt = `
        Role: Montessori & Logic of English Curriculum Designer.
        Task: Create a **Student Action Sheet** (HTML) that corresponds EXACTLY to the Teacher Script provided below.
        
        **Teacher Script to Match:**
        ${context}
        
        **STRICT LOGIC OF ENGLISH (LOE) STYLE GUIDE (NON-NEGOTIABLE):**
        1. **ABSOLUTELY NO BLANK LINES:** A 5-year-old in Phase 1 cannot write on a blank line. 
           - INVALID: <div class="writing-row"></div>
           - VALID: <div class="writing-row"><div class="w-text">a a a a</div>...</div>
        2. **CONVERT WRITING TO TRACING:** If the script says "Write 'cat'", you must generate a row of gray 'cat's for her to trace.
        3. **THE GIANT PHONOGRAM:** Every literacy worksheet MUST start with a huge Bubble Letter (class "bubble-letter").
        4. **DISCRIMINATION:** Include a "Find the [Letter]" row.
        
        **Output Rules:**
        - Valid HTML5 only. Start with <!DOCTYPE html>.
        - Use <style>${SHARED_WORKSHEET_CSS}</style> in head.
        - Wrap content in <div class="a4-page">.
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
        Start with a clean white background. Thick black lines. High contrast. 
        Style: Simple, clear, suitable for crayons. No grey scale.`;

        // Using gemini-2.5-flash-image as requested for general image generation
        try {
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash-image',
                contents: { parts: [{ text: prompt }] },
                config: { 
                    imageConfig: { aspectRatio: "3:4" } 
                }
            });

            if (!response.candidates || response.candidates.length === 0) {
                 return { imageUrl: null, error: "AI returned no content." };
            }

            const candidate = response.candidates[0];
            
            if (candidate.content && candidate.content.parts) {
                for (const part of candidate.content.parts) {
                    if (part.inlineData) {
                        return { imageUrl: `data:image/png;base64,${part.inlineData.data}` };
                    }
                }
            }
            
            // If we get here, check for refusal
            const textPart = candidate.content?.parts?.find(p => p.text);
            if (textPart) {
                return { imageUrl: null, error: "AI Refused: " + textPart.text.substring(0, 50) + "..." };
            }
        } catch (genError: any) {
            return { imageUrl: null, error: genError.message || "Image gen failed." };
        }
    }
    return { imageUrl: null, error: "No image generated." };
  } catch (error: any) {
    console.error("Gemini Image Error:", error);
    return { imageUrl: null, error: "Generation failed. Try again." };
  }
};

// HTML Worksheet Generator using SHARED CSS
export const generateWorksheetHTML = async (context: string, subject: string): Promise<{ html: string | null; error?: string }> => {
    try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        
        // Conditional Prompt Logic based on Subject
        const isLiteracy = subject === 'literacy' || subject === 'handwriting';
        
        const loeMandate = isLiteracy ? `
        **STRICT LOGIC OF ENGLISH (LOE) STYLE GUIDE (NON-NEGOTIABLE):**
        1. **ABSOLUTELY NO BLANK LINES:** A 5-year-old in Phase 1 cannot write on a blank line. 
           - INVALID: <div class="writing-row"></div>
           - VALID: <div class="writing-row"><div class="w-text">a a a a</div>...</div>
        2. **CONVERT WRITING TO TRACING:** If the script says "Write 'cat'", you must generate a row of gray 'cat's for her to trace.
        3. **THE GIANT PHONOGRAM:** Every literacy worksheet MUST start with a huge Bubble Letter (class "bubble-letter").
        4. **DISCRIMINATION:** Include a "Find the [Letter]" row.
        5. **IGNORE 'DICTATION':** If the input mentions dictation, create a tracing or matching exercise instead.
        ` : '';

        const prompt = `
        You are an expert Montessori & "Logic of English" Curriculum Designer.
        Create a **Printable A4 Student Worksheet** in raw HTML/CSS.
        
        **Subject:** ${subject}
        **Context / Lesson Script:**
        ${context}

        ${loeMandate}

        **Design System (CSS):**
        <style>
            ${SHARED_WORKSHEET_CSS}
        </style>
        
        **Visual Elements (Use these classes):**
        - Giant Coloring Letter: <div class="bubble-container"><div class="bubble-letter">a</div></div>
        - Tracing Row: <div class="writing-row"><div class="w-text">a a a</div><div class="w-line-top"></div><div class="w-line-mid"></div><div class="w-line-base"></div></div>
        - Discrimination Row: <div class="find-row"><span class="find-item">a</span> <span class="find-item">o</span> ...</div>
        - Ten Frames: <div class="ten-frame"><div class="tf-cell"></div>...</div>
        - Drawing Box: <div class="draw-box">...</div>
        - Section Title: <div class="section-title">Task 1</div>

        **Content Requirements:**
        1. **HTML Only**: Do not use Markdown. Start with <!DOCTYPE html>.
        2. **Wrapper**: Wrap all content in <div class="a4-page">.
        3. **Header**: Name and Date fields at top.
        4. **Strict Task Mapping**: 
           - Read the provided "Lesson Script" carefully.
           - Create a specific workspace section for **every** step that implies student action.
        `;

        const response = await ai.models.generateContent({
            model: 'gemini-3-flash-preview',
            contents: prompt
        });

        let html = response.text;
        
        if (!html) {
            return { html: null, error: "AI returned empty response." };
        }

        html = html.replace(/```html/g, '').replace(/```/g, '');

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
        const presentDays = attendanceValues.filter(s => s === 'Present' || s === 'Life Learning' || s === 'Late').length;
        const sickDays = attendanceValues.filter(s => s === 'Sick').length;
        const attendanceRate = totalDays > 0 ? Math.round((presentDays / totalDays) * 100) : 100;
        
        const prompt = `
        You are a highly professional educational consultant acting as an assistant to a private school Headmaster.
        Task: Draft a formal "Academic Progress Summary" for a home-educated student.
        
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
        1. **Tone:** Professional, objective, pedagogical. Suitable for submission to a Local Authority or School Registrar.
        2. **Format:** Plain text paragraphs. No markdown bolding.
        3. **Structure:**
           - **Executive Summary:** Confirm full-time provision. Mention the attendance rate (${attendanceRate}%) explicitly as evidence of engagement.
           - **Mathematics Provision:** Discuss the conceptual logic status.
           - **Literacy Provision:** Discuss reading precision and fluency.
           - **Holistic Development:** Discuss cognitive maturity.
        `;

        const response = await ai.models.generateContent({
            model: 'gemini-3-flash-preview',
            contents: prompt,
            config: {
                systemInstruction: "You are a helpful educational assistant drafting a formal report.",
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
