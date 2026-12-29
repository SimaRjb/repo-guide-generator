# Repo Guide Generator

Paste a link to a public GitHub repository and get a beginner-friendly guide to it:

- what the project does
- which files to read first
- a short glossary
- what to learn first

The guide is written by Google's Gemini AI from the repository's README and list of file names. It does not read the code itself, so treat it as a starting point.

## What you need

- [Node.js](https://nodejs.org/) 22.12 or newer
- A Gemini API key from [Google AI Studio](https://aistudio.google.com/apikey)

## Install and start

The app has two parts, a server and a client. Run each in its own terminal, starting from the project folder.

### 1. Server

Create a file named `.env` inside the `server` folder, with your key after the `=`:

```
GEMINI_API_KEY=
```

Keep this file private. It is listed in `.gitignore`, so Git does not upload it.

Then run:

```bash
cd server
npm install
node index.js
```

The server runs on http://localhost:3001.

### 2. Client

```bash
cd client
npm install
npm run dev
```

Open the address it prints, usually http://localhost:5173.
