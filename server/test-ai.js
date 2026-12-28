require("dotenv").config();
const { parseGitHubUrl, getReadme, getFileList } = require("./githubService");
const { generateGuide } = require("./aiService");

async function run() {
  const url = process.argv[2] || "https://github.com/SimaRjb/Sima-Rajabi-BrainFlix";
  const { apiBaseUrl } = parseGitHubUrl(url);
  const readme = await getReadme(apiBaseUrl);
  const files = await getFileList(apiBaseUrl);
  console.log(await generateGuide(readme, files));
}

run().catch((err) => console.log("Error:", err.message));
