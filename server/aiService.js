// All AI calls live in this file.
const { GoogleGenAI } = require("@google/genai");

const MODEL = "gemini-3.5-flash-lite";
const MAX_README_CHARS = 20000;
const MAX_FILES = 300;
// Hidden files and test folders, which a beginner doesn't need first
const SKIP = /(^|\/)(\.|(fixtures|tests?|__tests__)\/)/;

const SYSTEM_INSTRUCTION = `You write guides for beginner programmers, in plain language.
Use these four headings:
1. What this project does
2. Which files to read first
3. Short glossary
4. What to learn first
Only mention files that appear in the file list. If you are not sure about something, say so.`;

async function generateGuide(readme, fileList) {
  // Shallow files first, so a big repo's cut list still covers its main folders
  const depth = (path) => path.split("/").length;
  const files = fileList
    .filter((path) => !SKIP.test(path))
    .sort((a, b) => depth(a) - depth(b))
    .slice(0, MAX_FILES);

  const input = `README:
${readme.slice(0, MAX_README_CHARS)}

FILE LIST:
${files.join("\n")}`;

  try {
    // Reads GEMINI_API_KEY from the environment (.env)
    const ai = new GoogleGenAI({});
    const interaction = await ai.interactions.create({
      model: MODEL,
      system_instruction: SYSTEM_INSTRUCTION,
      input,
      store: false,
    });
    return interaction.output_text;
  } catch (err) {
    const status = err.status === 429 ? 429 : 502;
    throw Object.assign(new Error("AI request failed: " + err.message), { status });
  }
}

module.exports = { generateGuide };
