import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const app = express();
const PORT = 3000;

// Increase payload limit for large base64/PDF text content
app.use(express.json({ limit: "20mb" }));

// Initialize Google GenAI securely on the server
const apiKey = process.env.GEMINI_API_KEY;
const ai = apiKey
  ? new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    })
  : null;

// API Route: Analyze resume
app.post("/api/analyze", async (req, res): Promise<any> => {
  try {
    if (!ai) {
      return res.status(500).json({
        error: "GEMINI_API_KEY environment variable is missing on the server. Please set it in Settings > Secrets.",
      });
    }

    const { resumeText, resumeFileName, mode } = req.body;

    if (!resumeText || typeof resumeText !== "string") {
      return res.status(400).json({ error: "Resume text content is required." });
    }

    const isRoast = mode === "roast";

    const prompt = `
You are a world-class Senior Technical Recruiter with 15+ years of experience hiring at Google, Amazon, Microsoft, Meta, Netflix, and top-tier Y-Combinator startups.
You are evaluating a resume with filename "${resumeFileName || "resume.pdf"}" in "${mode.toUpperCase()}" mode.

${
  isRoast
    ? "In ROAST mode, your feedback should be brutally honest, savage, sarcastic, hilarious, yet highly educational and constructive. Roast the bullet points, formatting choices, or cliché buzzwords. Do not insult the candidate as a person, but relentlessly make fun of the resume's shortcomings. For example: 'This project is so simple, my smart fridge could build it in its sleep' or 'This bullet has less impact than an empty LinkedIn profile.' Ensure the roastCommentary contains at least 3-4 savage paragraphs."
    : "In PROFESSIONAL mode, your feedback must be direct, crisp, premium, highly constructive, and aligned with standard Silicon Valley recruiting guidelines."
}

Analyze the following resume text:
--- START OF RESUME TEXT ---
${resumeText}
--- END OF RESUME TEXT ---

Evaluate the following details in your analysis:
1. Overall scoring and letter grade (A+, B-, F, etc.).
2. ATS compatibility (check formatting, missing vital sections, layout issues, keyword density).
3. Grammar, spelling, overused corporate buzzwords, and passive voice.
4. Formatting, readability, and whitespace usage.
5. Specific bullet point improvements: select 3 to 6 weak bullet points and suggest concrete, high-impact rewrites with quantified metrics using the XYZ formula (Accomplished [X], as measured by [Y], by doing [Z]).
6. Strengths, weaknesses, priority fixes, and section-by-section analysis.
7. Hiring decision: would you interview them? Yes/Maybe/No, with a strong, highly opinionated explanation.

Ensure your entire output strictly matches the specified JSON schema. Do not include markdown code block formatting in your response. Return raw JSON.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: [
            "candidateName",
            "overallScore",
            "letterGrade",
            "atsScore",
            "recruiterRating",
            "hiringProbability",
            "formattingScore",
            "skillsScore",
            "grammarScore",
            "strengths",
            "weaknesses",
            "priorityFixes",
            "hiringDecision",
            "hiringExplanation",
            "roastCommentary",
            "ats",
            "grammarAndVoice",
            "formatting",
            "bulletPointImprovements",
            "sectionsAnalysis",
          ],
          properties: {
            candidateName: {
              type: Type.STRING,
              description: "Extracted name of the candidate or 'Candidate' if not found.",
            },
            overallScore: {
              type: Type.INTEGER,
              description: "Overall resume quality score from 0 to 100.",
            },
            letterGrade: {
              type: Type.STRING,
              description: "Letter grade corresponding to the score (e.g., A+, B, C-, D, F).",
            },
            atsScore: {
              type: Type.INTEGER,
              description: "ATS parsing and optimization score from 0 to 100.",
            },
            recruiterRating: {
              type: Type.INTEGER,
              description: "Human recruiter rating from 1 to 10.",
            },
            hiringProbability: {
              type: Type.INTEGER,
              description: "Percentage probability of landing a first round interview (0-100).",
            },
            formattingScore: { type: Type.INTEGER },
            skillsScore: { type: Type.INTEGER },
            grammarScore: { type: Type.INTEGER },
            strengths: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "3-4 key visual or content strengths of the resume.",
            },
            weaknesses: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "3-4 notable flaws or missing elements.",
            },
            priorityFixes: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Top 3 highest priority actionable tasks that would immediately bump up their score.",
            },
            hiringDecision: {
              type: Type.STRING,
              description: "Must be 'Yes', 'Maybe', or 'No'.",
            },
            hiringExplanation: {
              type: Type.STRING,
              description: "Extremely realistic human explanation of why a recruiter made this decision.",
            },
            roastCommentary: {
              type: Type.STRING,
              description: isRoast
                ? "Crucial: Relentless, sarcastic, and funny roast of the resume. Be witty and direct, and point out visual or contextual flaws."
                : "A highly constructive general commentary reviewing their candidate profile, alignment with premium markets, and key growth directions.",
            },
            ats: {
              type: Type.OBJECT,
              required: ["pass", "missingKeywords", "overusedKeywords", "suggestedKeywords", "suggestions"],
              properties: {
                pass: { type: Type.BOOLEAN, description: "Whether the resume would realistically pass initial ATS scanners." },
                missingKeywords: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: "High-value industry keywords or skills that are missing.",
                },
                overusedKeywords: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: "Buzzwords or generic keywords that should be pruned.",
                },
                suggestedKeywords: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: "Strong replacement keywords to target high-paying roles.",
                },
                suggestions: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: "ATS optimization tips.",
                },
              },
            },
            grammarAndVoice: {
              type: Type.OBJECT,
              required: ["score", "mistakes", "passiveVoice", "buzzwords"],
              properties: {
                score: { type: Type.INTEGER },
                mistakes: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    required: ["mistake", "correction", "explanation"],
                    properties: {
                      mistake: { type: Type.STRING },
                      correction: { type: Type.STRING },
                      explanation: { type: Type.STRING },
                    },
                  },
                },
                passiveVoice: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    required: ["original", "suggested"],
                    properties: {
                      original: { type: Type.STRING, description: "Example from resume using passive voice" },
                      suggested: { type: Type.STRING, description: "Active voice alternative" },
                    },
                  },
                },
                buzzwords: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    required: ["word", "replaceWith"],
                    properties: {
                      word: { type: Type.STRING, description: "Vague cliché like 'Team Player', 'Detail-oriented', 'Synergized'" },
                      replaceWith: { type: Type.STRING, description: "Better phrase or metric alternative" },
                    },
                  },
                },
              },
            },
            formatting: {
              type: Type.OBJECT,
              required: ["score", "feedback", "suggestions"],
              properties: {
                score: { type: Type.INTEGER },
                feedback: { type: Type.STRING, description: "Critique of hierarchy, font style, alignment, or structure." },
                suggestions: { type: Type.ARRAY, items: { type: Type.STRING } },
              },
            },
            bulletPointImprovements: {
              type: Type.ARRAY,
              description: "A list of parsed weak bullet points and their rewritten versions.",
              items: {
                type: Type.OBJECT,
                required: ["original", "improved", "reason", "impactScoreBefore", "impactScoreAfter", "section"],
                properties: {
                  original: { type: Type.STRING, description: "Original bullet point" },
                  improved: { type: Type.STRING, description: "Google-XYZ-formula-optimized rewrite with quantified metrics" },
                  reason: { type: Type.STRING, description: "Why the rewrite is better" },
                  impactScoreBefore: { type: Type.INTEGER },
                  impactScoreAfter: { type: Type.INTEGER },
                  section: { type: Type.STRING, description: "e.g., 'Experience', 'Projects'" },
                },
              },
            },
            sectionsAnalysis: {
              type: Type.OBJECT,
              required: ["experience", "projects", "skills", "education", "summarySuggestions"],
              properties: {
                experience: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Suggestions specifically for the work history section." },
                projects: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Suggestions specifically for projects." },
                skills: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Suggestions for layout and categorization of skills." },
                education: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Suggestions for education or certifications." },
                summarySuggestions: { type: Type.STRING, description: "A rewritten modern 2-sentence summary/tagline for the candidate." },
              },
            },
          },
        },
      },
    });

    const jsonText = response.text;
    if (!jsonText) {
      throw new Error("Empty response from Gemini API.");
    }

    const analysisData = JSON.parse(jsonText.trim());
    return res.json(analysisData);
  } catch (err: any) {
    console.error("Analysis Error:", err);
    return res.status(500).json({
      error: "Failed to analyze resume. Please verify the file content and try again.",
      details: err.message,
    });
  }
});

// Configure Vite middleware in development or serve static build files in production
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite development server mounted.");
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Resume Roaster Server listening at http://localhost:${PORT}`);
  });
}

startServer();
