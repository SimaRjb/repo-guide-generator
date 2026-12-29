const axios = require("axios");
/**
 * Parse a GitHub repository URL into the pieces needed for GitHub API requests.
 *
 * @param {string} repoUrl
 * @returns {{ owner: string, repo: string, fullName: string, apiBaseUrl: string }}
 */

function parseGitHubUrl(repoUrl) {
  if (typeof repoUrl !== "string" || !repoUrl.trim()) {
    throw new Error("A GitHub repository URL is required.");
  }

  // If the user pasted "github.com/owner/repo", add https:// so it can be read
  let text = repoUrl.trim();
  if (!/^https?:\/\//i.test(text)) {
    text = "https://" + text;
  }

  let parsed;
  try {
    parsed = new URL(text);
  } catch {
    throw new Error("Invalid URL format.");
  }

  if (parsed.hostname !== "github.com" && parsed.hostname !== "www.github.com") {
    throw new Error("URL must point to github.com.");
  }

  const [owner, repo] = parsed.pathname.split("/").filter(Boolean);
  if (!owner || !repo) {
    throw new Error("Link must look like https://github.com/owner/repo");
  }

  const cleanRepo = repo.replace(/\.git$/i, "");
  const fullName = `${owner}/${cleanRepo}`;

  return {
    owner,
    repo: cleanRepo,
    fullName,
    apiBaseUrl: `https://api.github.com/repos/${fullName}`,
  };
}


async function getReadme(apiBaseUrl) {
  try {
    const response = await axios.get(`${apiBaseUrl}/readme`, {
      headers: { Accept: "application/vnd.github.raw+json" },
      timeout: 10000,
    });
    return response.data;
  } catch (err) {
    if (err.code === "ECONNABORTED") {
      throw new Error("GitHub took too long to answer. Try again.");
    }
    if (err.response && err.response.status === 404) {
      throw Object.assign(new Error("Could not find that repo, or it has no README."), { status: 404 });
    }
    if (err.response && err.response.status === 403) {
      throw Object.assign(new Error("GitHub refused the request (403). This is usually its rate limit, so wait a bit and try again."), { status: 429 });
    }
    throw new Error("GitHub request failed: " + err.message);
  }
}

async function getFileList(apiBaseUrl) {
  try {
    const response = await axios.get(`${apiBaseUrl}/git/trees/HEAD?recursive=1`, {
      headers: { Accept: "application/vnd.github+json" },
      timeout: 10000,
    });
    // "blob" means file; folders are "tree"
    return response.data.tree.filter((item) => item.type === "blob").map((item) => item.path);
  } catch (err) {
    if (err.code === "ECONNABORTED") {
      throw new Error("GitHub took too long to answer. Try again.");
    }
    if (err.response && err.response.status === 404) {
      throw Object.assign(new Error("Could not find that repo."), { status: 404 });
    }
    if (err.response && err.response.status === 403) {
      throw Object.assign(new Error("GitHub refused the request (403). This is usually its rate limit, so wait a bit and try again."), { status: 429 });
    }
    throw new Error("GitHub request failed: " + err.message);
  }
}

module.exports = { parseGitHubUrl, getReadme, getFileList };