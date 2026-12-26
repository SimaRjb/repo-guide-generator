const { parseGitHubUrl, getReadme, getFileList } = require("./githubService");

// console.log(parseGitHubUrl("https://github.com/facebook/react"));
// console.log(parseGitHubUrl("https://www.github.com/facebook/react.git"));
// console.log(parseGitHubUrl("github.com/facebook/react"));

// try {
//   parseGitHubUrl("https://google.com/facebook/react");
// } catch (err) {
//   console.log("Error:", err.message);
// }

async function run() {
  const { apiBaseUrl } = parseGitHubUrl(
    "https://github.com/SimaRjb/Sima-Rajabi-BrainFlix",
  );
  const readme = await getReadme(apiBaseUrl);
  // console.log(readme);

  // try {
  //   await getReadme("https://api.github.com/repos/octocat/this-repo-does-not-exist-xyz");
  // } catch (err) {
  //   console.log("Error:", err.message);
  // }

  // const files = await getFileList(apiBaseUrl);
  // console.log(files.length, files.slice(0, 20));

  try {
    await getFileList("https://api.github.com/repos/octocat/this-repo-does-not-exist-xyz");
  } catch (err) {
    console.log("Error:", err.message);
  }
}

run();
