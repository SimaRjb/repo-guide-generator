require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { parseGitHubUrl, getReadme, getFileList } = require("./githubService");
const { generateGuide } = require("./aiService");

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});  

app.post("/api/guide", async (req, res) => {
  let repo;
  try {
    repo = parseGitHubUrl(req.body?.url);
  } catch (err) {
    return res.status(400).json({ error: err.message }); // 400 = the link was wrong
  }

  try {
    const { fullName, apiBaseUrl } = repo;
    const readme = await getReadme(apiBaseUrl);
    const fileList = await getFileList(apiBaseUrl);
    const guide = await generateGuide(readme, fileList);
    res.json({ repo: fullName, guide });
  } catch (err) {
    // 502 = a service we depend on (GitHub or Gemini) failed
    res.status(err.status || 502).json({ error: err.message });
  }
});

app.listen(PORT, (error) => {
  if (error) throw error; // for example, the port is already in use
  console.log(`Server running on http://localhost:${PORT}`);
});